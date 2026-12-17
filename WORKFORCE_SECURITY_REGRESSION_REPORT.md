# Workforce Security Regression Report

**Status:** VERIFIED  
**Backend Suite (`cd backend; .\mvnw.cmd test`):** `Tests run: 291, Failures: 0, Errors: 0, Skipped: 0` (`BUILD SUCCESS`)

- **Invitation URL & Token Security (`InvitationUrlServiceTests` 5/5 + `WorkforceIntegrationTests` 4/4):**
  - `APP_BASE_URL` validated on startup; comma-separated CORS origins rejected (`IllegalStateException`).
  - Tokens remain SHA-256 hashed, 72-hour expiring, single-use, and never logged.
- **RBAC & Isolation:** Cross-employee access (`403`), anti-self-approval (`403`), suspended JWT rejection (`401`), 3-scope note privacy, and Offer Letter authorization all verified passing.
