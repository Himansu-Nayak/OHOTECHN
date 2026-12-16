# PHASE 21.4 — CASHFREE SANDBOX & PAYMENT VERIFICATION

- **Production Config Presence (`VERIFIED`):** `CASHFREE_CLIENT_ID=[SET]`, `CASHFREE_CLIENT_SECRET=[SET]`, `CASHFREE_ENVIRONMENT=PRODUCTION`, `CASHFREE_API_VERSION=2025-01-01`.
- **Automated Gateway Verification (`VERIFIED`):** `CashfreeGatewayUnitTests` (`17/17` passed inside `282/282` Maven test run) validates:
  - Order creation payload, INR currency, unique order IDs, HTTP `401`/`400`/`500` handling.
  - Production/sandbox credential-environment mismatch rejection.
  - Raw-body HMAC-SHA256 Base64 webhook signature verification & idempotent duplicate webhook handling.
- **Live Webhook Rejection (`VERIFIED`):** Unsigned `POST https://api.ohotechn.com/api/webhooks/cashfree` returned `400 Bad Request`.
- **Frontend Checkout (`VERIFIED`):** `tests/checkout/cashfree-checkout-ui.test.mjs` (`4/4` passed): single Cashfree PG option, single submit button, legacy selectors removed, double-click protection.
- **Live Cashfree Sandbox/Production Transaction:** **NOT TESTED** (strictly prohibited without owner sandbox test credentials/approval).
