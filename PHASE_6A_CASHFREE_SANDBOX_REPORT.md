# Phase 6A — Cashfree Sandbox Report

**Status:** **`BLOCKED — STAGING BACKEND & CASHFREE SANDBOX CREDENTIALS REQUIRED`**

- **Code & Config Inspection (`PASS`):** `backend/src/main/resources/application.properties` defaults `cashfree.environment=${CASHFREE_ENVIRONMENT:SANDBOX}` and supports `CASHFREE_CLIENT_ID`, `CASHFREE_CLIENT_SECRET`, and `CASHFREE_WEBHOOK_SECRET` via environment overrides. `.env.staging.example` enforces `CASHFREE_ENVIRONMENT=SANDBOX`.
- **Live Sandbox Tests Pending:** Once staging backend is provisioned with sandbox-only credentials and `OHOTECH_STAGING` DB, verify sandbox order creation and webhook signature verification without any live transactions or production Cashfree dashboard edits.
