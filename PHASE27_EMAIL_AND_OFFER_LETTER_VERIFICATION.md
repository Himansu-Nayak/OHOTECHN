# Phase 27.6 — Email & Offer Letter Verification Report

## Local SMTP Capture Verification
- **Sink:** Node.js RFC-5321 SMTP server (`127.0.0.1:11025`).
- **Messages Captured:**
  1. Employee invitation email (`Welcome to OHO TECH — Activate Your Employee Workspace`) containing `/workforce/accept-invite?token=...`.
  2. Offer letter issuance email (`OHO TECH Offer Letter Issued — OHO-OFR-D2799A9E`).
- **External Staging/Production SMTP:** Not verified in this isolated local run (`SPRING_MAIL_HOST` in production/staging requires owner-supplied credentials).

## Offer Letter Document & PDF Verification
- **Library:** `com.github.librepdf:openpdf:2.0.3` (`OfferLetterService.java`).
- **Validated Controls:** Mandatory field validation (`400` on missing fields), unissued offer PDF denial (`403`), binary `%PDF-` header output on `/api/employee/offers/{id}/pdf`, and employee `ISSUED` -> `ACCEPTED` response persistence.
