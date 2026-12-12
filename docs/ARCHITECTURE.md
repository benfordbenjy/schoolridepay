# SchoolRide Pay - Architecture Specification

## 1. Technology Stack
- **Framework:** Next.js App Router (React, pure JavaScript/JSX, no TypeScript).
- **Runtime:** Node.js LTS (server-side API routes & integrations).
- **Styling:** Tailwind CSS.
- **Database & Auth:** Supabase PostgreSQL, Row Level Security (RLS), and `@supabase/ssr` for cookie-based authentication.
- **UI Components & Icons:** Lucide React, Sonner (toasts).

---

## 2. Architectural Patterns

### 2.1 Server Components vs Client Components
- **Server Components:** Default for all dashboard views, server-side data fetching, and secure repository queries. Ensures sensitive financial data is rendered securely on the server.
- **Client Components:** Used exclusively for interactive elements (forms, payment allocation modals, Till inbox reconciliation actions, mobile navigation state).

### 2.2 Data Access & Service Layer
- Clean service/repository modules (`lib/services/`) encapsulating Supabase client queries.
- Avoids bloated ORMs; uses direct Supabase client query builders with explicit workspace scoping (`.eq('workspace_id', workspaceId)`).

### 2.3 Security & Multi-Tenant Isolation
- Supabase RLS policies enforce `workspace_id` matching on every database operation.
- Server-side route handlers verify session and workspace membership before executing mutations.
- No public or cross-tenant caching; dynamic server rendering with per-request cookie validation.

---

## 3. External Integrations (Adapter Pattern)

### 3.1 SMS Provider Adapter (Africa's Talking)
- Encapsulated in `lib/adapters/sms.js`.
- Handles SMS dispatch for term notices, reminders, and payment receipts.
- Includes fallback/mock mode for development and testing.

### 3.2 M-Pesa Daraja Adapter
- Encapsulated in `lib/adapters/mpesa.js`.
- Designed behind an adapter interface to support manual Till entry and optional automated Daraja Buy Goods STK push / callback webhooks once Safaricom shortcode credentials are confirmed.

---

## 4. Performance Budgets
- **Page Load:** < 1.5s First Contentful Paint on mobile 4G networks.
- **Bundle Size:** Minimal client JavaScript footprint by leveraging React Server Components.
- **Database Queries:** Indexed foreign keys and workspace IDs ensuring query execution < 50ms.
