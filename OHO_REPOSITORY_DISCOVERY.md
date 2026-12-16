# OHO TECH — Repository Forensic Discovery (Phase 0)

**Date:** 2026-12-15  
**Repository:** `https://github.com/Himansu-Nayak/OHOTECHN`  
**Base Branch:** `feat/cashfree-company-identity-compliance` (`8573f21`)  
**Feature Branch:** `feat/ohotech-obsidian-amber-transformation`  
**Stack:** Next.js `16.5.1` (App Router, Webpack build), React `19.2.8`, Tailwind CSS `4`, TypeScript `5`, Spring Boot `4.1` (Java 21).  

---

## 1. Git & Governance Baseline
- **Open PRs:** `#3` (`fix/security-data-exposure`), `#2` (`docs/ssh-deployment-diagnostic-prompt`).
- **Uncommitted Work Preserved:** `10` Cashfree return-URL / duplicate-UI / test / report files carried cleanly onto `feat/ohotech-obsidian-amber-transformation` without discarding or resetting anything.
- **Production Freeze:** Strict production freeze active (no VPS SSH, no prod DB, no deployment, no `main` merge).

## 2. Architecture Summary
- **Styling:** Tailwind CSS v4 CSS-first `@theme inline` in `src/app/globals.css` (no `tailwind.config.ts`).
- **Layouts:** `RootLayout` (`src/app/layout.tsx`) → `MarketingLayoutShell` (`src/components/layout/MarketingLayoutShell.tsx`), which intentionally isolates `/admin`, `/developer`, `/dashboard`, and `/support` from the public `Header` and `Footer`.
- **Homepage (`src/app/(marketing)/page.tsx`):** `HeroExperience`, `InteractiveMarquee`, `EnterpriseTrustStrip`, `PlatformEnginesShowcase`, `ProductDiscoveryBanner`, `ServicesExperience`, `ProofWall`, `DirectorSection`, `FinalCTA`, `SystemEstimateModal`.
