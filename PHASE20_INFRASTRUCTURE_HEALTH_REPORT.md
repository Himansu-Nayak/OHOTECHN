# PHASE 20 — INFRASTRUCTURE HEALTH REPORT

**Target:** Hostinger VPS (`srv2000528` / `200.97.161.128`) — Ubuntu (`Linux 7.0.0-38-generic x86_64`)

| Component | Observed Evidence | Status |
| :--- | :--- | :--- |
| **OS & Load** | Uptime `60 days, 20:14`; load average `0.05, 0.14, 0.13`; CPU `97.7%` idle | **VERIFIED** |
| **Memory & Swap** | `15Gi` total, `3.6Gi` used, `11Gi` available (`0B` swap) | **VERIFIED** |
| **Disk Space** | `/dev/sda1` `193G` total, `27G` used, `167G` available (`14%` used) | **VERIFIED** |
| **Nginx** | `active`; `nginx -t` passed (minor warning: conflicting server name on unrelated `staging.mect.org.in` tenant config) | **VERIFIED** |
| **TLS Certificate** | Let's Encrypt `CN=ohotechn.com` (`issuer=C=US, O=Let's Encrypt, CN=YE2`), valid `Dec 5 2026` → `Mar 5 2027` | **VERIFIED** |
| **Backend (`systemd`)** | `ohotech-backend.service` `active (running)`, PID `544053`, `490.1M` RAM, port `127.0.0.1:8080` | **VERIFIED** |
| **Frontend (`PM2`)** | `oho_tech` `online`, PID `545388`, `58.2mb` RAM, `0%` CPU, port `*:3000` | **VERIFIED** |
| **PostgreSQL** | `active`, `pg_isready` accepting connections | **VERIFIED** |
