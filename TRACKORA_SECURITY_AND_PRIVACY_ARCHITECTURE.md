# TRACKORA — Security, Privacy, Permissions & Retention Architecture

## 1. Security Architecture
- **Transport & Storage:** TLS 1.2+ in transit; tenant-isolated PostgreSQL persistence at rest.
- **Server-Side Access Control:** `/api/trackora/details` enforces Bearer token / `oho_token` session validation and returns HTTP `401` when unauthenticated; `/products/trackora/details` and `/account/products/trackora` are marked `noindex, nofollow`.
- **No Stealth / No Evasion:** Visible agent operation only; zero antivirus evasion, zero hidden keylogging, zero ambient audio/webcam capture.

## 2. Privacy & DPDP Alignment (`TRACKORA_PRIVACY_ARCHITECTURE`)
- Designed to support India's Digital Personal Data Protection framework:
  - Explicit employee notice & monitoring policy disclosure.
  - Purpose limitation & data minimization.
  - Access, correction, and offboarding deletion workflows.
  - Final legal review by qualified counsel required prior to enterprise rollout.

## 3. Role-Based Permission Model (`TRACKORA_PERMISSION_MODEL`)
- **Public Visitor:** Overview, 4 core capabilities, illustrative demo preview, demo/quote request.
- **Authenticated Account:** Verified capability matrix, deployment topologies, retention & privacy specs.
- **Customer / Prospect:** Quotation submission & enquiry reference tracking.
- **Authorized Tenant Administrator:** Policy configuration, role-scoped reporting, audit log inspection.

## 4. Retention & Deletion Policy (`TRACKORA_RETENTION_POLICY`)
- **Activity & App Metadata:** Configurable per tenant (default: 90 days).
- **Authorized Snapshots (if enabled):** Configurable auto-purge (default: 30 days).
- **Security & Admin Audit Logs:** 365 days immutable trail.
- **Offboarding Deletion:** Role-authorized purge on user offboarding or verified DPDP deletion request.
