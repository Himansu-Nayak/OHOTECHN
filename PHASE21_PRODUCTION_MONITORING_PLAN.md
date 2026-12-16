# PHASE 21.7 — PRODUCTION MONITORING & ALERTING PLAN

## 1. Existing Monitoring Posture (`VERIFIED` Read-Only)
- `systemd` manages `ohotech-backend.service` (`journalctl -u ohotech-backend.service`).
- `PM2` manages `oho_tech` Next.js process (`pm2 list` / `~/.pm2/logs/`).
- `Nginx` access/error logs in `/var/log/nginx/`.
- Daily PostgreSQL backup cron (`02:00`) + nightly `PaymentReconciliationScheduler` (`02:00 IST`).
- **Gap:** No automated external uptime/threshold alerting is installed yet (none installed during read-only audit).

## 2. Recommended Alerting Thresholds (Requires Owner Approval to Deploy)
| Signal | Check / Endpoint | Alert Threshold |
| :--- | :--- | :--- |
| **Frontend Availability** | `GET https://ohotechn.com/` | Non-200 or timeout > 5s (2 consecutive checks) |
| **Backend Health & API** | `GET https://api.ohotechn.com/api/products` | Non-200, HTTP 5xx spike (> 5/min), or latency > 3s |
| **TLS Expiration** | `ohotechn.com:443` | `< 14 days` remaining (`notAfter: Mar 5 2027`) |
| **VPS Disk & Memory** | `df -h /`, `free -m` | Disk `> 80%` (currently `14%`) or Available RAM `< 2 GiB` (currently `11 GiB`) |
| **Service Restarts** | `ohotech-backend.service`, PM2 `oho_tech` | Any unexpected restart or `inactive`/`stopped` state |
| **Webhook / Auth Failures** | `journalctl` (`CashfreeWebhookController`, `JwtTokenProvider`) | Spike in `500` webhook errors or `401` bursts |
