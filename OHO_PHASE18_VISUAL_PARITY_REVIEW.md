# OHO TECH — PHASE 18 & 18.1 VISUAL + IA PARITY REVIEW

**Project:** OHO TECH (`https://ohotechn.com/`)  
**Legal Entity:** COGNISOFTO TECHNOLOGIES PRIVATE LIMITED  
**Repository:** `C:\Users\himan\OneDrive\Desktop\oho_tech`  
**Branch:** `feat/ohotech-obsidian-amber-transformation`  
**HEAD SHA:** `8573f215fc3821b28785c768e3158ea686098cf9`  
**Reference Target:** `https://www.airtelpayments.bank.in/`  
**Related Phase 18.1 Documents:**  
- `OHO_AIRTEL_PAGE_INVENTORY.md`  
- `OHO_AIRTEL_NAVIGATION_AUDIT.md`  
- `OHO_OHO_TECH_EXPERIENCE_MAPPING.md`  
**Production Policy:** STRICT PRODUCTION FREEZE (no speculative design changes, no deployment, no VPS modification, no production DB changes, no merge to `main`, no destructive Git actions)

---

## 1. Evidence Separation: Published IA vs. Visual/Motion Capture

1. **Published Information Architecture (IA) & Content Structure (`AVAILABLE — RECONCILED`):**
   - Publicly indexed metadata and content structure from `https://www.airtelpayments.bank.in/` were analysed across all 14 required areas (Personal/Business navigation, categorised products, plans & offers, safety & security, payments, partnerships, benefit storytelling, services showcase, business impact, news & blogs, awards carousel, help & FAQs, contact info, and footer architecture).
2. **Visual, DOM Geometry, Hover, Transition & Animation Evidence (`BLOCKED`):**
   - Automated Chrome CDP (`http://127.0.0.1:9222`) is unavailable, `https://www.airtelpayments.bank.in/` returns Cloudflare `HTTP 403`, and no owner-captured screenshots or screen recordings have been provided yet.
   - Cloudflare was not bypassed, and no visual measurements, hover states, or animation durations were fabricated.

---

## 2. Reconciled 14-Point Coverage Matrix (IA + Visual)

Classification key: `MATCHED` | `PARTIALLY MATCHED` | `DIFFERENT` | `BLOCKED` | `NOT APPLICABLE`

