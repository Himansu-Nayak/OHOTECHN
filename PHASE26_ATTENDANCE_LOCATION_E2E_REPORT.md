# Phase 26.4 — Attendance & Location E2E Verification Report

## Defect Discovered & Repaired in Phase 26
- **`next.config.ts` `Permissions-Policy` Header:** Previously set `geolocation=()`, which blocked browser `navigator.geolocation.getCurrentPosition()` on `/employee`. Updated to `geolocation=(self)` so same-origin permission-based location capture works in Chromium/Edge.

## Verified End-to-End & Automated Coverage
- **Live Browser Geolocation (`phase26_e2e.mjs`):** Synthetic coordinates (`20.2961, 85.8245`, `accuracy: 15`) captured via `navigator.geolocation`, persisted to `attendance_sessions` in PostgreSQL 17.8, and displayed without fabricated street addresses.
- **Explicit Logout & Idempotency (`phase26_e2e.mjs` + `WorkforceIntegrationTests`):** Explicit logout records server-authoritative UTC `logoutAt`, revokes refresh tokens, and repeated logout requests remain idempotent without overwriting `logoutAt`.
- **Session Expiration & Non-Blocking Denial (`WorkforceIntegrationTests`):** `expireStaleSessions` marks stale sessions `EXPIRED` (`SESSION_EXPIRED`) with `logoutAt == null`; `DENIED` / `UNAVAILABLE` location states never block login or logout; invalid coordinates (`latitude: 120.0`) return HTTP `400`.
