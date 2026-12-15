# Phase 6 — Firebase Staging Configuration

**SDK:** `firebase@13.5.1` (`firebase/app`, `firebase/auth`)  
**Template:** `.env.staging.example` (secret-free)  

---

## 1. Required Staging Variables (`NEXT_PUBLIC_FIREBASE_*` & Admin)

| Variable | Visibility | Purpose |
|---|---|---|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Public (Client) | Firebase Web API key for staging project |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Public (Client) | Staging auth domain (`<staging-project>.firebaseapp.com`) |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Public (Client) | Dedicated staging Firebase project ID |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Public (Client) | Staging storage bucket |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Public (Client) | Staging sender ID |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Public (Client) | Staging Web App ID |
| `FIREBASE_CREDENTIALS_PATH` | **Secret (Backend)** | Service account JSON for Spring Boot `FirebaseConfig` token verification |

---

## 2. Owner Firebase Staging Checklist

- [ ] Create a dedicated Firebase staging project (never reuse production customer auth state).
- [ ] Enable **Google** and **Phone** sign-in providers in Firebase Console → Authentication → Sign-in method.
- [ ] Add `staging.ohotechn.com` (and `localhost` if needed) under Authentication → Settings → Authorized domains.
- [ ] Configure **Firebase Test Phone Numbers** (e.g., `+91 9999999999` with fixed 6-digit test OTP) so Phone Auth can be tested without sending real SMS.
- [ ] Configure Google OAuth consent screen test users for approved QA accounts.
