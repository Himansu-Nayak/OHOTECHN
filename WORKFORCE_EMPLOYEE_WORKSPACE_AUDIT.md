# Workforce Employee Workspace Audit

**Status:** VERIFIED  
**Route:** `/employee` (`src/app/(marketing)/employee/page.tsx`)

## Verified Capabilities
- **Branding & Shell:** `DashboardShell` (`#08090b`), sticky top bar with `/OHO_TECH_LOGO.png`, left sidebar displaying employee name, designation, and team, mobile drawer, and zero product/marketing navigation.
- **Overview:** Active session status (IST), assigned task count, team assignment, offer document status, and live-data **My Work Breakdown** (`Pending / Open`, `Submitted`, `Approved`, `Needs Changes`).
- **Attendance & Location:** Location Privacy Notice, `Share Login Location`, `Clock Out & Sign Out`, IST attendance table with server-computed `durationSeconds`, and correction request form.
- **My Work, Notes, Daily Reports & Documents:** Status filter pills (`ALL`, `OPEN`, `SUBMITTED`, `APPROVED`, `CHANGES_REQUESTED`), task acknowledgement/start/submission, `PRIVATE_EMPLOYEE` vs `TASK_SHARED` notes, daily updates, and Offer Letter PDF download + accept/decline.
