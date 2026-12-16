# OHO TECH — Route Inventory (Phase 0)

**Total `page.tsx` Routes:** `45` (`4` Auth + `41` Marketing/Dashboard)  
**API Route Handlers:** `src/app/api/quote/route.ts`  

## 1. Auth Routes (`src/app/(auth)/`) — 4 Routes
- `/login`
- `/register`
- `/forgot-password`
- `/verify-email`

## 2. Public Marketing, Product, Service & Legal Routes (`src/app/(marketing)/`) — 35 Routes
- `/` (Homepage)
- `/about`, `/contact`, `/partner`, `/careers`, `/careers/[slug]`
- `/products`, `/products/[id]`, `/pricing`, `/downloads`, `/licenses`
- `/services`, `/services/[slug]`, `/solutions`, `/solutions/[industry]`
- `/work`, `/work/[slug]`, `/technology`, `/insights`, `/insights/[slug]`, `/ai`
- `/book-demo`, `/get-quote`, `/cart`, `/checkout`, `/my-products`, `/orders`, `/subscriptions`, `/notifications`, `/profile`
- `/privacy-policy`, `/terms-and-conditions`, `/refund-cancellation`, `/cookie-policy`, `/disclaimer`

## 3. Isolated Dashboard Routes (`MarketingLayoutShell` isolated) — 6 Routes
- `/admin`, `/admin/audit-logs`, `/admin/crm`
- `/developer`
- `/dashboard`
- `/support`
