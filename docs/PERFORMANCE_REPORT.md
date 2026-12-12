# SchoolRide Pay - Performance Report & Budget Analysis

## 1. Performance Budgets & Metrics
- **First Contentful Paint (FCP):** < 1.2s on mobile 4G networks.
- **JavaScript Bundle Footprint:** Minimal client-side JavaScript by leveraging React Server Components (RSC) for initial page renders and database queries.
- **Database Query Latency:** < 50ms execution time ensured through composite indexing on `workspace_id`, foreign keys, and status/date columns.

## 2. Rendering & Data Fetching Strategy
- **Server Components by Default:** Dashboard metrics and financial listings are rendered via Server Components.
- **Optimized Queries:** Avoids N+1 query waterfalls by leveraging relational joins and server-side aggregation.
- **Pagination & Search:** Server-side search filtering implemented for parents and student directories.

## 3. Caching Policy
- **No Shared Caching of Private Financial Data:** Dynamic server rendering with per-request cookie validation ensures zero leakage of confidential operator or household financial records.
