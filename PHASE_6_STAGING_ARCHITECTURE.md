# Phase 6 — Staging Environment Architecture

**Project:** OHO TECH (`COGNISOFTO TECHNOLOGIES PRIVATE LIMITED`)  
**Proposed Staging Frontend URL:** `https://staging.ohotechn.com`  
**Proposed Staging API URL:** `https://staging-api.ohotechn.com`  
**Production Freeze:** No cloud/VPS/DNS resources were created or modified.  

---

## 1. Current Infrastructure Baseline

- `.github/workflows/ci.yml`: Runs Java 21 / Spring Boot 4.1 (`EmailTemplateServiceTest`, `AuthSecurityTests`, `ProductOrderInvoiceTests`) and Node.js 20 Next.js 16 CI (`npm ci`, `tsc`, `eslint`, `npm run build`).
- `.github/workflows/deploy.yml`: Deploys **only** to `production` on Hostinger VPS `srv2000528` (`https://ohotechn.com`) using `ohotech-backend.service` + `pm2 reload oho_tech`.
- **Gap:** No independent staging environment exists today.

---

## 2. Proposed Isolated Staging Architecture

```mermaid
flowchart LR
    Owner["Owner / QA Browser (IP Allowlist / Basic Auth)"] --> Nginx["Nginx TLS Reverse Proxy"]
    Nginx -->|"staging.ohotechn.com"| NextStg["Next.js 16.5.1 Staging (PM2 oho_tech-staging :3001)"]
    Nginx -->|"staging-api.ohotechn.com"| ApiStg["Spring Boot Staging (systemd ohotech-backend-staging :8081)"]
    ApiStg --> PgStg[("PostgreSQL OHOTECH_STAGING")]
    NextStg -->|"firebase@13.5.1"| FbStg["Dedicated Firebase Staging Project (Test Phone / Test Google)"]
    NextStg -->|"/api/quote"| ResendStg["Resend Staging Key + Verified Domain -> Test Mailbox"]
    ApiStg --> CfStg["Cashfree SANDBOX API"]
```

---

## 3. Isolation & Safety Controls

- **Separate URL & Access Control:** `https://staging.ohotechn.com` protected by HTTP Basic Auth or IP allowlist + `X-Robots-Tag: noindex, nofollow`.
- **Separate Runtime & Database:** Dedicated PM2 process (`:3001`), systemd unit (`:8081`), and `OHOTECH_STAGING` PostgreSQL database (zero production customer data).
- **Separate External Services:** Dedicated `.env.staging.example` template with staging Firebase project, Resend staging key/domain, and `CASHFREE_ENVIRONMENT=SANDBOX`.
- **Preview Deployment Option:** Vercel/preview deployments are viable for static/marketing UI previews, but full `/api/quote` + Spring Boot + Cashfree sandbox + Firebase auth parity is best served on an isolated staging vhost/container alongside the backend.
