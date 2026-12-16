# Phase 26 — Owner Input Required Report

1. **External Production / Staging SMTP Provider:**
   - **Verified Locally:** Local RFC-5321 SMTP capture (`127.0.0.1:11025`) verified real `JavaMailSender` dispatch of invitation and offer letter emails.
   - **Owner Input Required:** Configure and authorize staging/production `SPRING_MAIL_HOST`, `SPRING_MAIL_PORT`, `SPRING_MAIL_USERNAME`, `SPRING_MAIL_PASSWORD`, and `SPRING_MAIL_FROM_ADDRESS` (e.g. Resend SMTP) for external inbox delivery verification.
2. **Flyway Automation vs. JPA `ddl-auto`:**
   - **Verified Locally:** `V25__workforce_module.sql` executed cleanly on isolated PostgreSQL 17.8 (`ohotech_phase26_test`).
   - **Owner Input Required:** Decide whether to add `flyway-core` to `backend/pom.xml` or apply `V25__workforce_module.sql` manually before disabling `ddl-auto=update` in production.
3. **Production Deployment Authorization:**
   - Branch `feat/office-workforce-digital-marketing` remains strictly local; production deployment and `main` merge require separate explicit owner authorization.
