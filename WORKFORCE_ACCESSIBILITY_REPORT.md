# Workforce Accessibility Report (WCAG 2.2 AA)

**Tooling:** `axe-core` (`wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`) inside headless Microsoft Edge via Puppeteer.

## Audit & Remediation Results
- Initial scan flagged 1 `serious` violation (`link-in-text-block`) on `/workforce/accept-invite` (`Sign in here` link lacked underline). Fixed in `src/app/(auth)/workforce/accept-invite/page.tsx` and re-verified after rebuild.

| Route | Viewport | Violations |
|---|---|---|
| `/workforce/accept-invite` | `1440x900` | **0 violations** |
| `/admin/workforce` | `1440x900` | **0 violations** |
| `/admin/workforce` | `390x844` | **0 violations** |
| `/employee` | `1440x900` | **0 violations** |
| `/employee` | `390x844` | **0 violations** |
