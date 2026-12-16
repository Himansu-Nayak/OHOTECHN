# Workforce RBAC & Security Report

## Authorization Matrix
| Endpoint Prefix | Allowed Authorities | Enforced By |
|---|---|---|
| `/api/workforce/invitations/accept` | Public (SHA-256 hashed 72h token) | `SecurityConfig.java` + `WorkforceService.acceptInvitation` |
| `/api/employee/**` | `ROLE_EMPLOYEE`, `ROLE_MANAGER`, `ROLE_ADMIN` | `SecurityConfig.java` + `@PreAuthorize` |
| `/api/admin/workforce/**` | `ROLE_ADMIN`, `ROLE_MANAGER` | `SecurityConfig.java` + `@PreAuthorize` |

## Security Controls Verified in `WorkforceIntegrationTests`
- **No Unauthenticated Access / Privilege Escalation:** Employee calling `GET /api/admin/workforce/employees` receives HTTP 403 (`GlobalExceptionHandler` maps `AccessDeniedException` and `AuthorizationDeniedException` to HTTP 403).
- **No Self-Approval:** Employee calling `PATCH /api/employee/tasks/{id}/status` with `APPROVED` receives HTTP 403.
- **Note Scope Isolation:** Employee attempting to create `ADMIN_INTERNAL` note receives HTTP 403; `GET /api/admin/workforce/notes` excludes other employees' `PRIVATE_EMPLOYEE` notes.
- **Offer Letter Isolation:** Employee requesting PDF of an unissued (`DRAFT`) offer receives HTTP 403.
- **Token Hygiene:** Invitation tokens are stored as SHA-256 hashes (`invitationTokenHash`), expire in 72 hours, and are cleared upon acceptance.
- **CSV Injection Guard:** `WorkforceService.exportAttendanceCsv` neutralizes formula prefixes (`=`, `+`, `-`, `@`) and omits all credentials/tokens.
