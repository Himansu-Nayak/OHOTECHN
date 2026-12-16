# PHASE 22 — ANIMATION & INTERACTION REPORT

- **Normal Motion (`prefers-reduced-motion: no-preference`):** Header `0.2s` transition; interactive CTAs/nav buttons/carousel arrows `0.15s` transitions; `HorizontalCarousel` keyboard & touch swipe support.
- **Reduced Motion (`prefers-reduced-motion: reduce`):** `src/app/globals.css` clamps `transition-duration` and `animation-duration` to `0.01ms` (`1e-05s`) with `transform: none !important`, while preserving full interactive functionality.
- **Airtel Reference Motion Parity:** Remains `BLOCKED` pending owner-captured browser recordings of `https://www.airtelpayments.bank.in/`.
