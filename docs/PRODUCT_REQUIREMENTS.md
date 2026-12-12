# SchoolRide Pay - Product Requirements Document (PRD)

## 1. Product Overview
SchoolRide Pay is a term-based payment collection and reconciliation web application built specifically for individual school-transport operators in Kenya. Operators typically manage 21–50 children and collect fees via existing M-Pesa Buy Goods Till numbers. Parents receive SMS notifications only and do not need to install an app. The system handles one-to-many parent-child relationships and supports paying multiple child invoices in a single transaction.

## 2. Core User Workflows

### 2.1 Operator Onboarding & Workspace
1. **Account Creation:** Operator registers with email and secure password via Supabase Auth.
2. **Workspace Setup:** Operator inputs business/transport name, contact phone, operating region, and existing M-Pesa Buy Goods Till number. (No M-Pesa PIN or operator password is ever requested or stored).

### 2.2 Parent & Child Management
1. **Parent/Guardian Record:** Add parent name, primary phone number (for SMS), alternative contact, and physical residence/pickup point.
2. **Child/Student Record:** Add child name, school, grade/class, and route. Each child is linked to a parent/guardian.
3. **Multi-Child Support:** The data model and UI support multiple children per parent (frequently 2–3, without hardcoded limits).

### 2.3 Term & Invoice Management
1. **School Term Setup:** Create a school term specifying Name (e.g., "Term 1 2027"), Start Date, Payment Deadline, and End Date.
2. **Term Charges (Invoices):** Generate invoices per child for the term. Charges can vary by child based on route distance or grade.

### 2.4 Financial Dashboard & Metrics
The dashboard displays real-time operational financials:
- Total Term Charges
- Confirmed Collections
- Outstanding Arrears
- Partially Paid Invoices
- Fully Paid Invoices
- Payments Needing Reconciliation (unmatched Till inbox items)

### 2.5 Payment Recording & Sibling Allocation
1. **Manual Recording:** Operators can log Cash, Bank, or Till payments manually.
2. **Till Transaction Inbox:** Incoming M-Pesa Till transactions are listed. Ambiguous or unallocated payments stay in the inbox until confirmed by the operator.
3. **Multi-Child / Sibling Allocation:** A single payment from a parent can be distributed across multiple child invoices belonging to that household in one unified modal. Partial payments accumulate correctly against individual invoice balances.

### 2.6 SMS Notifications & Reminders
1. Automated or manual dispatch of:
   - Term opening notices & fee statements
   - Due-date reminders
   - Overdue payment reminders
   - Instant payment receipts
2. **Balance Check:** Once a household's relevant balance reaches zero, future reminders for those invoices are automatically suppressed.
3. Opt-out / preference management per parent.

### 2.7 Consolidated Parent Statements
Operators can view and export a single household statement showing:
- Each child's term charge
- Applied payment allocations
- Individual child balances
- Total household cumulative balance

---

## 3. Page List & Navigation Structure
- `/login` & `/register` — Authentication screens
- `/onboarding` — Workspace & M-Pesa Till setup
- `/dashboard` — Financial overview & quick actions
- `/parents` — Parent list, add parent modal, parent detail view
- `/children` — Student directory & filters
- `/terms` — School term configuration
- `/invoices` — Term charges & billing management
- `/payments` — Payment ledger & recording form
- `/reconciliation` — Till transaction inbox & allocation workspace
- `/sms` — Message templates, outbox, and delivery status logs

---

## 4. UX Principles & Mobile Readiness
- **Small Android Phone Optimization:** Operators are frequently on the go. Buttons have large tap targets (minimum 44px), forms are vertically stacked, and key actions are pinned or easily reachable.
- **Plain Language & Immediate Feedback:** Clear confirmation modals, toast alerts (Sonner), and zero ambiguity on financial success or failure.
- **No Decorative Clutter:** Elimination of fake charts or empty metric cards. Every widget provides actionable financial intelligence.
- **Warm, Professional Aesthetics:** Deep slate/navy accents with warm amber/stone highlights reflecting reliable financial infrastructure without feeling sterile.
