# OHO TECH — PHASE 20 ROUTE ACCEPTANCE MATRIX

**Branch:** `feat/ohotech-obsidian-amber-transformation`  
**Build Output:** `128/128` routes compiled (`npm run build` exit `0`)

| Route Group | Routes | Access Level | Navigation / Discoverability | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Homepage** | `/` | Public | Header `Home`, Logo, Footer | **PASS** |
| **Products & Catalog** | `/products`, `/products/[id]` | Public | Header `Software` mega-menu, Hero CTA, Footer | **PASS** |
| **TRACKORA** | `/products/trackora`, `/products/trackora/enterprise-quote` | Public | Header `Software` mega-menu + Spotlight, Footer | **PASS** |
| **TRACKORA Authenticated** | `/products/trackora/details`, `/account/products/trackora`, `/api/trackora/details` | Authenticated (`401`/`503` fail-closed) | Protected by `AuthContext` + server-side `/api/auth/me` check | **PASS** |
| **Services** | `/services`, `/services/[slug]` | Public | Header `Services` mega-menu, Footer | **PASS** |
| **Solutions & Industries** | `/solutions`, `/solutions/[industry]` | Public | Header `Solutions` mega-menu | **PASS** |
| **Insights & Work** | `/insights`, `/insights/[slug]`, `/work`, `/work/[slug]` | Public | Header `Insights` & `Company`, Footer | **PASS** |
| **Careers, About, Partner, Contact** | `/careers`, `/careers/[slug]`, `/about`, `/partner`, `/contact`, `/book-demo`, `/get-quote` | Public | Header `Company` mega-menu, `Get a Quote`, Footer | **PASS** |
| **Help & FAQs** | `/faq` | Public | `resourcesNav`, Footer `Services & Resources` | **PASS** |
| **Auth** | `/login`, `/register`, `/forgot-password`, `/verify-email` | Public | Header `Login`, Mobile drawer `Login`/`Register` | **PASS** |
| **Customer Dashboards & Commerce** | `/dashboard`, `/my-products`, `/orders`, `/subscriptions`, `/licenses`, `/downloads`, `/notifications`, `/profile`, `/cart`, `/checkout` | Authenticated / Cart | Header Cart, Post-login navigation | **PASS** |
| **Support** | `/support` | Authenticated Support Desk | Footer `Support Desk`, `/faq` CTA | **PASS** |
| **Admin & Developer** | `/admin`, `/admin/audit-logs`, `/admin/crm`, `/developer` | Role-gated (`ADMIN`/`DEVELOPER`) | Role-based access | **PASS** |
| **Legal Pages** | `/privacy-policy`, `/terms-and-conditions`, `/refund-cancellation`, `/cookie-policy`, `/disclaimer` | Public (no auth required) | Footer `Legal & Policies` + bottom strip | **PASS** |
