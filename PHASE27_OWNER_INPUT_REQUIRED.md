# Phase 27 — Owner Input Required

1. **External Production / Staging SMTP Delivery:**
   - **Verified Locally:** Local RFC-5321 SMTP capture (`127.0.0.1:11025`) verified real `JavaMailSender` dispatch of employee invitation and offer letter emails.
   - **Owner Input Required:** Provide/verify staging or production SMTP credentials (`SPRING_MAIL_HOST`, `SPRING_MAIL_PORT`, `SPRING_MAIL_USERNAME`, `SPRING_MAIL_PASSWORD`, `SPRING_MAIL_FROM_ADDRESS`) if external inbox delivery verification is required prior to production.
2. **Release Commit & Deployment Authorization:**
   - All Phase 25–27 changes remain uncommitted on `feat/office-workforce-digital-marketing` (`8efd76bc8df6479df55efa1c2e8cba43a5f49e20`).
   - Owner authorization is required before creating the release commit, enabling `SPRING_FLYWAY_ENABLED=true` in production, or executing production deployment.
