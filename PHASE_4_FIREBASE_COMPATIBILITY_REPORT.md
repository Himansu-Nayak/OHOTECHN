# Phase 4 — Firebase 13 Compatibility Report

**Upgrade:** `firebase` `^12.19.0` → `^13.5.1`  
**Audit Date:** 2026-12-15  

---

## 1. Codebase Integration Inventory

| File | Imports / APIs Used | Purpose |
|---|---|---|
| `src/lib/firebase.ts` | `getApp`, `getApps`, `initializeApp`, `FirebaseApp` (`firebase/app`); `getAuth`, `GoogleAuthProvider`, `Auth` (`firebase/auth`) | Conditional initialization (`isFirebaseConfigured`), `auth.useDeviceLanguage()`, `googleProvider.setCustomParameters({ prompt: 'select_account' })` |
| `src/app/(auth)/login/page.tsx` | `signInWithPopup`, `signInWithPhoneNumber`, `RecaptchaVerifier`, `ConfirmationResult` (`firebase/auth`) | Google OAuth popup sign-in, Phone SMS OTP with `RecaptchaVerifier`, `getIdToken()` exchange with backend |
| `src/context/AuthContext.tsx` | `signOut` (`firebase/auth`) | Signs out `auth?.currentUser`, clears backend JWT tokens (`clearTokens()`), resets user state |

- **Firestore / Realtime Database / Compat SDKs:** `0` usages across `src/`.
- **Session & Persistence:** Managed via backend JWT (`setTokens`, `firebaseLoginApi(idToken)`).

---

## 2. Local Structural Validation vs External Provider Verification

- **Verified Locally (`PASS`):**
  - TypeScript type-checking (`npx tsc --noEmit`, 0 errors) against `firebase@13.5.1` declarations.
  - Webpack production bundling (`npm run build`, 122/122 routes).
  - `/login` HTTP `200` render in headless Chrome (`0` console/page errors).
  - `tests/auth/email-otp-ux.test.mjs` (`7/7` passed).
- **Outstanding External Staging Verification (`PENDING`):**
  - Because `.env.local` in this local workspace does not populate live `NEXT_PUBLIC_FIREBASE_API_KEY` / `NEXT_PUBLIC_FIREBASE_APP_ID`, live end-to-end Google OAuth popup (`signInWithPopup`) and Phone SMS OTP (`RecaptchaVerifier` + `signInWithPhoneNumber`) against Firebase Auth servers must be smoke-tested in staging/production with live credentials.
