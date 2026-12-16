# OHO TECH — AIRTEL NAVIGATION & IA AUDIT (PHASE 18.1)

**Reference:** `https://www.airtelpayments.bank.in/`  
**Target:** `https://ohotechn.com/` (`src/config/navigation.ts`, `src/components/layout/Header.tsx`, `src/components/layout/Footer.tsx`)  
**Visual / Hover / Animation Status:** **BLOCKED** for Airtel reference (Cloudflare `HTTP 403`; CDP `http://127.0.0.1:9222` unavailable)

---

## 1. Published Navigation Structure Comparison

| Navigation Dimension | Airtel Payments Bank (Published IA) | OHO TECH (`src/config/navigation.ts` & `Header.tsx`) | IA Alignment | Visual / Motion Parity |
| :--- | :--- | :--- | :--- | :--- |
| **Audience Segmentation** | Dual consumer (**Personal**) vs. **Business / Merchant** entry | **Software** (products/ERP) + **Solutions** (9 industry verticals) + **Services** (Tech + Growth) | **Adapted** to B2B software & engineering model | **BLOCKED** |
| **Categorised Product Nav** | Savings/Wallets, Payments/Transfers, Cards/Transit, Financial/Insurance | `softwareNav` (7 items: All Software, TRACKORA, Education ERP, Healthcare EMR, Enterprise ERP & HRMS, Retail POS, Pricing & Licensing) | **MATCHED (IA Pattern)** | **BLOCKED** |
| **Services Categorisation** | Merchant/CMS/Salary/VAS | `techServicesNav` (7 engineering services) + `growthServicesNav` (7 digital growth services) | **MATCHED (IA Pattern)** | **BLOCKED** |
| **Pricing / Plans & Offers** | Charges & Fees transparency, Plans & Offers | `/pricing` ("Pricing & Licensing" / "Pricing & Plans") + TRACKORA 1,000-User Enterprise Quote | **Adapted** (commercial software licensing, no consumer cashback) | **BLOCKED** |
| **Company / Resources / Help** | Get to Know Us, Help & FAQs, Register / Login | `companyNav` (About, Leadership, Architecture, Insights, Careers, Partner, Contact), `resourcesNav` (Case Studies, Tech Stack, Insights, Pricing, Downloads, Licenses, Partner), `Login`, `Get a Quote` | **MATCHED (IA Pattern)** | **BLOCKED** |
| **Legal & Footer Nav** | Privacy, Terms of Use, Secure Usage, Telemarketer Reg, ISO badges | `legalNav` (`/privacy-policy`, `/terms-and-conditions`, `/refund-cancellation`, `/cookie-policy`, `/disclaimer`) + 5-column footer with `COGNISOFTO TECHNOLOGIES PRIVATE LIMITED` identity & `+91 7077705885` / `cognisoftoho@gmail.com` | **MATCHED (IA Pattern)** | **BLOCKED** |

---

## 2. Interaction & Motion Audit Boundaries

- **OHO TECH (Verified in Phase 17):**
  - Desktop mega-menu opens on click/hover (`opened: true`), dismisses on `Escape` (`closedOnEscape: true`).
  - Mobile drawer (`390px`) opens with expandable accordion groups (`opened: true`, `hasAccordions: true`).
  - Normal motion (`no-preference`): `0.2s` header transition, `0.15s` button/nav transitions. Reduced motion (`reduce`): `0.01ms` (`1e-05s`).
- **Airtel Payments Bank:**
  - Hover trigger timing, dropdown entrance/exit easing, sticky scroll offset, and mobile drawer animations remain **BLOCKED** until owner-captured browser evidence is provided.
