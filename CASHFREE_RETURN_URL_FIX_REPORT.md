# Cashfree Return URL Fix Report

**Modified Files:**
1. `backend/src/main/java/com/ohotech/backend/service/payment/CashfreeGateway.java`
2. `backend/src/main/resources/application.properties`
3. `backend/src/test/java/com/ohotech/backend/service/payment/CashfreeGatewayUnitTests.java`

---

## Exact Corrections Implemented

1. **Dedicated `cashfree.return-url` (`CASHFREE_RETURN_URL`) Property:** Added to `application.properties` and `CashfreeGateway.java`.
2. **Canonical Origin Resolution (`resolveCashfreeReturnUrl()`):**
   - If `CASHFREE_RETURN_URL` is set, validates it directly without concatenation.
   - Otherwise, splits `app.frontend.url` (`FRONTEND_URL`) on `,`, prefers `https://ohotechn.com`, normalizes `https://www.ohotechn.com` / `http://www.ohotechn.com` to `https://ohotechn.com`, strips trailing slashes, and builds `https://ohotechn.com/my-products?order_id={order_id}`.
3. **Strict Fail-Closed Validation (`validateReturnUrl()`):**
   - Rejects empty URLs, comma-separated URLs, spaces, URL-encoded `%7Border_id%7D`, missing `{order_id}` placeholder, missing hosts, and non-HTTPS URLs in `PRODUCTION`.
4. **Tests:** `6` dedicated `CashfreeGatewayUnitTests` cases verified all valid and invalid `return_url` scenarios (`68/68` backend tests passed).
