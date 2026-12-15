# Cashfree HTTP 401 Root Cause Report

**Project:** OHO TECH (`COGNISOFTO TECHNOLOGIES PRIVATE LIMITED`)  
**Affected Endpoint:** `POST https://api.cashfree.com/pg/orders`  
**Affected Checkout:** Car Rental & Fleet Management (₹52,000)  
**Audit Date:** 2026-12-15  

---

## 1. Forensic Evidence Observed

1. **Production Backend Logs (`ohotech-backend.service` on `srv2000528`):**
   ```text
   ERROR c.o.b.service.payment.CashfreeGateway : Failed to create Cashfree order on gateway: 401 Unauthorized on POST request for "https://api.cashfree.com/pg/orders": [no body]
   ```
2. **Direct Cashfree API Diagnostic from VPS (`GET https://api.cashfree.com/pg/orders/ping_health_check`):**
   - `CASHFREE_ENVIRONMENT=PRODUCTION`, `CASHFREE_API_VERSION=2025-01-01`, `ID_LEN=34`, `SEC_LEN=54`
   - Response: **`HTTP/2 401`**
   - Body:
     ```json
     { "message": "authentication Failed", "code": "request_failed", "type": "authentication_error" }
     ```

---

## 2. Exact Root Cause

1. **Primary Root Cause — Credential / AppID Mismatch:**
   - The `CASHFREE_CLIENT_ID` supplied (`18jtYgRN3jnCXRhmcnwybHNDfZhaQTZfCp`, 34 mixed-case characters) does **not** match Cashfree Payment Gateway's 32-character lowercase hexadecimal `AppID` format (as seen in the project's earlier Cashfree PG key screenshot `cashfree api.png`, e.g. `134622058f170bb82c5576251370226431`), whereas the `CASHFREE_CLIENT_SECRET` (`cfsk_ma_prod_...`, 54 characters) is a Cashfree PG Production secret key. Either the `AppID` came from a different Cashfree product/app (e.g., Payouts/SecureID) or from a different key rotation, causing Cashfree's gateway to reject the pair with `authentication Failed`.
2. **Secondary Code-Level Gaps Identified in `CashfreeGateway.java` & `PaymentService.java`:**
   - `CashfreeGateway` lacked `Accept: application/json` header and `CASHFREE_ENV` env-var alias support.
   - `CashfreeGateway` had a silent simulation fallback when `!isConfigured()`, instead of failing closed.
   - `CashfreeGateway` did not validate `cfsk_ma_prod_` vs `cfsk_ma_test_` against `PRODUCTION` vs `SANDBOX`, and did not parse Cashfree `HttpStatusCodeException` JSON error bodies.
   - `PaymentService.createCashfreePaymentSession` did not guard against duplicate calls on an already `SUCCESSFUL` payment.
