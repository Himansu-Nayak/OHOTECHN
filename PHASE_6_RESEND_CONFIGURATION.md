# Phase 6 — Resend Staging Configuration

**Route:** `src/app/api/quote/route.ts` (`resend@^6.20.0`)  
**Target Business Email:** `cognisoftoho@gmail.com`  

---

## 1. Required Staging Variables

| Variable | Visibility | Requirement |
|---|---|---|
| `RESEND_API_KEY` | **Secret (Server)** | Staging Resend API key (separate from production) |
| `RESEND_FROM_EMAIL` | Config (Server) | Verified sender address on an owner-verified Resend domain (do not rely on `onboarding@resend.dev` in production/staging) |
| `QUOTE_RECIPIENT_EMAIL` | Config (Server) | Owner test mailbox during staging (defaults to `cognisoftoho@gmail.com` in production) |

---

## 2. Staging Verification Procedure (Once Owner Supplies Credentials)

1. Verify `RESEND_FROM_EMAIL` domain DNS (`SPF` / `DKIM`) is verified in Resend Dashboard.
2. Submit one controlled `POST /api/quote` payload in staging targeting `QUOTE_RECIPIENT_EMAIL`.
3. Confirm HTTP `200` (`success: true`), inspect Resend Dashboard delivery log, and verify HTML rendering (`escapeHtml` output, `replyTo`, subject).
4. Confirm invalid input returns HTTP `400` and Resend API failures return HTTP `502` without exposing `RESEND_API_KEY`.
