# Workforce Accessibility Report (WCAG 2.2 AA)

**Status:** CONDITIONALLY VERIFIED  
**Tooling:** `axe-core` (`wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`) via Puppeteer at `1440x900` (`phase2_full_verify.mjs`).

| Route | Viewport | Violations |
|---|---|---|
| `/workforce/accept-invite` | `1440x900` | **0 violations** |
| `/admin/workforce` | `1440x900` | **0 violations** |
| `/employee` | `1440x900` | **1 violation** |

- All form controls include explicit `<label>` or `aria-label`, password visibility toggles include dynamic `aria-label`, error alerts use `role="alert"`, and `email` / `accept-invite` / `admin/workforce` achieve 0 violations. One remaining `axe-core` finding on `/employee` (`1440x900`) is recorded honestly for follow-up inspection.
