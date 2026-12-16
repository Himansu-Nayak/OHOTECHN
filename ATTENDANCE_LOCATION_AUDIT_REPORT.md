# Attendance & Location Snapshot Audit Report

## Attendance Guarantees
- **Server-Authoritative Timestamps:** `loginAt` and `logoutAt` are generated exclusively on the server using `Instant.now()` (UTC) and formatted in `Asia/Kolkata` (IST) in the UI.
- **Automatic Login Hook (`AuthService.java`):** Both `AuthService.login` and `AuthService.loginWithOtp` call `workforceService.recordLoginSession` for users with an `ACTIVE` `EmployeeProfile`. Any lingering `ACTIVE` session is marked `INTERRUPTED` before opening the new session.
- **Explicit Logout & Revocation:** `POST /api/employee/attendance/logout` closes the session with `EXPLICIT_LOGOUT`. Admin revocation (`POST /api/admin/workforce/employees/{id}/revoke-sessions`) marks active sessions `REVOKED` with `ADMIN_REVOKED` and deletes refresh tokens.
- **Auditable Corrections:** Employees submit `AttendanceCorrectionRequest` records (`POST /api/employee/attendance/corrections`). Original timestamps are never silently overwritten; only an explicit admin approval (`POST /api/admin/workforce/attendance/corrections/{id}/review`) updates `logoutAt` with `CORRECTION_APPROVED` and logs both prior and updated timestamps via `AuditService`.

## Permission-Based Location Snapshots
- **Non-Blocking Policy:** Denying browser geolocation (`DENIED`) or unavailable hardware (`UNAVAILABLE`) never blocks employee login or logout.
- **Coordinate Validation:** When `status == GRANTED`, `WorkforceService.validateLocationRequest` enforces non-null latitude `[-90, 90]` and longitude `[-180, 180]`. No addresses or coordinates are fabricated.
- **Verification:** Verified in `WorkforceIntegrationTests` (login `GRANTED` at `20.2961, 85.8245` and logout `DENIED` without blocking session closure).
