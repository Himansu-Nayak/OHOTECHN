# PHASE 20 — RISK REGISTER

| ID | Risk / Finding | Severity | Current Status | Mitigation / Owner Action |
| :--- | :--- | :--- | :--- | :--- |
| **R-01** | Firebase Admin SDK uninitialized on backend (`FirebaseConfig` warning: no Google credentials found) | **Medium** | **BLOCKED BY EXTERNAL CONFIGURATION** | Provide Firebase service-account JSON to backend environment if server-side Firebase ID token verification is required in production. |
| **R-02** | Cold headless LCP measured at `8420ms` on `https://ohotechn.com/` | **Low–Medium** | **CONDITIONALLY VERIFIED** | Profile hero image/font preload & GSAP/motion initialization in a future performance pass if desired. |
| **R-03** | Nginx `server: nginx/1.28.3 (Ubuntu)` header banner disclosed + unrelated `staging.mect.org.in` server_name conflict warning | **Low** | **CONDITIONALLY VERIFIED** | Set `server_tokens off;` in Nginx and clean up duplicate `staging.mect.org.in` vhost when approved. |
| **R-04** | Live Cashfree production transaction, live Resend/OTP delivery, and isolated DB backup restore drill not executed | **Low** (Policy-Gated) | **NOT TESTED** | Execute controlled ₹1 / sandbox verification & isolated restore drill under owner supervision. |
| **R-05** | `Razorpay Gateway: Running in DEV/SIMULATION mode` & `Gemini AI: Unconfigured` in `StartupConfigValidator` | **Info** | **BLOCKED BY EXTERNAL CONFIGURATION** | Expected if Cashfree is the sole active gateway and Gemini AI is optional. |
