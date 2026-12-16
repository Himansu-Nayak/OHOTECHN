# PHASE 24.6 — DEPLOYMENT RUNBOOK

## 1. Release Scope
- **Branch:** `feat/ohotech-obsidian-amber-transformation`
- **Backend:** Unchanged from `2c506a9` (`0` Java/SQL/migration diffs; zero DB migration impact).
- **Frontend:** 13 updated `.tsx`/`.ts` files + 5 optimized `public/` assets (white header, hero WebP LCP optimization, restored original Trackora logo, interactive Trackora console, WCAG 2.2 AA contrast & `aria-label` fixes).

## 2. Deployment Sequence (Upon Owner Authorization)
1. Commit & push `feat/ohotech-obsidian-amber-transformation` to `origin`.
2. Run `/usr/local/sbin/ohotech-db-backup.sh` on VPS and verify new `.dump.enc` file.
3. On `/home/ohotech/oho_tech`: `git fetch origin && git checkout -B feat/ohotech-obsidian-amber-transformation origin/feat/ohotech-obsidian-amber-transformation && npm ci --prefer-offline && npm run build && pm2 reload oho_tech --update-env`.
4. Run live HTTPS smoke tests (`/`, `/products`, `/products/trackora`, `/faq`, `/checkout`, `/privacy-policy`, `/terms-and-conditions`, `/refund-cancellation`, `/api/trackora/details` `401`, `api.ohotechn.com/api/products` `200`).

## 3. Rollback Sequence
1. `cd /home/ohotech/oho_tech && git checkout 2c506a9 && npm ci --prefer-offline && npm run build && pm2 reload oho_tech --update-env`.
2. Verify `https://ohotechn.com/` returns `200`.
