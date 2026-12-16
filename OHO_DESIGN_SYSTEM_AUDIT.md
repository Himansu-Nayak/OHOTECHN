# OHO TECH — Design System Audit (Phase 0)

## Current State (`src/app/globals.css` & `src/app/layout.tsx`)
- **Theme Engine:** Tailwind CSS v4 `@import "tailwindcss";` + `@theme inline`.
- **Legacy Palette:**
  - Canvas: `#08090b` (cool blue-black) instead of Obsidian `#0B0B0B` / `#111111`.
  - Surfaces: `#111216`, `#161820`, `#1c1e28` instead of Obsidian Raised `#181818` & Graphite `#242424` / `#2D2D2D`.
  - Primary Accent: Emerald `#10b981` + Sky `#38bdf8` + Teal + Indigo `#6366f1` + Cyan + Purple scattered across components, instead of unified **Amber `#FF9B36`** (`#F28A22` hover, `#D97719` deep, `#F3D0A1` soft) with preserved semantic statuses (`#28B879` success, `#E9A23B` warning, `#EF5B5B` error, `#65A8E8` info).
  - Text: `#ffffff` / `#f8fafc` / `#94a3b8` (cool slate) instead of warm neutral `#F8F6F2` / `#C5BDB2` / `#918A80` / `#68635D`.
  - Borders: `rgba(255,255,255,0.08)` instead of `#33302C` / `#292724` / `#FF9B36` active.
- **Typography:** `Inter` + `JetBrains Mono` loaded in `layout.tsx`; `Space Grotesk` (`--font-space-grotesk`) to be added for headings with `Inter` fallback.
- **Migration Strategy:** Centralize all Obsidian & Amber tokens in `src/design-system/tokens.css` and `src/design-system/theme.ts`, map Tailwind v4 `@theme inline` tokens in `globals.css`, and systematically migrate shared primitives, chrome, homepage, public routes, auth, and dashboards.
