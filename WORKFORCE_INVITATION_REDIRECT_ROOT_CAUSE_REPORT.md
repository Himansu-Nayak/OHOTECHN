# Workforce Invitation Redirect Error — Root Cause Report

**Status:** VERIFIED (Local Fix & Regression Tests)  
**Branch:** `feat/office-workforce-digital-marketing` (based on `ad0d4d651e83b94e53881db247e78bcb2ae4de21`)

## 1. Confirmed Root Cause
`application.properties` previously overloaded a single property (`app.frontend.url=${FRONTEND_URL:${APP_FRONTEND_URL:https://ohotechn.com}}`) for two incompatible responsibilities:
1. **`SecurityConfig.java` (lines 35–65):** Split `app.frontend.url` on `,` (`frontendUrl.split(",")`) to register comma-separated CORS allowed origins (`https://ohotechn.com,https://www.ohotechn.com`).
2. **`WorkforceService.java` (lines 44 & 156) and `EmailTemplateService.java` (lines 17 & 27):** Directly concatenated `frontendUrl + "/workforce/accept-invite?token=" + rawInviteToken`.

When `FRONTEND_URL` was set to `https://ohotechn.com,https://www.ohotechn.com` for CORS, `WorkforceService.createEmployee` embedded the entire comma-separated origin list into the email CTA link:
- **Before (Malformed):** `https://ohotechn.com,https://www.ohotechn.com/workforce/accept-invite?token=[REDACTED]`
- **After (Canonical):** `https://ohotechn.com/workforce/accept-invite?token=[REDACTED]`

## 2. Permanent Fix Implemented
- **`backend/src/main/resources/application.properties`:** Separated `app.base-url=${APP_BASE_URL:}` (single canonical frontend origin) from `app.cors.allowed-origins=${CORS_ALLOWED_ORIGINS:${FRONTEND_URL:${APP_FRONTEND_URL:https://ohotechn.com,https://www.ohotechn.com}}}` (comma-separated CORS list).
- **`backend/src/test/resources/application-test.properties`:** Configured `app.base-url=http://localhost:3000` and `app.cors.allowed-origins=http://localhost:3000,http://127.0.0.1:3000`.
- **`backend/src/main/java/com/ohotech/backend/service/InvitationUrlService.java`:** Centralized URL generator with `@PostConstruct` startup validation, rejection of empty/comma-separated/malformed URLs, trailing-slash normalization, `UriComponentsBuilder` path/query construction, and HTML/plain-text email rendering.
- **`backend/src/main/java/com/ohotech/backend/security/SecurityConfig.java`:** Reads `app.cors.allowed-origins` as a comma-separated list independently of `app.base-url`.
- **`backend/src/main/java/com/ohotech/backend/service/WorkforceService.java` & `EmailTemplateService.java`:** Replaced raw `frontendUrl` concatenation with `InvitationUrlService`.
