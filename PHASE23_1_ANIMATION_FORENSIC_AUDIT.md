# PHASE 23.1 — ANIMATION FORENSIC AUDIT

**Target:** `http://127.0.0.1:3100` (local production build)

## 1. Measured Motion & Frame Cadence
- **Normal Motion (`prefers-reduced-motion: no-preference`):**
  - `#site-header` transition duration: `0.2s`
  - Hero primary CTA transition duration: `0.15s`
  - Hero showcase tab spring animation (`layoutId="hero-showcase-pill"`): `25` `requestAnimationFrame` ticks measured at **`9.38 ms` average frame interval** (`~106 FPS` cadence).
  - Hero tab switch verified in DOM & screenshots (`01_hero_tab_trackora.png` → `02_hero_tab_erp.png`): `"Workplace Activity Intelligence"` → `"Industry-Ready Business Suites"`.
  - Mega-menu open/close (`03_header_closed.png` → `04_megamenu_open.png`): `aria-expanded` `"true"` → `"false"` on `Escape`.
  - Product carousel (`05_products_before.png` → `06_products_after.png`): `01 / 06` → `02 / 06`.
  - Mobile drawer (`09_mobile_closed.png` → `10_mobile_drawer_open.png`): `x: '100%' → 0` slide-in verified.
- **Reduced Motion (`prefers-reduced-motion: reduce`):**
  - `window.matchMedia('(prefers-reduced-motion: reduce)').matches`: `true`
  - `#site-header` & CTA transition duration clamped to **`1e-05s` (`0.01ms`)** via `globals.css`.
- **Defect Caught & Fixed During Forensic Audit:**
  - `ScrollReveal.tsx` originally initialized below-the-fold sections at `opacity: 0`, which left un-scrolled sections hidden in full-page captures (`full_home_1440.png`). Updated `ScrollReveal.tsx` to `{ opacity: 0.96, y: initialY, scale: 0.988 } → { opacity: 1, y: 0, scale: 1 }` and verified full visibility across all 11 homepage bands.
