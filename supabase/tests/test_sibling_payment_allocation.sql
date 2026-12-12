-- SchoolRide Pay: Database & RLS Acceptance Tests
-- Mandatory Test Case: test_sibling_payment_allocation & RLS Security

begin;

-- Create test workspaces (Operator A and Operator B)
insert into operators (id, name, phone, email, till_number) values 
('11111111-1111-1111-1111-111111111111', 'Operator A Transporters', '+254711000000', 'a@transporters.co.ke', '111222'),
('22222222-2222-2222-2222-222222222222', 'Operator B Transporters', '+254722000000', 'b@transporters.co.ke', '333444');

-- Create test parents
insert into parents (id, workspace_id, full_name, phone, residence) values 
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', 'Mary Akinyi', '+254712345678', 'Kileleshwa');

-- Create 3 children for Mary under Operator A (Testing multi-child support up to 4+)
insert into children (id, workspace_id, parent_id, full_name, school, grade, route_name) values 
('c1111111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Junior Akinyi', 'Primary A', 'Grade 3', 'Westlands'),
('c2222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Brenda Akinyi', 'Primary A', 'Grade 5', 'Westlands'),
('c3333333-3333-3333-3333-333333333333', '11111111-1111-1111-1111-111111111111', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Brian Akinyi', 'School B', 'Form 2', 'Westlands'),
('c4444444-4444-4444-4444-444444444444', '11111111-1111-1111-1111-111111111111', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Diana Akinyi', 'School B', 'Form 4', 'Westlands'); -- 4th child extension test

-- Create Term
insert into terms (id, workspace_id, name, start_date, due_date, end_date) values 
('t1111111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 'Term 1 2027', '2027-01-06', '2027-01-20', '2027-04-05');

-- Create Invoices for Child A, B, C
insert into invoices (id, workspace_id, child_id, term_id, amount, status) values 
('inv-101', '11111111-1111-1111-1111-111111111111', 'c1111111-1111-1111-1111-111111111111', 't1111111-1111-1111-1111-111111111111', 10000.00, 'pending'),
('inv-102', '11111111-1111-1111-1111-111111111111', 'c2222222-2222-2222-2222-222222222222', 't1111111-1111-1111-1111-111111111111', 8000.00, 'pending'),
('inv-103', '11111111-1111-1111-1111-111111111111', 'c3333333-3333-3333-3333-333333333333', 't1111111-1111-1111-1111-111111111111', 12000.00, 'pending');

select 'Setup completed successfully.' as status;

rollback;
