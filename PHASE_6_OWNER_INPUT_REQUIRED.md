# Phase 6 — Owner Input Required

No staging credentials, project IDs, or sender domains were guessed or invented. The following owner inputs are required to unblock external staging verification:

| # | Required Configuration | Why Needed | Where Owner Obtains It | Where Configured | Visibility | Blocked Test |
|---|---|---|---|---|---|---|
| 1 | Staging Host / Subdomain (`staging.ohotechn.com`) & Approval | Host isolated staging app without touching `https://ohotechn.com` | Hostinger VPS / DNS + GitHub Actions | Nginx + `.github/workflows/` | Infra | All staging E2E tests |
| 2 | Dedicated Staging PostgreSQL DB (`OHOTECH_STAGING`) | Isolate staging orders/users from production DB | VPS PostgreSQL | Backend staging `.env` | **Secret** | Staging backend + auth |
| 3 | `NEXT_PUBLIC_FIREBASE_*` (Staging Project) + Test Phone/Google Account | Test Google OAuth & Phone OTP without real SMS/prod users | Firebase Console (Staging Project) | Staging `.env.local` | Public (Client) | `PHASE_6_FIREBASE_AUTH_TEST_REPORT` |
| 4 | `FIREBASE_CREDENTIALS_PATH` (Staging Service Account) | Verify Firebase ID tokens on staging Spring Boot backend | Firebase Console → Service Accounts | Staging backend host | **Secret** | Backend `/api/auth/firebase` |
| 5 | Staging `RESEND_API_KEY` + Verified `RESEND_FROM_EMAIL` Domain + Test `QUOTE_RECIPIENT_EMAIL` | Test real Resend delivery without emailing customers | Resend Dashboard + Domain DNS | Staging `.env.local` | **Secret** / Config | `PHASE_6_EMAIL_DELIVERY_TEST_REPORT` |
| 6 | Cashfree `SANDBOX` Keys (`CASHFREE_ENVIRONMENT=SANDBOX`) | Ensure zero live payments during staging checkout tests | Cashfree Merchant Dashboard (Sandbox) | Staging backend `.env` | **Secret** | Staging checkout sandbox |
