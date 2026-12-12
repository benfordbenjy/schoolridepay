# SchoolRide Pay - Security Review & Threat Assessment

## 1. Authentication & Session Security
- **Cookie-Based Auth:** Implements `@supabase/ssr` server-side session validation in middleware and route handlers, preventing cookie tampering or session fixation.
- **Operator-Only Access:** Parents/guardians have no login credentials, portal access, or authentication routes.

## 2. Row Level Security (RLS) & Tenant Isolation
- **RLS Enabled:** All tenant-owned tables (`parents`, `children`, `terms`, `invoices`, `payments`, `payment_allocations`, `till_inbox`, `sms_outbox`, `audit_logs`) have RLS enabled.
- **Workspace Derivation:** Access is derived from authenticated membership (`auth.uid()` via `operator_members`), preventing user-editable metadata manipulation.

## 3. Secret Management
- **Server-Only Credentials:** Supabase service role keys, M-Pesa Daraja consumer keys/passkeys, and SMS API keys reside strictly in server-side environment variables (`process.env`) and are never exposed to the browser bundle (`NEXT_PUBLIC_` prefix is strictly restricted to non-sensitive public keys).

## 4. Financial Data Integrity
- **Immutability & Reversal Audit Trail:** Confirmed payments cannot be silently deleted or edited. Corrections require invoking the atomic `reverse_payment` RPC function which records an audit log and reversal reason.
- **Concurrency Protection:** Payment allocation functions utilize `SELECT ... FOR UPDATE` row locks on invoices to prevent race conditions and over-allocation.

## 5. Kenyan Privacy & Compliance (ODPC)
- **Data Minimization:** Only essential transport details (student name, school, grade, route) and guardian phone numbers are collected.
- **Compliance Recommendation:** Operators must ensure proper guardian consent is obtained for processing transport billing data under the Kenya Data Protection Act.
