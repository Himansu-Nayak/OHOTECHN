# PHASE 23.2 — ACCESSIBILITY REPORT (`axe-core` WCAG 2.2 AA)

**Runner:** `axe-core` (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`) in headless Chromium (`1440×900`)

| Route | Violations | Passes | Notes |
| :--- | :--- | :--- | :--- |
| `/products/trackora` | **`0`** | `27` | Fixed `#9A4D00` active nav contrast & `SupportChatWidget.tsx` `aria-label` (`Support Desk — Open OHO TECH Support Assistance`) |
| `/` | **`1`** (`color-contrast`, `15` nodes) | `28` | `label-content-name-mismatch` resolved; `15` secondary/muted text contrast nodes remain on homepage sections for future contrast polish |
