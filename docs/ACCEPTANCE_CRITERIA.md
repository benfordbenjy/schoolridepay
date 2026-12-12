# SchoolRide Pay - Acceptance Criteria

## 1. Functional Acceptance Criteria
1. **Operator Onboarding:** Operators can register, sign in, and set up their workspace and M-Pesa Till number without entering any M-Pesa PIN or password.
2. **Multi-Child Household Management:** Operators can add a parent/guardian and successfully associate 3 or more children without system limits.
3. **Term & Invoice Creation:** Operators can define a school term and generate child-specific term charges (invoices).
4. **Financial Dashboard:** Dashboard correctly displays total charges, collections, arrears, partial/full invoices, and unallocated Till items.
5. **Sibling Payment Allocation:** Operators can allocate a single payment across multiple invoices for children belonging to the same parent.
6. **Till Reconciliation Inbox:** Incoming M-Pesa Till payments appear in the inbox and remain unmatched until operator confirmation.
7. **Automated Reminders & Suppression:** SMS reminders are dispatched for unpaid balances and automatically suppressed once a household balance reaches zero.
8. **Consolidated Statement:** Operators can view and print/export a consolidated household statement showing individual child charges, allocations, and balances.

---

## 2. Mandatory Automated Test Case: Sibling Payment Allocation
**Test Name:** `test_sibling_payment_allocation`

**Given:**
- Parent "Mary" has three children in workspace:
  - Child A: Invoice #101 = KSh 10,000 (Balance: 10,000)
  - Child B: Invoice #102 = KSh 8,000 (Balance: 8,000)
  - Child C: Invoice #103 = KSh 12,000 (Balance: 12,000)

**When:**
- Mary makes a single Till payment of **KSh 15,000** (`RC999888`).
- Operator allocates **KSh 10,000** to Child A (`Invoice #101`) and **KSh 5,000** to Child B (`Invoice #102`).

**Then:**
- Exactly **1** record is created in the `payments` table for KSh 15,000.
- Exactly **2** records are created in `payment_allocations` (KSh 10,000 and KSh 5,000).
- Invoice #101 status becomes `paid` (Balance: KSh 0).
- Invoice #102 status becomes `partial` (Balance: KSh 3,000).
- Invoice #103 status remains `pending` (Balance: KSh 12,000).
- Total payment ledger entries for this transaction equal 1 (no duplicate receipts).
