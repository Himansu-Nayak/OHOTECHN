# Offer Letter Template & Pipeline Report

## Lifecycle & Validation (`OfferLetterService.java`)
- **Statuses:** `DRAFT`, `AWAITING_APPROVAL`, `APPROVED`, `ISSUED`, `ACCEPTED`, `DECLINED`, `EXPIRED`, `WITHDRAWN`.
- **Strict Required-Field Validation:** Creating, submitting, approving, or issuing an offer fails with HTTP 400 (`BadRequestException`) if any mandatory field is missing: candidate name/email, role title, team name, employment type, joining date, compensation summary, work location, signatory name, or signatory title. No compensation, dates, or signatories are ever invented.
- **Access Control:** Employees can only list and download PDFs for offers belonging to them whose status is `ISSUED` or later (`ACCEPTED`, `DECLINED`, `EXPIRED`, `WITHDRAWN`). Unissued offers (`DRAFT`, `AWAITING_APPROVAL`, `APPROVED`) return HTTP 403 (`AccessDeniedException`).

## PDF Generation
- **Library:** `com.github.librepdf:openpdf:2.0.3` (already present in `backend/pom.xml`).
- **Header & Legal Identity:** Displays `COGNISOFTO TECHNOLOGIES PRIVATE LIMITED`, `OHO TECH · https://ohotechn.com · cognisoftoho@gmail.com · +91 7077705885`, offer reference code, structured terms table, and authorized signatory block.
- **Verification:** `WorkforceIntegrationTests` verified `%PDF-` binary header output on `/api/employee/offers/{id}/pdf` and 403 rejection prior to issuance.
