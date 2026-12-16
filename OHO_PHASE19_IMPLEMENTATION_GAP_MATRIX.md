# OHO TECH — PHASE 19 IMPLEMENTATION GAP MATRIX

**Branch:** `feat/ohotech-obsidian-amber-transformation`  
**Reference:** Airtel Payments Bank (`https://www.airtelpayments.bank.in/`)  
**Target:** OHO TECH (`https://ohotechn.com/`)  
**Note:** Visual/animation parity with Airtel remains **BLOCKED** pending owner-captured reference screenshots/recordings.

| # | Category | Reference IA | Existing OHO TECH Implementation | Missing Capability (Pre-Phase 19) | Relevant Route(s) | Relevant Component(s) | Required Action | Acceptance Criteria | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Personal & Business Navigation** | Consumer vs. Business/Merchant split | Software, Services, Solutions mega-menus | None (domain-adapted to B2B software) | `/` | `Header.tsx`, `navigation.ts` | Preserve | Mega-menu opens/dismisses cleanly; mobile accordions work | **PASS** |
| 2 | **Categorised Product Navigation** | Categorised product groups | `softwareNav`, `solutionsNav`, category filter pills | None | `/products`, `/solutions/[industry]` | `ProductDiscoveryBanner.tsx`, `Header.tsx` | Preserve | All categories & TRACKORA navigable | **PASS** |
| 3 | **Plans & Offers** | Transparent charges, plans & offers | `/pricing` + TRACKORA 1,000-user quote | None (no banking cashback) | `/pricing`, `/products/trackora/enterprise-quote` | Pricing & quote pages | Preserve | Licensing & quote routes accessible | **PASS** |
| 4 | **Safety & Security** | Airtel Safe Pay & Secure Usage | TRACKORA governance + `/technology` | None (no telecom 3FA claims) | `/products/trackora`, `/technology` | `ProductDiscoveryBanner.tsx` | Preserve | TRACKORA positioning intact | **PASS** |
| 5 | **Payments** | UPI/IMPS/NEFT & Merchant QR | Cashfree PG checkout | None (banking rails excluded) | `/checkout`, `/my-products`, `/orders` | Checkout UI | Preserve | Cashfree checkout unit tests pass (`4/4`) | **PASS** |
| 6 | **Partnerships** | Retailer/BC & fintech partners | `/partner` + `InsightsAndPartnershipSection` | None | `/partner`, `/` | `InsightsAndPartnershipSection.tsx` | Preserve | Partner route & homepage section live | **PASS** |
| 7 | **Product Benefit Storytelling** | Benefit-led hero & product cards | `HeroExperience`, TRACKORA banner, `HorizontalCarousel` | None | `/`, `/products/[id]` | `HeroExperience.tsx`, `HorizontalCarousel.tsx` | Preserve | Carousel pagination & product storytelling active | **PASS** |
| 8 | **Services Showcase** | Enterprise & merchant services | `/services` + 14 `/services/[slug]` pages | None | `/services`, `/services/[slug]` | `navigation.ts` | Preserve | Tech & Growth services navigable | **PASS** |
| 9 | **Business Impact Section** | Financial inclusion & milestones | `ProofWall.tsx` + `/work` case studies | None (no invented metrics) | `/`, `/work`, `/work/[slug]` | `ProofWall.tsx` | Preserve | Verified case studies only | **PASS** |
| 10 | **News & Blogs** | Press & milestone updates | `/insights` + `/insights/[slug]` | None | `/insights`, `/insights/[slug]` | `InsightsAndPartnershipSection.tsx` | Preserve | Insights links return HTTP 200 | **PASS** |
| 11 | **Awards Carousel** | Industry awards carousel | `HorizontalCarousel` for software/case studies | Genuine awards (none held) | `/` | `HorizontalCarousel.tsx` | Do not invent awards | Zero unverified awards claimed | **NOT APPLICABLE** |
| 12 | **Help & FAQs** | Categorised public FAQs | `/support` is auth-gated Support Desk | **Dedicated public categorised `/faq` page** | `/faq`, `/support` | `src/app/(marketing)/faq/page.tsx` | **Implemented `/faq` + linked in footer/nav** | Public HTTP 200, category filters, accessible accordions | **PASS** (Closed in Phase 19) |
| 13 | **Contact Information** | Support & dispute channels | `COGNISOFTO TECHNOLOGIES PRIVATE LIMITED`, `+91 7077705885`, `cognisoftoho@gmail.com` | None | `/contact`, `/faq`, global footer | `Footer.tsx`, `site.ts` | Preserve | Legal entity, tel, mailto verified | **PASS** |
| 14 | **Comprehensive Footer Architecture** | Multi-column footer + policies | 5-column Obsidian footer + `legalNav` | Link to public `/faq` | All public routes | `Footer.tsx` | **Added `Help & FAQs` (`/faq`) link** | `footer a[href="/faq"]` present & working | **PASS** |
