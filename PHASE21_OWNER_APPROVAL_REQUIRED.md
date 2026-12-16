# PHASE 21 — OWNER APPROVAL REQUIRED

The following actions require explicit owner authorization before execution:

1. **Hero LCP Optimization & Redeploy:** Approve compressing `public/oho_tech_dev_team_background.png` (`1.17 MB`) to WebP/AVIF + `quality={65}` in `HeroExperience.tsx` and redeploying frontend.
2. **Firebase Admin SDK Service Account:** Provide `oho-tech` Firebase service-account JSON (`APP_FIREBASE_CREDENTIALS_PATH`) and approve `ohotech-backend.service` restart.
3. **Isolated PostgreSQL Restore Drill:** Approve running decryption + `pg_restore` of `ohotech_db_20261216_053748.dump.enc` into a temporary non-production database.
4. **Controlled Sandbox / Synthetic E2E Verification:** Approve testing registration, Resend OTP email, and Cashfree sandbox checkout with synthetic test accounts.
5. **External Monitoring & Nginx Hardening:** Approve setting up uptime alerts, `server_tokens off;`, and cleaning up the unrelated `staging.mect.org.in` duplicate Nginx server_name warning.
6. **Final Production Acceptance & `main` Merge:** Sign off on `PHASE21_FINAL_ACCEPTANCE_MATRIX.md`.
