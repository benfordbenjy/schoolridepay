-- SchoolRide Pay Initial PostgreSQL Schema & RLS Policies (Idempotent)
-- Target: Supabase PostgreSQL

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Operators (Workspaces)
create table if not exists operators (
    id uuid primary key default uuid_generate_v4(),
    name text not null,
    phone text not null,
    email text not null,
    till_number text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Operator Members
create table if not exists operator_members (
    id uuid primary key default uuid_generate_v4(),
    workspace_id uuid references operators(id) on delete cascade not null,
    user_id uuid references auth.users(id) on delete cascade not null,
    role text not null default 'owner',
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    unique(workspace_id, user_id)
);

-- 3. Parents
create table if not exists parents (
    id uuid primary key default uuid_generate_v4(),
    workspace_id uuid references operators(id) on delete cascade not null,
    full_name text not null,
    phone text not null,
    alt_phone text,
    residence text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. Children
create table if not exists children (
    id uuid primary key default uuid_generate_v4(),
    workspace_id uuid references operators(id) on delete cascade not null,
    parent_id uuid references parents(id) on delete cascade not null,
    full_name text not null,
    school_name text,
    grade text,
    route_name text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. Terms
create table if not exists terms (
    id uuid primary key default uuid_generate_v4(),
    workspace_id uuid references operators(id) on delete cascade not null,
    name text not null,
    start_date date not null,
    due_date date not null,
    end_date date not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. Invoices
create table if not exists invoices (
    id uuid primary key default uuid_generate_v4(),
    workspace_id uuid references operators(id) on delete cascade not null,
    child_id uuid references children(id) on delete cascade not null,
    term_id uuid references terms(id) on delete cascade not null,
    amount numeric(10,2) not null check (amount >= 0),
    status text not null default 'pending' check (status in ('pending', 'partial', 'paid', 'waived')),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 7. Payments
create table if not exists payments (
    id uuid primary key default uuid_generate_v4(),
    workspace_id uuid references operators(id) on delete cascade not null,
    parent_id uuid references parents(id) on delete cascade not null,
    amount numeric(10,2) not null check (amount > 0),
    payment_method text not null check (payment_method in ('mpesa_till', 'cash', 'bank')),
    reference_code text,
    paid_at timestamp with time zone not null default timezone('utc'::text, now()),
    notes text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 8. Payment Allocations
create table if not exists payment_allocations (
    id uuid primary key default uuid_generate_v4(),
    workspace_id uuid references operators(id) on delete cascade not null,
    payment_id uuid references payments(id) on delete cascade not null,
    invoice_id uuid references invoices(id) on delete cascade not null,
    allocated_amount numeric(10,2) not null check (allocated_amount > 0),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 9. Till Inbox
create table if not exists till_inbox (
    id uuid primary key default uuid_generate_v4(),
    workspace_id uuid references operators(id) on delete cascade not null,
    transaction_id text not null,
    mpesa_receipt text not null unique,
    amount numeric(10,2) not null check (amount > 0),
    sender_phone text,
    sender_name text,
    transacted_at timestamp with time zone not null,
    status text not null default 'unmatched' check (status in ('unmatched', 'matched', 'ignored')),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 10. SMS Outbox
create table if not exists sms_outbox (
    id uuid primary key default uuid_generate_v4(),
    workspace_id uuid references operators(id) on delete cascade not null,
    parent_id uuid references parents(id) on delete cascade,
    recipient_phone text not null,
    message text not null,
    message_type text check (message_type in ('term_notice', 'reminder', 'receipt')),
    status text not null default 'queued' check (status in ('queued', 'sent', 'failed')),
    provider_response text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 11. Audit Logs
create table if not exists audit_logs (
    id uuid primary key default uuid_generate_v4(),
    workspace_id uuid references operators(id) on delete cascade not null,
    actor_id uuid references auth.users(id),
    action text not null,
    entity text not null,
    entity_id uuid,
    details jsonb,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Indexes for performance and RLS
create index if not exists idx_operators_workspace on operators(id);
create index if not exists idx_operator_members_user on operator_members(user_id);
create index if not exists idx_operator_members_workspace on operator_members(workspace_id);
create index if not exists idx_parents_workspace on parents(workspace_id);
create index if not exists idx_children_workspace on children(workspace_id);
create index if not exists idx_terms_workspace on terms(workspace_id);
create index if not exists idx_invoices_workspace on invoices(workspace_id);
create index if not exists idx_payments_workspace on payments(workspace_id);
create index if not exists idx_payment_allocations_workspace on payment_allocations(workspace_id);
create index if not exists idx_till_inbox_workspace on till_inbox(workspace_id);
create index if not exists idx_sms_outbox_workspace on sms_outbox(workspace_id);
create index if not exists idx_audit_logs_workspace on audit_logs(workspace_id);

-- Row Level Security (RLS) Enablement
alter table operators enable row level security;
alter table operator_members enable row level security;
alter table parents enable row level security;
alter table children enable row level security;
alter table terms enable row level security;
alter table invoices enable row level security;
alter table payments enable row level security;
alter table payment_allocations enable row level security;
alter table till_inbox enable row level security;
alter table sms_outbox enable row level security;
alter table audit_logs enable row level security;

-- Helper function to get active workspace IDs for current user
create or replace function public.get_user_workspace_ids()
returns setof uuid
language sql security definer
as $$
    select workspace_id from operator_members where user_id = auth.uid();
$$;

-- RLS Policies (Idempotent: drop if exists before create)
drop policy if exists "Operators viewable by workspace members" on operators;
create policy "Operators viewable by workspace members" on operators
    for select using (id in (select public.get_user_workspace_ids()));

drop policy if exists "Operators updatable by workspace owners" on operators;
create policy "Operators updatable by workspace owners" on operators
    for update using (id in (select workspace_id from operator_members where user_id = auth.uid() and role = 'owner'));

drop policy if exists "Operator members viewable by workspace members" on operator_members;
create policy "Operator members viewable by workspace members" on operator_members
    for select using (workspace_id in (select public.get_user_workspace_ids()));

drop policy if exists "Parents scoped by workspace" on parents;
create policy "Parents scoped by workspace" on parents
    for all using (workspace_id in (select public.get_user_workspace_ids()))
    with check (workspace_id in (select public.get_user_workspace_ids()));

drop policy if exists "Children scoped by workspace" on children;
create policy "Children scoped by workspace" on children
    for all using (workspace_id in (select public.get_user_workspace_ids()))
    with check (workspace_id in (select public.get_user_workspace_ids()));

drop policy if exists "Terms scoped by workspace" on terms;
create policy "PostgreSQL Terms scoped by workspace" on terms
    for all using (workspace_id in (select public.get_user_workspace_ids()))
    with check (workspace_id in (select public.get_user_workspace_ids()));

drop policy if exists "Invoices scoped by workspace" on invoices;
create policy "Invoices scoped by workspace" on invoices
    for all using (workspace_id in (select public.get_user_workspace_ids()))
    with check (workspace_id in (select public.get_user_workspace_ids()));

drop policy if exists "Payments scoped by workspace" on payments;
create policy "Payments scoped by workspace" on payments
    for all using (workspace_id in (select public.get_user_workspace_ids()))
    with check (workspace_id in (select public.get_user_workspace_ids()));

drop policy if exists "Payment allocations scoped by workspace" on payment_allocations;
create policy "Payment allocations scoped by workspace" on payment_allocations
    for all using (workspace_id in (select public.get_user_workspace_ids()))
    with check (workspace_id in (select public.get_user_workspace_ids()));

drop policy if exists "Till inbox scoped by workspace" on till_inbox;
create policy "Till inbox scoped by workspace" on till_inbox
    for all using (workspace_id in (select public.get_user_workspace_ids()))
    with check (workspace_id in (select public.get_user_workspace_ids()));

drop policy if exists "SMS outbox scoped by workspace" on sms_outbox;
create policy "SMS outbox scoped by workspace" on sms_outbox
    for all using (workspace_id in (select public.get_user_workspace_ids()))
    with check (workspace_id in (select public.get_user_workspace_ids()));

drop policy if exists "Audit logs scoped by workspace" on audit_logs;
create policy "Audit logs scoped by workspace" on audit_logs
    for all using (workspace_id in (select public.get_user_workspace_ids()))
    with check (workspace_id in (select public.get_user_workspace_ids()));
