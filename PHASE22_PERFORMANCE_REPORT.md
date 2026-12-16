# PHASE 22 — PERFORMANCE REPORT

- **Optimization Applied:** Converted `public/oho_tech_dev_team_background.png` (`1,173,419` bytes) to `public/oho_tech_dev_team_background.webp` (`256,862` bytes, `78%` reduction) and added `fetchPriority="high"` + `quality={70}` in `HeroExperience.tsx`.
- **3-Run Local Production Measurements (`http://127.0.0.1:3100/`):**
  - **Run 1 (Cold `/_next/image` resize cache miss):** `LCP = 8,440ms`, `CLS = 0.0001`
  - **Run 2 (Warm cache):** **`LCP = 752ms`**, `CLS = 0.0021`
  - **Run 3 (Warm cache):** **`LCP = 924ms`**, `CLS = 0.0007`
- **Target Evaluation:** Warm LCP (`752ms`–`924ms`) and CLS (`0.0001`–`0.0021`) meet `LCP ≤ 2.5s` and `CLS ≤ 0.1`. First cold `/_next/image` miss remains high if not pre-warmed or `unoptimized` on pre-compressed WebP; INP requires real-user field telemetry.
