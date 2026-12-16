# Phase 27.8 — Release Commit & Change Manifest

**Active Branch:** `feat/office-workforce-digital-marketing`  
**HEAD Commit:** `8efd76bc8df6479df55efa1c2e8cba43a5f49e20`  
**Commit/Merge/Push Status:** Uncommitted on local feature branch; **no commit, merge to `main`, or push executed** pending explicit owner authorization.

## Change Manifest
- **Backend Modified:** `backend/pom.xml` (Flyway dependencies), `Role.java`, `SecurityConfig.java`, `JwtAuthenticationFilter.java`, `GlobalExceptionHandler.java`, `AuthService.java`, `EmailService.java`, `application.properties`, `application-test.properties`.
- **Backend Added:** 9 workforce entities, 9 repositories, `WorkforceDtos.java`, `WorkforceService.java`, `OfferLetterService.java`, `AdminWorkforceController.java`, `EmployeeWorkforceController.java`, `WorkforceInvitationController.java`, `V25__workforce_module.sql`, `WorkforceIntegrationTests.java`.
- **Frontend Modified:** `next.config.ts` (`Permissions-Policy: geolocation=(self)`), `src/components/layout/Header.tsx`.
- **Frontend Added:** `src/api/workforce.ts`, `src/app/(marketing)/admin/workforce/page.tsx`, `src/app/(marketing)/employee/page.tsx`, `src/app/(auth)/workforce/accept-invite/page.tsx`.
- **Verification Reports:** Phase 25, Phase 26, and Phase 27 audit & acceptance markdown files.
