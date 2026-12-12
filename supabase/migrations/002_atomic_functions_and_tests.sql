-- SchoolRide Pay: Advanced Atomic Functions, Concurrency Locks & Reversal Audit Trail
-- Target: Supabase PostgreSQL

-- 1. Additional tables for Preferences, STK Requests, and Adjustments
create table if not exists parent_preferences (
    id uuid primary key default uuid_generate_v4(),
    workspace_id uuid references operators(id) on delete cascade not null,
    parent_id uuid references parents(id) on delete cascade not null,
    sms_opt_out boolean not null default false,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    unique(workspace_id, parent_id)
);

create table if not exists stk_requests (
    id uuid primary key default uuid_generate_v4(),
    workspace_id uuid references operators(id) on delete cascade not null,
    parent_id uuid references parents(id) on delete cascade not null,
    checkout_request_id text not null unique,
    amount numeric(10,2) not null check (amount > 0),
    phone text not null,
    status text not null default 'pending' check (status in ('pending', 'completed', 'failed', 'cancelled')),
    result_desc text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists payment_adjustments (
    id uuid primary key default uuid_generate_v4(),
    workspace_id uuid references operators(id) on delete cascade not null,
    payment_id uuid references payments(id) on delete cascade not null,
    actor_id uuid references auth.users(id),
    adjustment_type text not null check (adjustment_type in ('reversal', 'correction')),
    reason text not null,
    amount numeric(10,2) not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for new tables
alter table parent_preferences enable row level security;
alter table stk_requests enable row level security;
alter table payment_adjustments enable row level security;

create policy "Parent preferences scoped by workspace" on parent_preferences
    for all using (workspace_id in (select public.get_user_workspace_ids()))
    with check (workspace_id in (select public.get_user_workspace_ids()));

create policy "STK requests scoped by workspace" on stk_requests
    for all using (workspace_id in (select public.get_user_workspace_ids()))
    with check (workspace_id in (select public.get_user_workspace_ids()));

create policy "Payment adjustments scoped by workspace" on payment_adjustments
    for all using (workspace_id in (select public.get_user_workspace_ids()))
    with check (workspace_id in (select public.get_user_workspace_ids()));

-- 2. Atomic Function: Record Payment with Sibling Split Allocations & Concurrency Row Locks
create or replace function public.record_payment_with_allocations(
    p_workspace_id uuid,
    p_parent_id uuid,
    p_amount numeric(10,2),
    p_payment_method text,
    p_reference_code text,
    p_notes text,
    p_allocations jsonb -- Array of objects: [{ "invoice_id": "uuid", "allocated_amount": 10000 }]
)
returns uuid
language plpgsql
security definer
as $$
declare
    v_payment_id uuid;
    v_item jsonb;
    v_invoice_id uuid;
    v_alloc_amount numeric(10,2);
    v_total_allocated numeric(10,2) := 0;
    v_inv_amount numeric(10,2);
    v_inv_paid numeric(10,2);
    v_inv_balance numeric(10,2);
    v_new_balance numeric(10,2);
    v_new_status text;
    v_workspace_check uuid;
    v_parent_check uuid;
begin
    -- 1. Verify workspace membership of calling user
    if not exists (
        select 1 from operator_members 
        where workspace_id = p_workspace_id and user_id = auth.uid()
    ) then
        raise exception 'Unauthorized: User is not a member of this workspace.';
    end if;

    -- 2. Verify parent belongs to workspace
    select workspace_id into v_parent_check from parents where id = p_parent_id;
    if v_parent_check != p_workspace_id then
        raise exception 'Invalid parent: Parent does not belong to this workspace.';
    end if;

    -- 3. Calculate total allocated and validate against payment amount
    for v_item in select * from jsonb_array_elements(p_allocations)
    loop
        v_alloc_amount := (v_item->>'allocated_amount')::numeric(10,2);
        v_total_allocated := v_total_allocated + v_alloc_amount;
    end loop;

    if v_total_allocated > p_amount then
        raise exception 'Over-allocation error: Total allocations (%) exceed payment amount (%)', v_total_allocated, p_amount;
    end if;

    -- 4. Insert Master Payment record
    insert into payments (workspace_id, parent_id, amount, payment_method, reference_code, notes)
    values (p_workspace_id, p_parent_id, p_amount, p_payment_method, p_reference_code, p_notes)
    returning id into v_payment_id;

    -- 5. Process each allocation with row-level locks on invoices to prevent race conditions
    for v_item in select * from jsonb_array_elements(p_allocations)
    loop
        v_invoice_id := (v_item->>'invoice_id')::uuid;
        v_alloc_amount := (v_item->>'allocated_amount')::numeric(10,2);

        if v_alloc_amount <= 0 then
            continue;
        end if;

        -- Lock invoice row and check ownership & balance
        select workspace_id, amount into v_workspace_check, v_inv_amount
        from invoices
        where id = v_invoice_id
        for update;

        if v_workspace_check != p_workspace_id then
            raise exception 'Unauthorized allocation: Invoice does not belong to workspace.';
        end if;

        -- Calculate currently paid amount for this invoice from existing allocations
        select coalesce(sum(allocated_amount), 0) into v_inv_paid
        from payment_allocations
        where invoice_id = v_invoice_id;

        v_inv_balance := v_inv_amount - v_inv_paid;

        if v_alloc_amount > v_inv_balance then
            raise exception 'Over-allocation error: Allocated amount (%) exceeds remaining invoice balance (%)', v_alloc_amount, v_inv_balance;
        end if;

        -- Insert payment allocation
        insert into payment_allocations (workspace_id, payment_id, invoice_id, allocated_amount)
        values (p_workspace_id, v_payment_id, v_invoice_id, v_alloc_amount);

        -- Determine new status
        v_new_balance := v_inv_balance - v_alloc_amount;
        if v_new_balance <= 0 then
            v_new_status := 'paid';
        else
            v_new_status := 'partial';
        end if;

        -- Update invoice status
        update invoices
        set status = v_new_status
        where id = v_invoice_id;
    end loop;

    -- 6. Insert audit log
    insert into audit_logs (workspace_id, actor_id, action, entity, entity_id, details)
    values (
        p_workspace_id,
        auth.uid(),
        'RECORD_PAYMENT',
        'payments',
        v_payment_id,
        jsonb_build_object('amount', p_amount, 'method', p_payment_method, 'reference', p_reference_code, 'total_allocated', v_total_allocated)
    );

    return v_payment_id;
end;
$$;

-- 3. Atomic Function: Reverse Payment with Audit Trail
create or replace function public.reverse_payment(
    p_workspace_id uuid,
    p_payment_id uuid,
    p_reason text
)
returns boolean
language plpgsql
security definer
as $$
declare
    v_payment_amount numeric(10,2);
    v_alloc record;
    v_inv_amount numeric(10,2);
    v_inv_paid numeric(10,2);
    v_new_status text;
begin
    -- 1. Verify workspace membership
    if not exists (
        select 1 from operator_members 
        where workspace_id = p_workspace_id and user_id = auth.uid()
    ) then
        raise exception 'Unauthorized: User is not a member of this workspace.';
    end if;

    -- 2. Lock and fetch payment
    select amount into v_payment_amount
    from payments
    where id = p_payment_id and workspace_id = p_workspace_id
    for update;

    if not found then
        raise exception 'Payment not found or does not belong to workspace.';
    end if;

    -- 3. Revert invoice statuses based on allocations
    for v_alloc in 
        select invoice_id, allocated_amount 
        from payment_allocations 
        where payment_id = p_payment_id
    loop
        -- Fetch invoice total
        select amount into v_inv_amount from invoices where id = v_alloc.invoice_id;

        -- Calculate paid excluding this payment
        select coalesce(sum(pa.allocated_amount), 0) into v_inv_paid
        from payment_allocations pa
        join payments p on p.id = pa.payment_id
        where pa.invoice_id = v_alloc.invoice_id and pa.payment_id != p_payment_id;

        if v_inv_paid <= 0 then
            v_new_status := 'pending';
        else
            v_new_status := 'partial';
        end if;

        update invoices
        set status = v_new_status
        where id = v_alloc.invoice_id;
    end loop;

    -- 4. Delete allocations for this payment
    delete from payment_allocations where payment_id = p_payment_id;

    -- 5. Record adjustment / reversal log
    insert into payment_adjustments (workspace_id, payment_id, actor_id, adjustment_type, reason, amount)
    values (p_workspace_id, p_payment_id, auth.uid(), 'reversal', p_reason, v_payment_amount);

    -- 6. Insert audit log
    insert into audit_logs (workspace_id, actor_id, action, entity, entity_id, details)
    values (
        p_workspace_id,
        auth.uid(),
        'REVERSE_PAYMENT',
        'payments',
        p_payment_id,
        jsonb_build_object('reason', p_reason, 'amount', v_payment_amount)
    );

    -- 7. Delete master payment
    delete from payments where id = p_payment_id;

    return true;
end;
$$;
