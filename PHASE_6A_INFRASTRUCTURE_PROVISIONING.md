# Phase 6A — Staging Infrastructure Provisioning & Owner Authorization Gate

**Project:** OHO TECH (`COGNISOFTO TECHNOLOGIES PRIVATE LIMITED`)  
**Production Reference:** `https://ohotechn.com/` (Hostinger VPS `srv2000528`)  
**Status:** **STOPPED AT OWNER AUTHORIZATION GATE (NO RESOURCES PROVISIONED)**  

---

## 1. Infrastructure Pre-Flight Findings

- **Existing Production Workflow (`.github/workflows/deploy.yml`):** Targets Hostinger VPS `srv2000528` (`production` only). Uses Spring Boot (`ohotech-backend.service`, default port `8080`, PostgreSQL 17 `OHOTECH` on `5432`) and Next.js (`pm2 reload oho_tech`).
- **Backend Staging Schema & Env (`backend/src/main/resources/application.properties`):** Supports `PORT=8081`, `SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5432/OHOTECH_STAGING`, `FRONTEND_URL=https://staging.ohotechn.com`, `CASHFREE_ENVIRONMENT=SANDBOX`, and `SPRING_JPA_HIBERNATE_DDL_AUTO=update` (or migration-controlled schema creation — never clone production customer data).
- **Existing Staging Resources:** **None** provisioned.

---

## 2. Complete Resource & Cost Inventory (For Owner Approval)

| Resource | Purpose | Estimated Cost | Recommendation |
|---|---|---|---|
| **Option A (Recommended): Separate Staging VPS** | Dedicated Hostinger KVM VPS (2 vCPU / 4–8 GB RAM) for `staging.ohotechn.com` & `staging-api.ohotechn.com` | Paid monthly VPS plan | **Strongly preferred** — full blast-radius isolation from production CPU/RAM/disk/systemd/Nginx |
| **Option B: Shared VPS (Isolated Ports/DB)** | Same Hostinger VPS `srv2000528` (`:3001` PM2 + `:8081` systemd + `OHOTECH_STAGING` DB) | \$0 incremental | Higher risk (see Section 3 below) |
| **DNS A Records** | `staging.ohotechn.com` and `staging-api.ohotechn.com` | \$0 (existing domain) | Required for TLS & Firebase Authorized Domains |
| **TLS Certificates** | Let's Encrypt (`certbot`) for both staging subdomains | \$0 | Mandatory for OAuth, HSTS, and Cashfree SDK |
| **Dedicated Firebase Staging Project** | Isolated Google/Phone Auth + test phone numbers | \$0 (Spark/Blaze free tier for QA) | Mandatory to avoid polluting production auth users |
| **Resend Staging API Key & Verified Subdomain** | Isolated email testing (`staging.ohotechn.com` or verified domain) | \$0 (free tier) | Mandatory to test `/api/quote` without customer impact |
| **Cashfree Sandbox Credentials** | Sandbox `CLIENT_ID`, `CLIENT_SECRET`, `WEBHOOK_SECRET` | \$0 | Mandatory (`CASHFREE_ENVIRONMENT=SANDBOX`) |

---

## 3. Security Implications of Shared Infrastructure (Option B vs Option A)

- **Shared Host Risk:** If staging runs on `srv2000528`, a misconfigured `SPRING_DATASOURCE_URL`, `pm2` reload, Nginx `server_name`, or resource-exhaustion bug during QA can affect live `https://ohotechn.com/` availability or accidentally touch the production `OHOTECH` database.
- **Required Safeguards Regardless of Option:** Separate `OHOTECH_STAGING` DB + dedicated least-privilege DB user, no production secrets reused, HTTP Basic Auth or IP allowlist on `staging.ohotechn.com`, `127.0.0.1`-bound internal ports (`3001`, `8081`, `5432`), and TLS via Nginx.
