# Work Allocation & Approval Workflow Report

## Task Lifecycle
- **Statuses (`WorkTask.TaskStatus`):** `ASSIGNED`, `ACKNOWLEDGED`, `IN_PROGRESS`, `SUBMITTED`, `APPROVED`, `CHANGES_REQUESTED`, `COMPLETED`, `BLOCKED`, `ON_HOLD`, `CANCELLED`.
- **Overdue Calculation:** Computed dynamically in `WorkforceService.toTaskView` only when `dueAt != null && Instant.now().isAfter(dueAt)` and status is not `COMPLETED`, `APPROVED`, or `CANCELLED`.

## Approval & Anti-Self-Approval Controls
- Employees cannot set `WorkTask.TaskStatus` to `APPROVED` or `COMPLETED` (`EmployeeWorkforceController` passes `isAdmin = false`; `WorkforceService.updateTaskStatus` throws `AccessDeniedException` -> HTTP 403).
- `WorkforceService.reviewSubmission` blocks self-approval (`sub.getSubmittedByUserId().equals(admin.getId())` throws `AccessDeniedException` -> HTTP 403).
- Rejecting / requesting changes (`approved = false`) requires a non-blank `comment` (`BadRequestException` -> HTTP 400).
- All transitions dispatch in-app notifications (`NotificationService`) and append-only audit logs (`AuditService`).
