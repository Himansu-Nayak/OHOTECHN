# PHASE 23 — MOTION DESIGN SYSTEM

- **Engine:** Unified `framer-motion` (`motion`, `AnimatePresence`, `useScroll`, `useTransform`, `useReducedMotion`) + existing GSAP `ScrollReveal` & `MotionProvider`.
- **Accessibility:** All motion hooks and CSS rules (`src/app/globals.css`) respect `prefers-reduced-motion: reduce`, disabling scroll parallax/spring overshoot while keeping all interactive states accessible.
