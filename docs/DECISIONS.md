# Architectural Decisions

1. **JavaScript / JSX Exclusively:** Strictly avoiding TypeScript per instructions to maintain clean, rapid JS prototyping.
2. **Next.js App Router & Server Components:** Leveraging server components for secure database access and client components for interactive UI (modal allocations, forms).
3. **Supabase `@supabase/ssr`:** Cookie-based session management ensuring secure server-side multi-tenant RLS scoping.
4. **Adapter Pattern for Integrations:** Encapsulating M-Pesa Daraja and Africa's Talking SMS behind clean adapter interfaces (`lib/adapters/`) with mock fallbacks.
5. **Operator-Only System Model:** Parents receive SMS only; login and portals are strictly restricted to transport operators.
