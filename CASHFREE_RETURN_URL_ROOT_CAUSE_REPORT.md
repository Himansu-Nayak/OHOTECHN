# Cashfree Return URL Root Cause Report

**Project:** OHO TECH (`COGNISOFTO TECHNOLOGIES PRIVATE LIMITED`)  
**Canonical Return URL:** `https://ohotechn.com/my-products?order_id={order_id}`  
**Audit Date:** 2026-12-15  

---

## Exact Root Cause

1. **`SecurityConfig.java` vs `CashfreeGateway.java` Shared Property Conflict:**
   - `SecurityConfig.java` (lines 35, 58–59) injects `${app.frontend.url}` (`FRONTEND_URL`) and parses it as a **comma-separated list of CORS origins** (`frontendUrl.split(",")`), e.g. `https://ohotechn.com,https://www.ohotechn.com`.
   - `CashfreeGateway.java` previously injected the exact same `frontendUrl` (`@Value("${app.frontend.url:${FRONTEND_URL:${APP_FRONTEND_URL:https://ohotechn.com}}}")`) and directly concatenated `cleanFrontend + "/my-products?order_id={order_id}"`.
   - When `FRONTEND_URL` contained multiple comma-separated domains (`https://ohotechn.com,https://www.ohotechn.com`), Cashfree received a malformed multi-domain `order_meta.return_url`:
     `https://ohotechn.com,https://www.ohotechn.com/my-products?order_id={order_id}`.
2. **Lack of `CASHFREE_RETURN_URL` Override & Validation:**
   - No dedicated `cashfree.return-url` (`CASHFREE_RETURN_URL`) property or strict URL/placeholder validation existed before calling `POST /pg/orders`.
