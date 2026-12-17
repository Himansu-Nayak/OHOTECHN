# Workforce Admin Dashboard Audit

**Status:** VERIFIED  
**Route:** `/admin/workforce` (`src/app/(marketing)/admin/workforce/page.tsx`)

## Verified Capabilities
- **Branding & Shell:** `DashboardShell` (`#08090b`), sticky top bar with `/OHO_TECH_LOGO.png`, left sidebar (`#0d0f14`), mobile drawer, and zero marketing/product navigation.
- **Overview:** Live counts (Teams, Employees, Live Sessions, Pending Approvals) and live-data **Workforce Task Distribution** progress bars (`ASSIGNED`, `IN_PROGRESS`, `SUBMITTED`, `APPROVED`, `CHANGES_REQUESTED`).
- **Employee Management:** Create/invite employees, search by name/email/code, filter by status, `Suspend` / `Activate` status toggles (`adminWorkforceApi.updateEmployee`), and `Revoke Sessions`.
- **Attendance, Locations, Tasks, Approvals, Daily Reports, Notes & Offer Letters:** CSV export, correction review, task allocation, submission approval/revision, 3-scope note isolation, Offer Letter draft/approve/issue/withdraw/PDF download.
