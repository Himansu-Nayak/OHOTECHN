# Cashfree Merchant Verification — Final Forensic Compliance Audit

**Project:** OHO TECH  
**Legal Entity:** COGNISOFTO TECHNOLOGIES PRIVATE LIMITED  
**Website:** https://ohotechn.com/  
**Official Email:** [cognisoftoho@gmail.com](mailto:cognisoftoho@gmail.com)  
**Official Phone:** +91 7077705885  
**Git Branch:** `feat/cashfree-company-identity-compliance` (local verification only; production untouched)  
**Audit Date:** 2026-12-15  

---

## 1. Final Readiness Classification

**`CONDITIONALLY READY — OWNER INPUT REQUIRED`**

The local OHO TECH web application passes all 15 Cashfree merchant verification criteria, TypeScript compilation, ESLint (0 errors), Next.js production build, and responsive/accessibility checks across 5 viewports (`1440px`, `1366px`, `768px`, `390px`, `360px`). It is classified as **CONDITIONALLY READY — OWNER INPUT REQUIRED** because:
1. **Production Freeze:** Per Phase 2 rules, changes were verified **locally only** (`http://localhost:3000`) and have **not** been deployed to `https://ohotechn.com/`.
2. **External / Owner Dependencies:** Production deployment, live Cashfree dashboard KYC/URL/webhook configuration, and owner confirmation of email/SMTP routing and optional statutory disclosures (CIN/GSTIN/registered office address) remain pending owner action.

---

## 2. Audit Scope

- **Source Code & Configuration:** `src/config/site.ts`, `src/config/navigation.ts`, `src/components/layout/Footer.tsx`, `src/components/layout/Header.tsx`, `src/components/layout/MarketingLayoutShell.tsx`, `src/app/api/quote/route.ts`, `src/components/home/HeroExperience.tsx`, `src/components/home/FinalCTA.tsx`, and all mandatory public pages.
- **Public Routes Inspected (23 routes):** `/`, `/about`, `/contact`, `/privacy-policy`, `/terms-and-conditions`, `/refund-cancellation`, `/cookie-policy`, `/disclaimer`, `/pricing`, `/products`, `/services`, `/solutions`, `/work`, `/technology`, `/insights`, `/careers`, `/partner`, `/book-demo`, `/get-quote`, `/cart`, `/checkout`, `/downloads`, `/licenses`.
- **Rendered Browser Verification:** Headless Chrome via Puppeteer against local production build (`npm run start -p 3000`).
- **Security & Secret Hygiene:** Static scan of `src/` and `.env.example` for exposed credentials, payment secrets, or conflicting contact data.

---

## 3. Assessment of Previous Implementation

The prior work on branch `feat/cashfree-company-identity-compliance` established a strong foundation:
- Centralized authoritative business details in `src/config/site.ts` (`OHO TECH`, `COGNISOFTO TECHNOLOGIES PRIVATE LIMITED`, `cognisoftoho@gmail.com`, `+91 7077705885`).
- Rendered a consistent global `<Footer />` with an `<address>` block containing the legal entity name, `tel:` link, `mailto:` link, copyright notice, and links to all legal pages.
- Authored accurate, non-fabricated legal pages (`/privacy-policy`, `/terms-and-conditions`, `/refund-cancellation`, `/cookie-policy`, `/disclaimer`) without invented CIN/GSTIN/office addresses or fictitious refund SLA timelines.
- Updated `/about` and `/contact` with clear corporate identity blocks and clickable contact channels.

However, independent forensic verification uncovered **4 real issues** in the codebase and rendered UI that had not been caught previously.

---

## 4. Issues Discovered, Root Causes & Remediation Performed

| # | Severity | Issue Discovered | Root Cause | File Modified | Remediation Performed |
|---|----------|-----------------|------------|---------------|-----------------------|
| 1 | **High** | `/api/quote` form submissions routed emails to legacy personal address `kampainfraa@gmail.com` instead of `cognisoftoho@gmail.com` | Hardcoded recipient array in `src/app/api/quote/route.ts` line 67 | `src/app/api/quote/route.ts` | Replaced hardcoded `'kampainfraa@gmail.com'` with `process.env.QUOTE_RECIPIENT_EMAIL \|\| siteConfig.contact.email` (`cognisoftoho@gmail.com`). |
| 2 | **Medium (UI)** | In desktop footer (`1440px`), `cognisoftoho@gmail.com` wrapped awkwardly as `cognisoftoho@gmail.co` + `m` on the next line | `break-all` utility on the email container in `Footer.tsx` | `src/components/layout/Footer.tsx` | Changed `break-all` to `break-words` and added `whitespace-nowrap` on the `mailto:` `<a>` tag so the email renders on one unbroken line. |
| 3 | **Medium (UI)** | Floating `Support Desk` widget overlapped `Refund & Cancellation` / `Cookies` links in the footer copyright bar at scroll bottom on desktop & mobile | Insufficient bottom padding (`pb-12`) on `<footer>` | `src/components/layout/Footer.tsx` | Increased footer bottom padding from `pb-12` to `pb-24` so legal links sit cleanly above the floating widget. |
| 4 | **Medium (A11y)** | Homepage (`/`) had `0` `<h1>` elements and 1 unlabeled `<input>` in `FinalCTA` | Hero headline used nested `<div>` elements; `FinalCTA` input only had `placeholder` | `src/components/home/HeroExperience.tsx`, `src/components/home/FinalCTA.tsx` | Converted hero headline wrapper to `<h1 ...>` (preserving exact visual styles) and added `aria-label="Enter your work email or system scope"` to the `FinalCTA` input. |

