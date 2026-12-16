# PHASE 21.1 — FIREBASE ADMIN SDK CONFIGURATION AUDIT

- **Root Cause:** `FirebaseConfig.java` checks `app.firebase.credentials-json`, `app.firebase.credentials-path`, and `GoogleCredentials.getApplicationDefault()`. None are configured in `ohotech-backend.service`, logging: `No explicit or default Google credentials found for Firebase. Firebase Admin SDK will remain uninitialized until credentials are provided.`
- **Fallback Behavior (`VERIFIED`):** `FirebaseService.java` falls back to `verifyTokenViaGoogleIdentityToolkit` (`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=...`) when `FirebaseApp.getApps().isEmpty()`, requiring `app.firebase.api-key` (`FIREBASE_API_KEY`). If neither Admin credentials nor `FIREBASE_API_KEY` are set, `/api/auth/firebase-login` fails closed with `400 BadRequestException`.
- **Technical & Business Impact:** Email/password and OTP login work independently; Firebase Google/Phone social login (`POST /api/auth/firebase-login`) requires either a Firebase service-account JSON (`app.firebase.credentials-path` / `app.firebase.credentials-json`) or `FIREBASE_API_KEY`.
- **Minimum Required Configuration (Owner Checklist):**
  1. Generate a Firebase service-account JSON for project `oho-tech` (matching `app.firebase.project-id:oho-tech`).
  2. Store securely on VPS (e.g., `/etc/ohotech/firebase-service-account.json`, `chmod 600`, owned by `ohotech`) and set `APP_FIREBASE_CREDENTIALS_PATH` in systemd env.
  3. Restart `ohotech-backend.service` after owner approval and verify startup log: `Firebase Admin SDK successfully initialized for project: oho-tech`.
- **Risk Level:** Medium | **Owner Approval Required:** Yes (production env/service change).
