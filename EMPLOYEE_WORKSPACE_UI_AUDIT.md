# Employee Workspace UI Audit

**Route:** `/employee` (`src/app/(marketing)/employee/page.tsx`)  
**Invitation Activation Route:** `/workforce/accept-invite` (`src/app/(auth)/workforce/accept-invite/page.tsx`)  
**Access Guard:** Requires `ROLE_EMPLOYEE`, `ROLE_MANAGER`, or `ROLE_ADMIN`.  
**Header Navigation:** Linked from the user dropdown menu in `src/components/layout/Header.tsx` as `Employee Workspace`.

## Implemented Sections
1. **Overview:** Active session status (IST), assigned/open task count, team assignment, and offer document summary.
2. **Attendance & Location:** One-click `Share Login Location` (browser `navigator.geolocation` with graceful `DENIED`/`UNAVAILABLE` fallback), `Clock Out & Sign Out` action, IST attendance history table, and logout correction request form.
3. **My Work:** Task cards with priority, status, due date, overdue indicator, `Acknowledge` / `Start Work` transitions, and `Submit for Approval` deliverable form.
4. **My Notes:** Explicit selector between `PRIVATE_EMPLOYEE` (strictly visible only to author) and `TASK_SHARED` (shared with task admin).
5. **Daily Reports:** Submit accomplishments, blockers, next plan, and hours worked; view admin review comments.
6. **My Documents:** View issued offer letters, download binary PDFs, and accept or decline `ISSUED` offers.
