# AGENTS.md - Development Guidelines for SchoolRide Pay

## 1. Project Overview & Scope
SchoolRide Pay is a term-based payment collection and reconciliation web application built exclusively for independent school-transport operators in Kenya (managing 21–50 children). 

## 2. Core Non-Negotiable Engineering Rules
1. **JavaScript Only:** Pure JavaScript/JSX (`.js` / `.jsx`), absolutely no TypeScript (`.ts`), TSX (`.tsx`), or TypeScript type packages.
2. **Framework & Runtime:** Next.js App Router + React + Node.js LTS.
3. **Package Manager:** `npm` (with `package-lock.json` preserved). Do not mix yarn, pnpm, or bun.
4. **Operator-Only Access:** Only transport providers/operators register and log in. Parents/guardians are records managed by operators and communicate solely via SMS (never login or portal access).
5. **Sibling Split Allocations:** Support one-parent-to-many-children and one-payment-to-multiple-child-invoices.
6. **Database & Payment Safety:** Database functionality is strictly scoped via Supabase PostgreSQL and RLS. No fake working backend in placeholders; unconfigured or pending Supabase setup must be clearly marked as awaiting database activation. Never store M-Pesa PINs or operator passwords.

## 3. Package Manager & Environment Commands
- **Install Dependencies:** `npm install`
- **Development Server:** `npm run dev`
- **Production Build:** `npm run build`
- **Linting:** `npm run lint`

## 4. Application Architecture & Directory Structure
- `src/app/` — Next.js App Router routes and layouts
- `src/components/` — Reusable UI components
- `src/features/` — Feature modules (parents, children, billing, payments, reconciliation, SMS)
- `src/lib/` — Supabase clients, auth helpers, validation, and utilities
- `src/server/` — Server-only services and provider adapters (M-Pesa, Africa's Talking SMS)
- `src/styles/` — Global CSS and design tokens
- `supabase/migrations/` — SQL database migration files
- `supabase/tests/` — Database and RLS tests
- `docs/` — Requirements, architecture, data model, and security specs
- `design/stitch/` — Stitch exports and UI design references

## 5. Quality & Verification
- Run `npm run lint` and `npm run build` after completing any phase.
- Ensure zero `.ts` or `.tsx` files exist in application source code.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
