# PHASE 23.2 — PERFORMANCE REPORT

**Measured on `http://127.0.0.1:3100/` (`phase23_2-qa.mjs` — 3x Cold + 3x Warm):**

- **Cold-Cache (`setCacheEnabled(false)`):**
  - Run 1 (first cold boot): `2,828 ms` (`CLS: 0.0001`)
  - Run 2: **`1,096 ms`** (`CLS: 0.0005`)
  - Run 3: **`720 ms`** (`CLS: 0.0005`)
  - **Median Cold LCP:** **`1,096 ms`** (`≤ 2,500 ms` target — **PASS**)
- **Warm-Cache:**
  - Run 1: **`896 ms`** (`CLS: 0.0005`)
  - Run 2: **`344 ms`** (`CLS: 0.0002`)
  - Run 3: **`1,360 ms`** (`CLS: 0.0005`)
  - **Median Warm LCP:** **`896 ms`** (`≤ 2,500 ms` target — **PASS**)
- **Optimization:** Static `208 KB` `public/oho_tech_hero_bg.webp` with `unoptimized` & `fetchPriority="high"` eliminated `/_next/image` on-demand resize overhead.
