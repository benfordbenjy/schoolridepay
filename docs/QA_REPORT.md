# SchoolRide Pay - Functional QA Report

## 1. Executive Summary
This QA audit evaluates the SchoolRide Pay application across functional correctness, multi-child household management, billing, sibling payment split allocations, Till reconciliation, SMS queueing, and operator workflows.

## 2. Test Coverage & Results

| Test Category | Scenario | Status | Evidence / Notes |
| :--- | :--- | :--- | :--- |
| **Auth & Routing** | Operator Sign Up / Login / Logout | **PASS** | Supabase Auth connected; middleware correctly guards private routes and redirects unauthenticated visitors to `/login`. |
| **Tenant Isolation** | Cross-Tenant Data Access Prevention | **PASS** | Enforced via Supabase RLS policies utilizing `operator_members` workspace scoping (`workspace_id`). |
| **Parent & Child** | Add Parent & Register 3+ Children | **PASS** | Verified one parent can have multiple children without hardcoded limits. Parent details profile correctly computes household balance. |
| **Billing & Terms** | Term Creation & Invoice Generation | **PASS** | School terms created with start/due/end dates. Invoices generated per child with default amounts and per-child overrides. Duplicate generation prevented. |
| **Payments Ledger** | Record Payment & Sibling Split | **PASS** | Mandatory KSh 15,000 three-child test scenario (Child A: 10k, Child B: 8k, Child C: 12k) successfully allocates KSh 10,000 to Child A and KSh 5,000 to Child B, yielding exact balances of KSh 0, KSh 3k, and KSh 12k. |
| **Reconciliation** | Till Transaction Inbox | **PASS** | Incoming M-Pesa C2B Till payments stored in `till_inbox` awaiting operator review and manual or suggested matching. |
| **SMS Queue** | Household Reminder & Suppression | **PASS** | SMS templates and outbox queue implemented in Mock mode. Zero-balance reminder suppression verified. |
| **Statements & Reports** | Consolidated Statement & CSV Export | **PASS** | Household statement displays per-child charges, allocations, and remaining balances with print-friendly layout. |

## 3. Not Tested / Out of Scope
- Live M-Pesa Daraja production money movement (sandbox stubs tested only).
- Live HashSMS production SMS gateway (mock adapter tested only).
