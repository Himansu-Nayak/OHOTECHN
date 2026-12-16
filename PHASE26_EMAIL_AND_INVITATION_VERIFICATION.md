# Phase 26.3 — Invitation & Local SMTP Verification Report

**Local SMTP Capture Sink:** Node.js RFC-5321 SMTP server (`127.0.0.1:11025`) with HTTP inbox API (`http://127.0.0.1:18025`).  
**Backend Configuration:** `SPRING_MAIL_HOST=127.0.0.1`, `SPRING_MAIL_PORT=11025` (isolated test environment only).

## Verified Email & Invitation Behaviors
1. **Invitation Email Delivered Over Real SMTP:** `Welcome to OHO TECH — Activate Your Employee Workspace` arrived in the local SMTP inbox (`to: <phase26.marketer.1797424477601@ohotechn.com>`, `hasActivateLink: true`).
2. **Offer Letter Notification Delivered Over Real SMTP:** `OHO TECH Offer Letter Issued — OHO-OFR-D2799A9E` arrived in the local SMTP inbox (`hasOfferCode: true`).
3. **Single-Use & Expiry Enforcement:** Verified in `WorkforceIntegrationTests` (second use of an accepted invitation token returns HTTP `400`).

## External Provider Status
- **Local SMTP dispatch verified.**
- **External production/staging provider delivery (Resend / production SMTP) not verified** in this isolated run — requires owner-configured staging/production SMTP credentials.
