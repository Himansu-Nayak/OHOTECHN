# Phase 27.9 — Deployment & Rollback Readiness Plan

**Status:** Readiness assessment only — **no deployment, backup, migration, or restart executed.**

## Recommended Release Sequence (When Authorized)
1. **Pre-Deployment Backup:** Take a full encrypted `pg_dump` backup of the production PostgreSQL 17 database before any backend or migration step.
2. **Database Migration (`V25__workforce_module.sql`):**
   - `V25` is strictly additive (`CREATE TABLE IF NOT EXISTS` / `CREATE INDEX IF NOT EXISTS` for 9 new workforce tables); it does not alter or drop any existing OHOTECH tables (`users`, `products`, `orders`, `payments`, etc.).
   - If enabling Flyway on an existing database, set `SPRING_FLYWAY_ENABLED=true` and `SPRING_FLYWAY_BASELINE_ON_MIGRATE=true` so Flyway records Baseline `1` and executes `V25`.
3. **Backend Deployment:** Build and restart Spring Boot (`backend`) with verified `JWT_SECRET` and SMTP (`SPRING_MAIL_*`) environment variables; confirm `/api/health` returns HTTP 200.
4. **Frontend Deployment:** Build Next.js (`npm run build`) with production `NEXT_PUBLIC_API_URL` and reload PM2; verify `/`, `/products/trackora`, `/admin/workforce`, `/employee`, and `/workforce/accept-invite`.

## Rollback Plan & Database Recovery Limitations
- **Application Rollback:** Revert frontend PM2 release and backend JAR to commit `8efd76b` and restart services. Existing customer, order, and Cashfree payment flows remain unaffected because `V25` is additive.
- **Database Rollback Limitation:** Do **not** blindly `DROP TABLE` on the 9 workforce tables if live employee attendance, task submissions, or issued offer letters have already been created; restore from the pre-deployment `pg_dump` snapshot only if a full point-in-time rollback is required.
