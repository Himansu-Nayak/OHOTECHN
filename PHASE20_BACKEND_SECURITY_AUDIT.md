# PHASE 20 — BACKEND & SECURITY AUDIT

**Service:** `ohotech-backend.service` (`Spring Boot`, PID `544053`)

| Control / Area | Observed Evidence | Status |
| :--- | :--- | :--- |
| **Startup & Runtime Logs** | `StartupConfigValidator` completed; zero unhandled crash-loop exceptions in `journalctl` (`--since "2 hours ago"`). | **VERIFIED** |
| **JWT & Auth Security** | `JWT_SECRET=[SET]`; `JwtTokenProvider` rejected forged `Bearer fake.jwt.token` with `401`; `GET https://api.ohotechn.com/api/auth/me` unauthenticated → `401`. | **VERIFIED** |
| **TRACKORA Server-Side Auth** | `GET https://ohotechn.com/api/trackora/details` unauthenticated → `401`; forged token → `401`. | **VERIFIED** |
| **Cashfree Webhook Security** | `CashfreeWebhookController` validates `x-webhook-signature` & `x-webhook-timestamp` on raw body; unsigned `POST` → `400`. | **VERIFIED** |
| **CORS & Security Headers** | `SecurityConfig.java` enforces stateless JWT + `HSTS`, `X-Content-Type-Options`, `X-Frame-Options`; `https://ohotechn.com/` serves full CSP, HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`. | **VERIFIED** |
| **Dependency Vulnerabilities** | `npm audit --omit=dev`: `0` vulnerabilities. | **VERIFIED** |
| **Firebase Admin SDK** | `WARN FirebaseConfig: No explicit or default Google credentials found for Firebase. Firebase Admin SDK will remain uninitialized until credentials are provided.` | **BLOCKED BY EXTERNAL CONFIGURATION** |
| **Gemini AI Platform** | `StartupConfigValidator`: `Google Gemini AI Platform: Unconfigured`. | **BLOCKED BY EXTERNAL CONFIGURATION** |
| **Server Banner Disclosure** | Nginx returns `server: nginx/1.28.3 (Ubuntu)` (minor hardening item). | **CONDITIONALLY VERIFIED** |
