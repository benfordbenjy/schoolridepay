# SchoolRide Pay - Database Operations & Maintenance Guide

## 1. Overview
SchoolRide Pay uses Supabase PostgreSQL with Row Level Security (RLS) ensuring strict workspace tenant isolation. All financial transactions and payment allocations are handled via atomic database functions with row-level locks (`SELECT ... FOR UPDATE`) to prevent race conditions and over-allocation.

---

## 2. Applying Database Migrations
1. Log in to the [Supabase Dashboard](https://supabase.com/dashboard).
2. Navigate to your project -> **SQL Editor**.
3. Apply migrations in sequence:
   - Migration 1: `supabase/migrations/001_initial_schema.sql` (Tables, indexes, RLS policies, helper functions)
   - Migration 2: `supabase/migrations/002_atomic_functions_and_tests.sql` (Atomic payment recording, concurrency locks, reversal audit logs)

---

## 3. Verification & Testing
- Run test transactions or execute test scripts located under `supabase/tests/test_sibling_payment_allocation.sql`.
- Verify RLS policies by querying tables under authenticated workspace sessions.

---

## 4. Rollback & Recovery Procedure
- Financial records are immutable; direct `DELETE` on confirmed payments is restricted by design.
- To reverse an erroneous payment, invoke the atomic PostgreSQL function:
  ```sql
  select public.reverse_payment('workspace_uuid', 'payment_uuid', 'Duplicate transaction correction');
  ```
- This automatically restores invoice balances, removes invalid allocations, records an audit log entry in `audit_logs`, and writes a record to `payment_adjustments`.
