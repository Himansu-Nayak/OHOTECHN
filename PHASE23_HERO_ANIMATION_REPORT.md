# PHASE 23 — HERO ANIMATION REPORT

- **Implemented (`src/components/home/HeroExperience.tsx`):**
  - Scroll-linked background parallax (`useScroll` + `useTransform` on `oho_tech_dev_team_background.webp`).
  - Staggered entrance (`0.04s` eyebrow → `0.12s` H1 → `0.20s` subtitle → `0.28s` CTAs + `0.24s` floating showcase card).
  - Interactive 3-tab showcase (`TRACKORA` | `ERP & EMR` | `Engineering`) with spring `layoutId="hero-showcase-pill"` indicator and `AnimatePresence` content transition.
  - Verified live in `phase23-qa.mjs`: tab switch updates `#hero h2` to `"Industry-Ready Business Suites"`.
