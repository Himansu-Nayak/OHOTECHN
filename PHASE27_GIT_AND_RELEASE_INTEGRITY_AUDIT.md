# Phase 27.1 — Forensic Git and Release Integrity Audit

**Active Branch:** `feat/office-workforce-digital-marketing`  
**HEAD Commit:** `8efd76bc8df6479df55efa1c2e8cba43a5f49e20` (`feat(release): Phase 22-24 white header, hero LCP, Trackora original logo, and WCAG 2.2 AA`)  
**Remote / Merge Policy:** No commits pushed, no merge to `main`, no production deployment.

## Verified Git State
- **Modified Tracked Files (11):**
  - `backend/pom.xml`, `backend/src/main/java/com/ohotech/backend/entity/Role.java`, `backend/src/main/java/com/ohotech/backend/exception/GlobalExceptionHandler.java`, `backend/src/main/java/com/ohotech/backend/security/JwtAuthenticationFilter.java`, `backend/src/main/java/com/ohotech/backend/security/SecurityConfig.java`, `backend/src/main/java/com/ohotech/backend/service/AuthService.java`, `backend/src/main/java/com/ohotech/backend/service/EmailService.java`, `backend/src/main/resources/application.properties`, `backend/src/test/resources/application-test.properties`, `next.config.ts`, `src/components/layout/Header.tsx`.
- **Untracked Workforce & Report Files:** All 9 workforce entities, 9 repositories, 2 services (`WorkforceService`, `OfferLetterService`), 3 controllers (`AdminWorkforceController`, `EmployeeWorkforceController`, `WorkforceInvitationController`), `WorkforceDtos.java`, `V25__workforce_module.sql`, `WorkforceIntegrationTests.java`, `src/api/workforce.ts`, `/admin/workforce`, `/employee`, `/workforce/accept-invite`, plus Phase 24/25/26 markdown reports.
- **`next.config.ts` Geolocation Policy Audit:** Verified `Permissions-Policy` is `camera=(), microphone=(), geolocation=(self)`, strictly scoped to same-origin (`self`) with no wildcard or cross-origin geolocation grants.
- **Secret / Credential Hygiene:** Zero test passwords, JWT secrets, or SMTP credentials committed; all temporary E2E scripts and screenshots are stored outside the repository in the conversation scratch directory.
