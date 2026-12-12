# SchoolRide Pay

SchoolRide Pay is a term-based payment collection and reconciliation web application built exclusively for independent school-transport operators in Kenya (managing 21–50 children). 

## Key Architectural & Engineering Rules
- **JavaScript Only:** Pure JavaScript/JSX (`.js` / `.jsx`), absolutely no TypeScript (`.ts`) or TSX (`.tsx`).
- **Framework & Runtime:** Next.js App Router + React + Node.js LTS.
- **Package Manager:** `npm` (with `package-lock.json` preserved).
- **Operator-Only Access:** Only transport providers/operators register and log in. Parents/guardians are records managed by operators and communicate solely via SMS.
- **Sibling Split Allocations:** Support one-parent-to-many-children and one-payment-to-multiple-child-invoices.

---

## Installation & Getting Started

### Prerequisites
- Node.js LTS (v18+ or v20+ / v24+)
- npm

### 1. Clone & Install Dependencies
```powershell
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local` and add your Supabase project credentials:
```powershell
Copy-Item .env.example .env.local
```
*(Note: Database functionality is currently awaiting Supabase setup. Execute the SQL migration in `supabase/migrations/001_initial_schema.sql` in your Supabase SQL Editor to activate live persistence).*

### 3. Run Development Server
```powershell
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
```powershell
npm run build
```

### 5. Run Linter
```powershell
npm run lint
```
