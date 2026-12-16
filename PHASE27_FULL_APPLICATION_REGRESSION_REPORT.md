# Phase 27.7 — Full Application Regression Report

| Check | Command | Exit Code | Observed Result |
|---|---|---|---|
| Complete Backend Maven Suite | `cd backend; .\mvnw.cmd test` | `0` | `Tests run: 286, Failures: 0, Errors: 0, Skipped: 0` (`BUILD SUCCESS`) |
| TypeScript Check | `npx tsc --noEmit` | `0` | 0 errors |
| ESLint Check | `npm run lint` | `0` | `0 errors, 851 warnings` |
| Next.js Production Build | `npm run build` | `0` | `131/131` static pages generated |
| Flyway + PostgreSQL 17.8 + Hibernate `validate` | `ohotech_flyway_test` (`SPRING_FLYWAY_ENABLED=true`, `ddl-auto=validate`) | `0` | `V25__workforce_module.sql` recorded in `flyway_schema_history`; `EntityManagerFactory` initialized cleanly |
| `axe-core` WCAG 2.2 AA (All 16 Tabs) | `node inspect_axe_details.mjs` | `0` | **0 violations** across all 10 `/admin/workforce` tabs, all 6 `/employee` tabs, and `/workforce/accept-invite` |
| Authenticated Browser E2E + Local SMTP | `node phase26_e2e.mjs` | `0` | 14/14 steps passed, 2 real SMTP emails captured, 12/12 responsive screenshots (`overflow: false`) |
