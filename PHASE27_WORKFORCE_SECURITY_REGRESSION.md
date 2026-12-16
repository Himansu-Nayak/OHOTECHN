# Phase 27.4 — Workforce Security & RBAC Regression Report

**Test Suite:** `WorkforceIntegrationTests.java` (4 integration tests inside the 286-test Maven suite).

## Verified Security & Privacy Boundaries
1. **Authentication & Session Lifecycle:** Valid admin/employee login, invalid/reused/expired invitation rejection (`400`), explicit logout refresh-token revocation, duplicate logout idempotency, and session expiration (`EXPIRED` / `SESSION_EXPIRED` without fabricated `logoutAt`).
2. **Suspended Account Enforcement (`JwtAuthenticationFilter.java`):** Suspending an employee (`status: SUSPENDED`) disables the account and rejects their existing JWT with HTTP `401`.
3. **Cross-Employee Isolation:** Employee B receives HTTP `403` when attempting to read Employee A's task submissions, update Employee A's task status, download Employee A's offer letter PDF, or respond to Employee A's offer.
4. **Anti-Self-Approval & Admin API Protection:** Employee attempting `APPROVED` task status or `/api/admin/workforce/**` receives HTTP `403`.
5. **Three-Scope Note Privacy:** `PRIVATE_EMPLOYEE` notes are hidden from admin queries; `ADMIN_INTERNAL` note creation by employees returns `403`.
6. **Location Validation:** Out-of-bounds coordinates (`latitude: 120.0`) return HTTP `400`.