### Non-Blocking Observations Noted
- **Nested `<main>` on `/about` and `/contact`:** `MarketingLayoutShell.tsx` wraps public pages in `<main id="main-content">`, and individual page files (`about/page.tsx`, `contact/page.tsx`, etc.) also render an inner `<main>`. Left untouched to minimize diff scope; recommended for future cleanup.
- **Contact Page `<title>`:** `Contact Us — OHO TECH (COGNISOFTO TECHNOLOGIES PRIVATE LIMITED) | OHO TECH` appends `| OHO TECH` via `buildMetadata()`. Minor cosmetic duplication; non-blocking.
- **Next.js Security Advisory:** `next@16.4.3` emits a build-time advisory recommending a security upgrade (`next upgrade --agent=security`). Left un-upgraded per Phase 2 freeze rules (no unapproved package changes).

---

## 5. Verified Business Identity & Security Checks

- **Brand:** `OHO TECH` — verified across header, hero, About Us, Contact Us, legal pages, and global footer.
- **Legal Entity:** `COGNISOFTO TECHNOLOGIES PRIVATE LIMITED` — verified spelling and presence in global footer, `/about`, `/contact`, `/privacy-policy`, `/terms-and-conditions`, `/refund-cancellation`, `/cookie-policy`, and `/disclaimer`.
- **Email:** `cognisoftoho@gmail.com` with clickable `mailto:cognisoftoho@gmail.com` — verified across all mandatory pages.
- **Phone:** `+91 7077705885` with clickable `tel:+917077705885` — verified across all mandatory pages.
- **No Fabricated Claims:** No invented CIN, GSTIN, registered office address, fake certifications, or Cashfree-approval claims exist.
- **Frontend Secret Hygiene:** No `CASHFREE_CLIENT_SECRET`, `CASHFREE_WEBHOOK_SECRET`, `RAZORPAY_KEY_SECRET`, or `RESEND_API_KEY` values are exposed in `src/`.

---

## 6. Remaining Owner Dependencies

1. **Deploy Verified Branch:** Once approved, merge/deploy the verified changes to `https://ohotechn.com/` so the live site matches the locally audited build.
2. **Owner Input — Optional Statutory Details:** Confirm whether CIN, GSTIN, or a full registered street address (currently `Bhubaneswar, Odisha, India`) should be added to `src/config/site.ts` before Cashfree resubmission.
3. **Owner Input — Email Delivery:** Verify `RESEND_API_KEY` and `RESEND_FROM_EMAIL` (and optionally `QUOTE_RECIPIENT_EMAIL`) are configured in production so `/api/quote` delivers to `cognisoftoho@gmail.com`.
4. **Cashfree Dashboard Actions:** Confirm Cashfree merchant KYC, webhook URL, and website URL (`https://ohotechn.com/`) in the Cashfree Merchant Dashboard.

---

## 7. Evidence Package Locations

- **Acceptance Matrix:** [CASHFREE_ACCEPTANCE_MATRIX.md](file:///c:/Users/himan/OneDrive/Desktop/oho_tech/CASHFREE_ACCEPTANCE_MATRIX.md)
- **Final QA Report:** [CASHFREE_FINAL_QA_REPORT.md](file:///c:/Users/himan/OneDrive/Desktop/oho_tech/CASHFREE_FINAL_QA_REPORT.md)
- **Resubmission Checklist:** [CASHFREE_RESUBMISSION_CHECKLIST.md](file:///c:/Users/himan/OneDrive/Desktop/oho_tech/CASHFREE_RESUBMISSION_CHECKLIST.md)
- **Screenshots Directory:** `cashfree-evidence/screenshots/` (10 captured PNGs across desktop and mobile `390px`)
