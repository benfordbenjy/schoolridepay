# SchoolRide Pay - Security and Privacy Policy

## 1. Authentication & Tenant Security
- **Cookie-Based Auth:** Uses `@supabase/ssr` to securely manage session cookies in Next.js Server Components, Middleware, and Route Handlers.
- **Row Level Security (RLS):** Every tenant-owned table (`parents`, `children`, `invoices`, `payments`, `till_inbox`, etc.) has RLS enabled. Policies restrict read and write access strictly to members belonging to the active `workspace_id`.
- **Secret Management:** Supabase service-role keys, database passwords, and API secrets (Africa's Talking / Daraja keys) reside strictly in server-side environment variables (`process.env`) and are never exposed to the browser.

---

## 2. Child Data & Privacy (Kenyan ODPC Compliance)
- **Data Minimization:** Only essential child information (full name, school, grade, route) is collected. No sensitive biometric or unnecessary personal identifiers are stored.
- **Parental Consent:** Transport operators must obtain parent/guardian consent before storing parent phone numbers and student details for transport billing and SMS notices.
- **Retention & Deletion:** Operators can archive or delete student records upon completion of school years or termination of transport services.
- **Legal & Privacy Disclaimer:** While SchoolRide Pay provides technical safeguards, operators must ensure compliance with the Kenya Data Protection Act (ODPC) regarding guardian consent and data processing disclosures.

---

## 3. Financial Data Integrity
- **Immutability of Financial Records:** Payments and allocations maintain an audit trail. Deletions are restricted; adjustments are recorded via audit logs.
- **Unmatched Till Transactions:** Ambiguous M-Pesa Till receipts remain in the Till inbox until explicitly reviewed and allocated by the operator, preventing erroneous balance adjustments.
