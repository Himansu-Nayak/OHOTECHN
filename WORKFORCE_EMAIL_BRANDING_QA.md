# Workforce Email & Branding QA Report

**Status:** VERIFIED  
**Email Template:** `InvitationUrlService.buildInvitationEmailHtml` (`backend/src/main/java/com/ohotech/backend/service/InvitationUrlService.java`)  
**Screenshots:** `email-desktop.png` (`800x900`) and `email-mobile.png` (`390x844`) in scratch `phase2_screenshots/`

## Verified Checks
- Official OHO TECH logo (`/OHO_TECH_LOGO.png`) rendered via `<img alt="OHO TECH Logo" ... />`.
- Table-based layout with inline CSS (`#111111` Obsidian header, `#FF9B36` Amber accent & CTA, `#F5F2EC` warm neutral background).
- Employee metadata table renders Employee Name, Work Email, Employee Code, Designation, and Assigned Team when present.
- CTA `Activate Employee Account` uses `InvitationUrlService.buildActivationUrl` (`https://ohotechn.com/workforce/accept-invite?token=[REDACTED]`, `noCommaInUrl: true`).
- Includes 72-Hour Expiry Notice, Security Notice, and `COGNISOFTO TECHNOLOGIES PRIVATE LIMITED` footer.
