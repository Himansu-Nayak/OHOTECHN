# Workforce Admin UI Audit

**Route:** `/admin/workforce` (`src/app/(marketing)/admin/workforce/page.tsx`)  
**Access Guard:** Requires authenticated `ROLE_ADMIN` or `ROLE_MANAGER` (redirects unauthenticated users to `/login?redirect=/admin/workforce` and non-admin roles to `/dashboard`).  
**Header Navigation:** Linked from the user dropdown menu in `src/components/layout/Header.tsx` as `Workforce Console`.

## Implemented Sections
1. **Overview:** Live counts for Teams, Employees, Active Attendance Sessions, Pending Corrections, Pending Approvals, and Offer Letters.
2. **Teams:** Create teams and one-click `Create Digital Marketing Team` action.
3. **Employees:** Create employee accounts, generate 72-hour activation links, inspect `invitationDeliveryStatus`, and revoke active sessions.
4. **Attendance & Corrections:** IST-formatted login/logout table, CSV export (`/api/admin/workforce/attendance/export.csv`), and correction approval/rejection controls.
5. **Location Records:** Displays permission status (`GRANTED`, `DENIED`, `UNAVAILABLE`, `NOT_REQUESTED`), coordinates, and accuracy in meters.
6. **Work Allocation:** Assign tasks to teams/employees with priority, due date, and overdue badge.
7. **Approvals:** Review employee task submissions with `Approve Work` and `Request Changes` (comment-enforced).
8. **Daily Reports:** View employee daily updates and submit manager review comments.
9. **Notes:** Create and view `ADMIN_INTERNAL` and `TASK_SHARED` notes (other employees' `PRIVATE_EMPLOYEE` notes are never exposed).
10. **Offer Letters:** Create drafts, approve, issue, and download OpenPDF binary PDFs.
