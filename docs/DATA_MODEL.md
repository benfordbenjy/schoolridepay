# SchoolRide Pay - Data Model & Database Architecture

## 1. Overview
The database schema is designed for PostgreSQL (hosted on Supabase) with strict Row Level Security (RLS) enforcing tenant isolation via `workspace_id`. All application code interacts with the database through Supabase JavaScript clients and structured repository methods.

---

## 2. Entity-Relationship Schema

### `operators` (Workspaces)
Represents the transport operator's organization/workspace.
- `id` (UUID, PK)
- `name` (Text, NOT NULL) - Business/Transport Name
- `phone` (Text, NOT NULL)
- `email` (Text, NOT NULL)
- `till_number` (Text) - M-Pesa Buy Goods Till number
- `created_at` (Timestamp with time zone)

### `operator_members`
Links Supabase Auth users to workspaces (supports future staff members).
- `id` (UUID, PK)
- `workspace_id` (UUID, FK to `operators.id`, NOT NULL)
- `user_id` (UUID, FK to auth.users, NOT NULL)
- `role` (Text, NOT NULL) - e.g., 'owner', 'staff'
- `created_at` (Timestamp with time zone)

### `parents`
Guardians responsible for fee payments across one or more children.
- `id` (UUID, PK)
- `workspace_id` (UUID, FK to `operators.id`, NOT NULL)
- `full_name` (Text, NOT NULL)
- `phone` (Text, NOT NULL) - Primary SMS recipient
- `alt_phone` (Text)
- `residence` (Text) - Pickup/dropoff location
- `created_at` (Timestamp with time zone)

### `children`
Students transported by the operator.
- `id` (UUID, PK)
- `workspace_id` (UUID, FK to `operators.id`, NOT NULL)
- `parent_id` (UUID, FK to `parents.id`, NOT NULL)
- `full_name` (Text, NOT NULL)
- `school_name` (Text)
- `grade` (Text)
- `route_name` (Text)
- `created_at` (Timestamp with time zone)

### `terms`
School terms defined by the operator.
- `id` (UUID, PK)
- `workspace_id` (UUID, FK to `operators.id`, NOT NULL)
- `name` (Text, NOT NULL) - e.g., "Term 1 2027"
- `start_date` (Date, NOT NULL)
- `due_date` (Date, NOT NULL)
- `end_date` (Date, NOT NULL)
- `created_at` (Timestamp with time zone)

### `invoices`
Child-level term charges.
- `id` (UUID, PK)
- `workspace_id` (UUID, FK to `operators.id`, NOT NULL)
- `child_id` (UUID, FK to `children.id`, NOT NULL)
- `term_id` (UUID, FK to `terms.id`, NOT NULL)
- `amount` (Numeric(10,2), NOT NULL) - Total term charge
- `status` (Text, NOT NULL) - 'pending', 'partial', 'paid', 'waived'
- `created_at` (Timestamp with time zone)

### `payments`
Master payment ledger recording funds received from parents.
- `id` (UUID, PK)
- `workspace_id` (UUID, FK to `operators.id`, NOT NULL)
- `parent_id` (UUID, FK to `parents.id`, NOT NULL)
- `amount` (Numeric(10,2), NOT NULL) - Total payment amount received
- `payment_method` (Text, NOT NULL) - 'mpesa_till', 'cash', 'bank'
- `reference_code` (Text) - M-Pesa receipt or bank ref
- `paid_at` (Timestamp with time zone, NOT NULL)
- `notes` (Text)
- `created_at` (Timestamp with time zone)

### `payment_allocations`
Junction table linking a single payment to multiple child invoices (enabling sibling split allocations).
- `id` (UUID, PK)
- `workspace_id` (UUID, FK to `operators.id`, NOT NULL)
- `payment_id` (UUID, FK to `payments.id`, NOT NULL)
- `invoice_id` (UUID, FK to `invoices.id`, NOT NULL)
- `allocated_amount` (Numeric(10,2), NOT NULL)
- `created_at` (Timestamp with time zone)

### `till_inbox`
Incoming M-Pesa Buy Goods transactions awaiting operator review/reconciliation.
- `id` (UUID, PK)
- `workspace_id` (UUID, FK to `operators.id`, NOT NULL)
- `transaction_id` (Text, NOT NULL)
- `mpesa_receipt` (Text, NOT NULL UNIQUE)
- `amount` (Numeric(10,2), NOT NULL)
- `sender_phone` (Text)
- `sender_name` (Text)
- `transacted_at` (Timestamp with time zone, NOT NULL)
- `status` (Text, NOT NULL) - 'unmatched', 'matched', 'ignored'
- `created_at` (Timestamp with time zone)

### `sms_outbox`
Log of all SMS messages dispatched to parents.
- `id` (UUID, PK)
- `workspace_id` (UUID, FK to `operators.id`, NOT NULL)
- `parent_id` (UUID, FK to `parents.id`)
- `recipient_phone` (Text, NOT NULL)
- `message` (Text, NOT NULL)
- `message_type` (Text) - 'term_notice', 'reminder', 'receipt'
- `status` (Text, NOT NULL) - 'queued', 'sent', 'failed'
- `provider_response` (Text)
- `created_at` (Timestamp with time zone)

### `audit_logs`
System audit trail for financial transactions and sensitive actions.
- `id` (UUID, PK)
- `workspace_id` (UUID, FK to `operators.id`, NOT NULL)
- `actor_id` (UUID, FK to auth.users)
- `action` (Text, NOT NULL)
- `entity` (Text, NOT NULL)
- `entity_id` (UUID)
- `details` (JSONB)
- `created_at` (Timestamp with time zone)

---

## 3. Sibling Payment Allocation Example
**Scenario:**
- Parent Mary has three children:
  - Child A owes KSh 10,000 (Invoice #101)
  - Child B owes KSh 8,000 (Invoice #102)
  - Child C owes KSh 12,000 (Invoice #103)
- Mary pays **KSh 15,000** in a single M-Pesa Till transaction (`RC12345678`).

**Database Transaction Execution:**
1. Insert into `payments`:
   - `id`: `pay_uuid_999`
   - `parent_id`: `mary_uuid`
   - `amount`: `15000.00`
   - `payment_method`: `mpesa_till`
   - `reference_code`: `RC12345678`
2. Insert into `payment_allocations`:
   - Allocation 1: `payment_id` = `pay_uuid_999`, `invoice_id` = `Invoice #101`, `allocated_amount` = `10000.00` (Invoice #101 status updated to `paid`)
   - Allocation 2: `payment_id` = `pay_uuid_999`, `invoice_id` = `Invoice #102`, `allocated_amount` = `5000.00` (Invoice #102 status updated to `partial`)
3. Resulting Balances:
   - Child A balance: KSh 0
   - Child B balance: KSh 3,000
   - Child C balance: KSh 12,000
   - Total payment ledger entries: Exactly **1** record (`pay_uuid_999`).

---

## 4. Indexing & Constraints
- Indexes created on `workspace_id` across all tables for high-performance RLS filtering.
- Unique index on `till_inbox(mpesa_receipt)` to prevent duplicate webhook ingestion.
- Check constraints ensuring `allocated_amount > 0` and total payment allocations do not exceed the payment amount.
