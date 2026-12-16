# PHASE 21.6 — PAYMENT RECONCILIATION AUDIT

- **Scheduler (`PaymentReconciliationScheduler.java` — `VERIFIED`):**
  - Runs nightly at `02:00 AM IST` (`cron = 0 0 2 * * ?`, `zone = Asia/Kolkata`).
  - Calls `paymentService.generateReconciliationReport()`, persists `PaymentReconciliationLog` (`CLEAN` vs. `DISCREPANCIES_DETECTED`), and writes `PAYMENT_RECONCILIATION_RUN` to `AuditService`.
- **Transaction & Idempotency Protection (`VERIFIED`):**
  - Full backend Maven suite (`282/282` tests passed against H2 test DB) covers order-payment consistency, duplicate webhook prevention, and payment status transitions.
- **Production DB Reconciliation Inspection:** Read-only; no synthetic records inserted into production PostgreSQL.
