# Workforce Owner Input & External Dependencies Report

1. **PostgreSQL & Flyway Execution:**
   - **Missing Dependency:** `psql` / local PostgreSQL instance is not installed on this workstation, and `flyway-core` is not enabled in `backend/pom.xml`.
   - **Affected Workflow:** Running `backend/src/main/resources/db/migration/V25__workforce_module.sql` against an isolated PostgreSQL 17 database.
   - **Verified Locally:** All 9 JPA entities and schemas verified against H2 in-memory database across 286 backend tests.
   - **Owner Input Required:** Confirm whether to enable `flyway-core` in `pom.xml` or apply `V25__workforce_module.sql` manually / via JPA `ddl-auto=update` on staging/production PostgreSQL.
2. **SMTP / Resend Email Delivery:**
   - **Missing Dependency:** `SPRING_MAIL_HOST` / SMTP credentials are not configured in the local test environment (`EmailService` logs `[DEV EMAIL NOTIFICATION LOG]` and sets `invitationDeliveryStatus = LOGGED_DEV_MODE_NO_SMTP`).
   - **Owner Input Required:** Provide/verify staging SMTP credentials if live invitation & offer letter email dispatch testing is required before production.
