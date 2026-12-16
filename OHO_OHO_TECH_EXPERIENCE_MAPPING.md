# OHO TECH — AIRTEL EXPERIENCE TO OHO TECH IA MAPPING (PHASE 18.1)

**Parent Company:** COGNISOFTO TECHNOLOGIES PRIVATE LIMITED  
**Brand:** OHO TECH (`https://ohotechn.com/`)  
**Design System:** Obsidian & Amber (`#111111`, `#242424`, `#FF9B36`, `#F3D0A1`, `#F8F6F2`)  
**Scope:** Information Architecture (IA) & content pattern mapping without copying banking-specific features or inventing unverified metrics/awards.

---

## 1. 14-Point Pattern Mapping

| # | Airtel Pattern | OHO TECH Adaptation (Existing Implementation) | Banking Functionality Excluded / Guardrails |
| :--- | :--- | :--- | :--- |
| 1 | **Personal & Business Navigation** | Replaced consumer/merchant split with **Software** (ready-to-deploy products + TRACKORA), **Services** (Custom Engineering + Growth), and **Solutions** (9 industry verticals). | No personal savings/retail banking tabs. |
| 2 | **Categorised Product Navigation** | `softwareNav` + `solutionsNav` in `src/config/navigation.ts` and category filter pills in `ProductDiscoveryBanner.tsx` (`Featured Systems`, `Healthcare`, `Education`, `Retail & POS`, `Enterprise ERP`, `Commerce`). | No wallets, debit cards, FASTag, NCMC, or insurance categories. |
| 3 | **Plans & Offers** | `/pricing` licensing tiers and `/products/trackora/enterprise-quote` (1,000-user enterprise quotation workflow). | No consumer recharge cashback or promotional banking offers. |
| 4 | **Safety & Security** | **TRACKORA** positioning ("Track Smarter. Protect Better." — workplace activity intelligence & managed-device governance) and `/technology` architecture & security practices. | No Airtel Safe Pay telecom-network 3FA banking claims. |
| 5 | **Payments** | Cashfree PG checkout integration (`/checkout`, `/my-products`, `/orders`) for OHO TECH software/licenses. | No UPI/IMPS/NEFT consumer wallet or merchant QR settlement product. |
| 6 | **Partnerships** | `/partner` ("Partner With Us" / Channel Partner Program for resellers & agencies) and `InsightsAndPartnershipSection.tsx`. | No Business Correspondent (BC) banking agent network. |
| 7 | **Product Benefit Storytelling** | Editorial hero (`HeroExperience.tsx`), `TRACKORA` spotlight banner, and `HorizontalCarousel` product cards with `Learn more →` and `Live demo` actions. | No "Safe Second Account" or video KYC banking copy. |
| 8 | **Services Showcase** | `/services` + 14 dedicated `/services/[slug]` pages split cleanly into Technology Engineering (`techServicesNav`) and Digital Growth (`growthServicesNav`). | No corporate CMS/Salary banking payout services. |
| 9 | **Business Impact Section** | `ProofWall.tsx` and `/work` (`/work/[slug]`) verified software case studies & architecture outcomes. | **No invented company metrics, ratings, or unverified SLA claims.** |
| 10 | **News & Blogs** | `/insights` and `/insights/[slug]` engineering articles surfaced in `InsightsAndPartnershipSection.tsx`. | Technical engineering insights rather than banking press releases. |
| 11 | **Awards Carousel** | `HorizontalCarousel.tsx` (`01 / 06` → `02 / 06`) used for verified software portfolio & case study storytelling. | **No invented awards or unverified industry accolades.** |
| 12 | **Help & FAQs** | `/support` (Support Desk), `/contact`, and product-level guidance. | No DND/telemarketer or KYC banking dispute FAQs. |
| 13 | **Contact Information** | Verified authoritative details across `/contact` and global `Footer.tsx`: `COGNISOFTO TECHNOLOGIES PRIVATE LIMITED`, `+91 7077705885`, `cognisoftoho@gmail.com`. | Preserves Cashfree compliance identity verbatim. |
| 14 | **Comprehensive Footer Architecture** | 5-column Obsidian footer (`Footer.tsx`) covering `OHO TECH` identity/contact card, `SOFTWARE`, `SERVICES & RESOURCES`, `COMPANY`, `LEGAL & POLICIES` (`/privacy-policy`, `/terms-and-conditions`, `/refund-cancellation`, `/cookie-policy`, `/disclaimer`), plus bottom copyright strip. | No banking regulatory/ISO badges not held by OHO TECH. |

---

## 2. Preservation & Freeze Confirmation

- Existing OHO TECH components (`Header.tsx`, `Footer.tsx`, `HeroExperience.tsx`, `ProductDiscoveryBanner.tsx`, `HorizontalCarousel.tsx`, `ProofWall.tsx`, `InsightsAndPartnershipSection.tsx`) already implement the applicable non-banking IA patterns.
- No speculative redesign or code changes were made in Phase 18.1.
