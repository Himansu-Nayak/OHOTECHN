# Phase 5 — Firebase External Authentication Verification

**Project:** OHO TECH (`COGNISOFTO TECHNOLOGIES PRIVATE LIMITED`)  
**Installed SDK:** `firebase@13.5.1` (`firebase/app`, `firebase/auth` only)  

---

## 1. Configuration & Integration Inspection

- **Environment Key Presence (Values Redacted):**
  - `.env` & `.env.local`: `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, and `NEXT_PUBLIC_FIREBASE_APP_ID` are `SET`.
- **Codebase Integration (`PASS` — Structural & Type Verification):**
  - `src/lib/firebase.ts`: Conditional `initializeApp` / `getApp`, `getAuth`, `GoogleAuthProvider` (`prompt: 'select_account'`).
  - `src/app/(auth)/login/page.tsx`: `signInWithPopup`, `signInWithPhoneNumber`, `RecaptchaVerifier`, `ConfirmationResult`, `getIdToken()`, error mapping (`auth/invalid-app-credential`, etc.).
  - `src/context/AuthContext.tsx`: `signOut(auth)` + backend JWT session persistence (`setTokens`, `clearTokens`, `firebaseLoginApi`).

---

## 2. Live External Staging Verification

- **Status:** **`BLOCKED — OWNER INPUT REQUIRED`**
- **Reason:** No independent staging environment or staging Firebase test project/credentials exist (`.github/workflows/deploy.yml` defines `production` only), and Phase 5 prohibits testing against production customer accounts or sending real OTPs.
- **Required Owner Action in Staging/Pre-Prod:**
  1. Verify Google Sign-In (`signInWithPopup`) with an approved test account.
  2. Verify Phone Auth (`RecaptchaVerifier` + `signInWithPhoneNumber`) using a Firebase test phone number.
  3. Verify backend `/api/auth/firebase` token exchange, session persistence, and `signOut`.