| # | Coverage Area | Published IA Reconciliation (OHO TECH vs. Airtel) | IA Status | Visual / Layout / Motion Parity |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Personal & Business Navigation** | Airtel splits Personal vs. Business/Merchant. OHO TECH adapts this to B2B **Software**, **Services**, and **Solutions** (`src/config/navigation.ts`). | **PARTIALLY MATCHED** (domain-adapted) | **BLOCKED** |
| 2 | **Categorised Product Navigation** | Airtel groups Savings/Wallets, Payments/Transfers, Cards/Transit, Insurance. OHO TECH groups `softwareNav` (7 items incl. TRACKORA) + `solutionsNav` (9 verticals) + category filter pills. | **MATCHED** (structural pattern) | **BLOCKED** |
| 3 | **Plans & Offers** | Airtel shows recharges/bill offers & insurance plans. OHO TECH provides `/pricing` licensing & `/products/trackora/enterprise-quote` (1,000-user quote). | **PARTIALLY MATCHED** (no consumer cashback) | **BLOCKED** |
| 4 | **Safety & Security** | Airtel highlights *Airtel Safe Pay* & *Secure Usage*. OHO TECH highlights **TRACKORA** (*Track Smarter. Protect Better.* — workplace activity intelligence & device governance) and `/technology`. | **PARTIALLY MATCHED** (domain-adapted) | **BLOCKED** |
| 5 | **Payments** | Airtel offers UPI/IMPS/NEFT & Merchant QR. OHO TECH provides Cashfree PG software checkout (`/checkout`, `/my-products`, `/orders`); banking payments excluded. | **DIFFERENT** (software checkout vs. banking rails) | **BLOCKED** |
| 6 | **Partnerships** | Airtel has Retailer/BC network & fintech partners. OHO TECH provides `/partner` (Channel Partner Program) & `InsightsAndPartnershipSection.tsx`. | **MATCHED** (structural pattern) | **BLOCKED** |
| 7 | **Product Benefit Storytelling** | Airtel uses consumer "Safe Second Account" benefit storytelling. OHO TECH uses Obsidian & Amber editorial hero (`HeroExperience.tsx`), TRACKORA spotlight, and `HorizontalCarousel` cards. | **MATCHED** (structural pattern) | **BLOCKED** |
| 8 | **Services Showcase** | Airtel showcases CMS & Salary Solutions. OHO TECH showcases `/services` split into `techServicesNav` (7 items) and `growthServicesNav` (7 items). | **MATCHED** (structural pattern) | **BLOCKED** |
| 9 | **Business Impact Section** | Airtel highlights financial inclusion & digital SBA onboarding. OHO TECH presents verified case studies in `ProofWall.tsx` & `/work` without invented metrics. | **PARTIALLY MATCHED** (no invented metrics) | **BLOCKED** |
| 10 | **News & Blogs** | Airtel publishes press/milestone updates. OHO TECH publishes `/insights` & `/insights/[slug]` engineering articles (`insights_1440.png`). | **MATCHED** (structural pattern) | **BLOCKED** |
| 11 | **Awards Carousel** | Airtel displays an Awards carousel (*ASSOCHAM*, *ET Digiplus*, *India Risk Management*). OHO TECH uses `HorizontalCarousel.tsx` (`01 / 06` → `02 / 06`) for verified software/case studies and does **not** invent awards. | **NOT APPLICABLE** (no unverified awards invented) | **BLOCKED** |
| 12 | **Help & FAQs** | Airtel provides categorised FAQs (KYC, UPI, disputes, DND). OHO TECH provides `/support` (Support Desk) & `/contact`. | **PARTIALLY MATCHED** | **BLOCKED** |
| 13 | **Contact Information** | Airtel provides support/dispute/DND channels. OHO TECH displays `COGNISOFTO TECHNOLOGIES PRIVATE LIMITED`, `+91 7077705885`, and `cognisoftoho@gmail.com` across `/contact` & global `Footer.tsx`. | **MATCHED** | **BLOCKED** |
| 14 | **Comprehensive Footer Architecture** | Airtel uses a multi-column footer with policies, Secure Usage, and regulatory badges. OHO TECH uses a 5-column Obsidian footer (`footer_1440.png`) with `OHO TECH` identity card, `SOFTWARE`, `SERVICES & RESOURCES`, `COMPANY`, and `LEGAL & POLICIES` (`/privacy-policy`, `/terms-and-conditions`, `/refund-cancellation`, `/cookie-policy`, `/disclaimer`). | **MATCHED** (structural pattern) | **BLOCKED** |

---

## 3. Animation & Interaction Comparison (Normal vs. Reduced Motion)

| Animation Surface | OHO TECH (`prefers-reduced-motion: no-preference`) | OHO TECH (`prefers-reduced-motion: reduce`) | Airtel Reference Behaviour | Classification |
| :--- | :--- | :--- | :--- | :--- |
| **Entrance transitions** | Header `0.2s` (`all`); interactive controls `0.15s` | Clamped to `0.01ms` (`1e-05s`) via `globals.css` | Owner recording not yet provided | **BLOCKED** |
| **Dropdown animation** | Mega-menu opens on click/hover (`opened: true`), closes on `Escape` (`closedOnEscape: true`) | Instant state change (`0.01ms`); open/`Escape` functional | Owner recording not yet provided | **BLOCKED** |
| **Carousel movement** | `01 / 06` → `02 / 06` on Next click; `0.15s` button transition; keyboard & touch swipe | `01 / 06` → `02 / 06` functional (`0.01ms`) | Owner recording not yet provided | **BLOCKED** |
| **Scroll reveals** | `ScrollReveal` / `HorizontalCarousel` active | Reduced-motion hooks disable/clamp transforms (`transform: none !important`) | Owner recording not yet provided | **BLOCKED** |
| **Button feedback** | `0.15s` color/background/border transition | Clamped to `0.01ms` (`1e-05s`) | Owner recording not yet provided | **BLOCKED** |
| **Mobile drawer** | Opens cleanly at `390x844` (`opened: true`) | Opens cleanly at `390x844` (`opened: true`, `0.01ms`) | Owner recording not yet provided | **BLOCKED** |
| **Accordion interactions** | Expandable category groups inside mobile drawer (`hasAccordions: true`) | Expandable category groups functional (`hasAccordions: true`) | Owner recording not yet provided | **BLOCKED** |

---

## 4. Protection & Freeze Confirmation

- Existing OHO TECH components and Obsidian & Amber identity preserved with **zero** speculative code or design changes.
- No deployment, no VPS modification, no production database change, no merge to `main`, and no destructive Git actions.
