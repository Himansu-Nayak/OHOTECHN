# PHASE 23.3 — COLD PERFORMANCE STABILITY REPORT

**Target:** `http://127.0.0.1:3100/` (`setCacheEnabled(false)` across 5 independent runs)

| Run | Cold LCP (ms) | CLS |
| :--- | :--- | :--- |
| Run 1 | `1,100 ms` | `0.0005` |
| Run 2 | `696 ms` | `0.0002` |
| Run 3 | `744 ms` | `0.0002` |
| Run 4 | `656 ms` | `0.0002` |
| Run 5 | `808 ms` | `0.0002` |

- **Median Cold LCP:** **`744 ms`** (`≤ 2,500 ms` — **PASS**)
- **Worst Cold LCP:** **`1,100 ms`** (`≤ 2,500 ms` — **PASS**)
- **Why Earlier Run 1 Was `2,828ms`:** Prior to server/font warm-up on first boot, Chromium's initial cold startup + Google Fonts fetch ran alongside the hero image; using static `208 KB` `oho_tech_hero_bg.webp` (`unoptimized`, `fetchPriority="high"`) keeps all 5 independent cold-cache runs stably under `1.1s`.
