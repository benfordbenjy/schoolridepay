# SchoolRide Pay - UI/UX Design Specification & Handoff

## 1. Design Philosophy & Visual Aesthetic
- **Kenyan Small-Business SaaS Vibe:** Designed for independent school-transport operators in Kenya managing 21–50 children. Operators are busy and often on mobile devices while coordinating morning and evening pickups. The interface must be immediate, practical, and require zero training.
- **Color Palette:**
  - **Background:** Warm off-white (`#fcfbf9` / `#f8fafc`) to reduce eye strain under bright Kenyan sunlight.
  - **Primary / Brand:** Deep ink navy (`#0f172a` / `#1e293b`) for primary navigation, headers, and key actions.
  - **Success / Paid:** Muted forest green (`#15803d` / `#22c55e`) for fully paid invoices and confirmed collections.
  - **Attention / Partial:** Warm amber (`#b45309` / `#f59e0b`) for partial payments and pending reconciliation items.
  - **Alert / Overdue:** Restrained red (`#b91c1c` / `#ef4444`) for overdue arrears and failed deliveries.
- **Typography & Formatting:**
  - Clean sans-serif hierarchy (Inter / system fonts).
  - Currency formatting: Always formatted explicitly as `KSh 12,000` (Kenyan Shillings with comma separators).
  - Date conventions: East Africa Time (`EAT`, DD/MM/YYYY or 12-hour AM/PM).
- **Accessibility & Mobile Readiness:**
  - Touch targets minimum 44px.
  - Stacked mobile layout with bottom navigation / compact drawer.
  - High contrast text ensuring readability in diverse lighting.

---

## 2. Complete Screen Inventory (15 Screens)
1. **`/login` & `/register`:** Operator authentication and account registration.
2. **`/onboarding`:** First-time workspace setup (Business name, phone, M-Pesa Buy Goods Till number, timezone, SMS sender ID; **never asks for M-Pesa PIN**).
3. **`/dashboard`:** Main financial overview (Term selector, total billed, collected, outstanding, counts for paid/partial/unpaid, recent activity, prominent quick action buttons).
4. **`/parents`:** Parent directory with search by name/phone, household child count, total balance, and clear status badges.
5. **`/parents/[id]`:** Parent details view showing multiple children, individual term invoices, historic balances, contact preferences, and consolidated household balance.
6. **`/parents/new` & `/parents/[id]/edit`:** Form for adding or editing parent/guardian details.
7. **`/children/new` & `[id]/edit`:** Form for adding/editing students and linking them to an existing parent (supports adding 2nd or 3rd child without duplicate parent creation).
8. **`/terms`:** Terms list and create-term wizard (Name, start date, due date, end date).
9. **`/terms/[id]/generate`:** Generate term charges (choose children, set default amount, allow per-child route/grade overrides, preview total before confirming).
10. **`/invoices`:** Invoices and arrears view with filters for paid, partial, unpaid, and overdue.
11. **`/payments/new`:** Record payment flow (amount, method, date, receipt/reference, parent selection, and sibling allocation across multiple child invoices with real-time remaining balance reconciliation).
12. **`/reconciliation`:** Till transaction inbox (unmatched M-Pesa receipts, suggested matches, manual confirmation/review, and rejection/ignore).
13. **`/sms`:** SMS centre (reminder rules, message templates, recipient list, test SMS sender, message delivery history logs).
14. **`/parents/[id]/statement`:** Consolidated household statement with per-child rows, applied allocations, individual child balances, and total household cumulative balance.
15. **`/settings`:** Operator profile, Till configuration status, SMS gateway settings, reminder automation schedule, privacy/consent compliance notices, and account settings.

---

## 3. Interaction Prototypes (Flows A – E)

### Flow A: Creating One Parent and Registering Three Children
1. Operator navigates to **Parents** -> clicks **Add Parent**.
2. Fills in Parent Name ("Mary Akinyi"), Phone ("+254712345678"), and Residence ("Kileleshwa"). Saves parent record.
3. On parent detail view, clicks **Add Child**.
4. Enters Child 1 ("Junior Akinyi", Grade 3, Route: Westlands). Saves.
5. Clicks **Add Child** again on the same parent profile. Enters Child 2 ("Brenda Akinyi", Grade 5, Route: Westlands). Saves.
6. Clicks **Add Child** a third time. Enters Child 3 ("Brian Akinyi", Grade 7, Route: Westlands). Saves.
7. Result: 1 parent record linked to exactly 3 children under the operator's workspace without duplicate parent profiles.

### Flow B: Creating a Term and Generating Child-Specific Invoices
1. Operator navigates to **Terms** -> clicks **Create Term**.
2. Enters "Term 1 2027", Start Date (06/01/2027), Due Date (20/01/2027), End Date (05/04/2027). Saves term.
3. Navigates to term billing -> clicks **Generate Invoices**.
4. Selects active children and sets default term fee (e.g., `KSh 10,000`).
5. Overrides Child 3's fee to `KSh 12,000` due to a longer remote route.
6. Previews total billing (`KSh 32,000` across 3 children) and clicks **Confirm & Generate Invoices**.

### Flow C: Recording a KSh 15,000 Payment with Sibling Split Allocation
1. Operator clicks **Record Payment**.
2. Selects Parent Mary Akinyi.
3. Enters Payment Amount: `KSh 15,000`, Method: `M-Pesa Till`, Reference: `RC999888`.
4. The sibling allocation modal opens automatically displaying open invoices:
   - Child A (Invoice #101): `KSh 10,000` balance
   - Child B (Invoice #102): `KSh 8,000` balance
   - Child C (Invoice #103): `KSh 12,000` balance
5. Operator allocates `KSh 10,000` to Child A (Invoice #101) and `KSh 5,000` to Child B (Invoice #102).
6. Live summary confirms: Total Payment (`KSh 15,000`) = Allocated (`KSh 15,000`) | Remaining Unallocated (`KSh 0`).
7. Saves payment. Result: 1 payment record (`RC999888`), 2 payment allocations, Invoice #101 status = `paid` (balance `KSh 0`), Invoice #102 status = `partial` (balance `KSh 3,000`), Invoice #103 status = `pending` (balance `KSh 12,000`).

### Flow D: Reviewing an Unmatched Till Transaction
1. Operator navigates to **Till Reconciliation**.
2. Views unmatched M-Pesa receipt item (`RC4567890 - KSh 8,000 from 0712345678`).
3. System suggests matching parent "Mary Akinyi" based on sender phone number.
4. Operator clicks **Confirm Match**, selects the open invoice for Child B, and saves.
5. Till inbox item status changes from `unmatched` to `matched`, and a corresponding payment record is created and allocated.

### Flow E: Previewing an SMS Reminder Before Automation
1. Operator navigates to **SMS Centre**.
2. Selects message template: "Fee Balance Reminder".
3. Previews live dynamic text: *"Dear Mary, transport balance for your children (Junior, Brenda) for Term 1 2027 is KSh 3,000. Pay via Till 543210. Thank you - SchoolRide Pay."*
4. Clicks **Send Test SMS** to their own operator phone to verify formatting.
5. Enables automated due-date reminder rules.

---

## 4. Google Stitch Reference
- **Stitch Project ID:** `projects/8482451393352532299`
- **Project Title:** `SchoolRide Pay - Transport Operator Dashboard`
- Use Stitch web interface (`stitch.withgoogle.com`) with the design prompt provided in handover for visual mockup generation.
