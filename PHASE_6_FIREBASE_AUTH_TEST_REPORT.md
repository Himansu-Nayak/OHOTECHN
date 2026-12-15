# Phase 6 — Firebase Auth Test Report

**SDK:** `firebase@13.5.1`  
**Status:** **LOCALLY VERIFIED (STRUCTURAL) / EXTERNALLY BLOCKED (NO STAGING CREDENTIALS)**  

| Test Case | Scope | Status | Evidence / Blocker |
|---|---|---|---|
| Firebase conditional init (`src/lib/firebase.ts`) | Local | **PASS** | `tsc --noEmit` (0 errors), `npm run build` (`122/122` routes) |
| `/login` route render & bundle | Local | **PASS** | HTTP `200`, `0` console/page errors in Puppeteer |
| Email OTP state machine (`email-otp-ux.test.mjs`) | Local | **PASS** | `7/7` unit tests passed |
| Google Sign-In (`signInWithPopup`) | External Staging | **BLOCKED** | Requires staging Firebase project & approved test Google account |
| Phone Auth & OTP (`RecaptchaVerifier` + `signInWithPhoneNumber`) | External Staging | **BLOCKED** | Requires staging Firebase project & configured test phone number |
| Backend token exchange, session persistence & `signOut` | External Staging | **BLOCKED** | Requires live staging backend + staging `FIREBASE_CREDENTIALS_PATH` |
