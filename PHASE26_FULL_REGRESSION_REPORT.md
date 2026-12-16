# Phase 26.7 — Full Regression Report

| Check | Command | Exit Code | Result |
|---|---|---|---|
| Complete Backend Maven Test Suite | `cd backend; .\mvnw.cmd test` | `0` | `Tests run: 286, Failures: 0, Errors: 0, Skipped: 0` |
| TypeScript Check | `npx tsc --noEmit` | `0` | 0 errors |
| Next.js Production Build | `npm run build` | `0` | `131/131` static pages generated |
| ESLint Check | `npm run lint` | `0` | `0 errors, 851 warnings` |
| PostgreSQL 17.8 Migration (`V25`) | `psql.exe -v ON_ERROR_STOP=1 -f V25__workforce_module.sql` | `0` | 9 workforce tables + indexes created |
| Live Authenticated Browser E2E + SMTP | `node phase26_e2e.mjs` | `0` | 14/14 steps passed, 2 real SMTP emails captured, 12/12 responsive screenshots (`overflow: false`) |
