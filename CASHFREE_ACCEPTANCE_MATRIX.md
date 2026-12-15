# Cashfree Merchant Verification — Acceptance Matrix

**Merchant Brand:** OHO TECH  
**Legal Entity:** COGNISOFTO TECHNOLOGIES PRIVATE LIMITED  
**Target Domain:** https://ohotechn.com/  
**Verification Environment:** Local Production Build (`http://localhost:3000` via `npm run build && npm run start -p 3000`)  

| No. | Verification Requirement | Expected Result | Status | Verified Evidence |
|---:|---|---|---|---|
| 1 | **Legal company identity** | Clearly visible | **PASS** | `COGNISOFTO TECHNOLOGIES PRIVATE LIMITED` verified in global `<Footer />` on all 6 mandatory routes (`/`, `/about`, `/contact`, `/privacy-policy`, `/terms-and-conditions`, `/refund-cancellation`) and in page bodies of `/about`, `/contact`, and all legal pages. |
| 2 | **Business email** | Full and accessible | **PASS** | `cognisoftoho@gmail.com` displayed in full with clickable `mailto:cognisoftoho@gmail.com` in global footer (`2+` links per page) and `/contact` (`4` `mailto:` links), `/refund-cancellation` (`5` `mailto:` links). Fixed `break-all` wrapping in `Footer.tsx`. |
| 3 | **Contact number** | Visible and clickable | **PASS** | `+91 7077705885` displayed with clickable `tel:+917077705885` in global footer (`2+` links per page), `/about`, `/contact`, and all legal pages. |
| 4 | **Business description** | Clear and genuine | **PASS** | `src/config/site.ts`, homepage, `/about`, `/products`, and `/services` clearly describe custom software development, commercial software licensing (EMR, ERP, POS), and digital growth services. |
| 5 | **About Us** | Accessible | **PASS** | `/about` returns HTTP `200`, zero redirects, title `About Us & Corporate Identity \| OHO TECH`, zero console/page errors, zero broken images. |
| 6 | **Contact Us** | Accessible | **PASS** | `/contact` returns HTTP `200`, zero redirects, interactive form with labeled inputs, leadership cards, and verified corporate contact details. Fixed `/api/quote` recipient from `kampainfraa@gmail.com` to `cognisoftoho@gmail.com`. |
| 7 | **Privacy Policy** | Accessible | **PASS** | `/privacy-policy` returns HTTP `200`, zero redirects, no auth required, discloses actual data collection and third-party payment gateway handling without claiming Cashfree approval. |
| 8 | **Terms & Conditions** | Accessible | **PASS** | `/terms-and-conditions` returns HTTP `200`, zero redirects, no auth required, accurately describes commercial software products, custom services, INR/GST pricing, and IP terms. |
| 9 | **Refund policy** | Accurate and accessible where applicable | **PASS** | `/refund-cancellation` returns HTTP `200`, zero redirects, no auth required, accurately states digital license rules, eligible exceptions, cancellation procedures, and avoids fictitious refund timelines. |
| 10 | **Footer consistency** | Consistent across routes | **PASS** | Shared `<Footer />` rendered via `MarketingLayoutShell.tsx` verified across all mandatory routes with legal entity name, email, phone, and legal policy links. Fixed `pb-24` clearance above floating `Support Desk` widget. |
| 11 | **Mobile usability** | Fully responsive | **PASS** | Verified `scrollWidth === innerWidth` (`hasHorizontalOverflow: false`) across all 30 viewport × route checks (`1440px`, `1366px`, `768px`, `390px`, `360px`). Confirmed visually in mobile screenshots. |
| 12 | **Navigation** | No broken links | **PASS** | All `50` unique internal `<a href="/...">` links discovered across mandatory routes returned HTTP `< 400` (`broken: []`). All `23` public routes returned HTTP `200`. |
| 13 | **Business transparency** | No misleading claims | **PASS** | No invented CIN, GSTIN, street address, false certifications, or claims of Cashfree approval. |
| 14 | **Payment information** | Consistent with actual business operations | **PASS** | Checkout (`/checkout`), Privacy Policy, Terms & Conditions, and Refund Policy consistently describe Cashfree Payments, Razorpay, and verified UPI/bank transfer without exposing gateway secrets in frontend code. |
| 15 | **Technical stability** | No critical runtime errors | **PASS** | `npx tsc --noEmit` (exit 0), `npm run lint` (0 errors), `npm run build` (exit 0, 122 static pages), `node --test tests/auth/email-otp-ux.test.mjs` (7/7 pass), zero browser `console.error` or `pageerror` events. |

**Note on Live Production (`https://ohotechn.com/`):** All 15 checks above are **PASS** against the local production build. Live production deployment remains frozen per Phase 2 rules until owner sign-off.
