# PHASE 24.7 — OWNER DEPLOYMENT APPROVAL GATE

**STOPPING AT OWNER APPROVAL GATE — PRODUCTION REMAINS ON `2c506a9`**

- **Current Production Baseline:** `2c506a9` (`srv2000528` / `200.97.161.128`)
- **Proposed Release:** Phase 22–23.3 frontend & asset updates on `feat/ohotech-obsidian-amber-transformation` (`0` backend/DB changes).
- **Verified Quality Gates:** Backend Maven tests (`MVN_EXIT=0`), `tsc` (`0` errors), `eslint` (`0` errors, `849` pre-existing warnings), frontend unit tests (`11/11`), `next build` (`128/128` pages), `axe-core` WCAG 2.2 AA (`0` violations on `/` & `/products/trackora` at `1440px` & `390px`), 5x Cold LCP (median `1,636 ms`, worst `1,760 ms`, `CLS ≤ 0.0005`).
- **Database Migration Impact:** None (`0` backend or schema changes).
- **Estimated Deployment Duration & Downtime:** ~2–3 minutes (`npm ci` + `next build` + `pm2 reload`); near-zero downtime via PM2 reload.
- **Outstanding Risks / Non-Blockers:** Airtel pixel-level comparison remains `BLOCKED` by Cloudflare `HTTP 403`; Firebase Admin SDK credentials remain external-config gated on backend (unchanged from `2c506a9`).

## Actions Requiring Explicit Owner Authorization
1. Commit & push `feat/ohotech-obsidian-amber-transformation` to `origin`.
2. Create fresh pre-deploy PostgreSQL backup on VPS (`/usr/local/sbin/ohotech-db-backup.sh`).
3. Deploy frontend build to `/home/ohotech/oho_tech` and reload PM2 `oho_tech`.
4. Execute live production smoke tests (`Phase 24.9`).
5. *(Optional)* Merge `feat/ohotech-obsidian-amber-transformation` into `main`.
