# Cashfree Merchant Resubmission Checklist

**Project:** OHO TECH (`COGNISOFTO TECHNOLOGIES PRIVATE LIMITED`)  
**Website:** https://ohotechn.com/  
**Status:** Local implementation & QA complete; production deployment & external Cashfree steps pending owner execution.

---

## Part A — Website Implementation Status (Completed Locally)

- [x] **Legal Entity Identity:** `COGNISOFTO TECHNOLOGIES PRIVATE LIMITED` verified in global footer, About Us, Contact Us, Privacy Policy, Terms & Conditions, Refund & Cancellation Policy, Cookie Policy, and Disclaimer.
- [x] **Official Email:** `cognisoftoho@gmail.com` displayed in full with working `mailto:` links across all pages; footer wrapping fixed.
- [x] **Official Phone:** `+91 7077705885` displayed with working `tel:` links across all pages.
- [x] **Contact Form Routing:** `/api/quote` updated to route enquiries to `cognisoftoho@gmail.com` (replacing legacy `kampainfraa@gmail.com`).
- [x] **Mandatory Public Routes:** `/`, `/about`, `/contact`, `/privacy-policy`, `/terms-and-conditions`, `/refund-cancellation` all return HTTP `200` without authentication.
- [x] **Responsive & Accessibility QA:** Zero horizontal overflow across `1440px`, `1366px`, `768px`, `390px`, `360px`; `<h1>` present on `/`; `FinalCTA` input labeled; footer padding clears floating `Support Desk` widget.

---

## Part B — Owner Pre-Deployment & Statutory Review (Owner Action Required)

- [ ] **Review Local Changes:** Inspect `git status` and `git diff` on branch `feat/cashfree-company-identity-compliance` (including the 4 files updated during this audit: `src/app/api/quote/route.ts`, `src/components/layout/Footer.tsx`, `src/components/home/HeroExperience.tsx`, `src/components/home/FinalCTA.tsx`).
- [ ] **Confirm Optional Statutory Details:** Decide whether to add CIN, GSTIN, or a full registered street address in `src/config/site.ts` (currently `Bhubaneswar, Odisha, India`). Do not add unless exact statutory numbers are confirmed.
- [ ] **Verify Production Email Env Vars:** Confirm `RESEND_API_KEY` and `RESEND_FROM_EMAIL` are set in production so `/api/quote` delivers enquiries to `cognisoftoho@gmail.com`.
- [ ] **Deploy to Production (`https://ohotechn.com/`):** Deploy the verified frontend (and any intended backend changes) to production, then verify the live HTTPS URLs:
  - `https://ohotechn.com/`
  - `https://ohotechn.com/about`
  - `https://ohotechn.com/contact`
  - `https://ohotechn.com/privacy-policy`
  - `https://ohotechn.com/terms-and-conditions`
  - `https://ohotechn.com/refund-cancellation`

---

## Part C — Cashfree Merchant Dashboard Actions (External / Owner Only)

- [ ] **Website URL Match:** Confirm `https://ohotechn.com/` is entered accurately in the Cashfree Merchant Dashboard.
- [ ] **Business Details Match:** Confirm Legal Name (`COGNISOFTO TECHNOLOGIES PRIVATE LIMITED`), Brand (`OHO TECH`), Email (`cognisoftoho@gmail.com`), and Phone (`+91 7077705885`) match your Cashfree KYC records.
- [ ] **Payment Gateway Configuration:** Verify Cashfree `CASHFREE_CLIENT_ID`, `CASHFREE_CLIENT_SECRET`, `CASHFREE_WEBHOOK_SECRET`, and `CASHFREE_ENVIRONMENT` (`PRODUCTION` vs `SANDBOX`) on the production backend when ready for live transactions.
- [ ] **Reply to Cashfree Onboarding Team:** Once live deployment is verified, reply to Cashfree with links to `/about`, `/contact`, `/privacy-policy`, `/terms-and-conditions`, and `/refund-cancellation`.
