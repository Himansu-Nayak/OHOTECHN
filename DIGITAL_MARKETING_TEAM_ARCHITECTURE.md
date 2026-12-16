# Digital Marketing Team & Workforce Architecture

**Branch:** `feat/office-workforce-digital-marketing`  
**Organization:** COGNISOFTO TECHNOLOGIES PRIVATE LIMITED (`OHO TECH`)  
**Status:** Locally Implemented & Verified (No production deployment performed)

## 1. Architecture Overview

The Office Workforce & Digital Marketing Team module extends the existing Spring Boot 4.1.0 + Next.js 16.5.1 + PostgreSQL/H2 architecture with dedicated domain entities, role-based REST APIs, and isolated Admin (`/admin/workforce`) and Employee (`/employee`) workspaces.

### Backend Layers
- **Security Roles (`Role.java`):** Added `ROLE_EMPLOYEE` and `ROLE_MANAGER` alongside `ROLE_CUSTOMER`, `ROLE_ADMIN`, `ROLE_DEVELOPER`, and `ROLE_SUPPORT`.
- **Route Protection (`SecurityConfig.java`):**
  - `/api/workforce/invitations/accept`: `permitAll()` (token-hashed activation endpoint).
  - `/api/employee/**`: `ROLE_EMPLOYEE`, `ROLE_MANAGER`, `ROLE_ADMIN`.
  - `/api/admin/workforce/**`: `ROLE_ADMIN`, `ROLE_MANAGER`.
- **Services:** `WorkforceService.java`, `OfferLetterService.java`, and `AuthService.java` (login/OTP attendance session hook).
- **Controllers:** `AdminWorkforceController.java`, `EmployeeWorkforceController.java`, `WorkforceInvitationController.java`.

### Frontend Layers
- **API Client (`src/api/workforce.ts`):** Typed client with Bearer token injection, automatic refresh-token retry, and binary blob download helpers for Offer Letter PDFs and Attendance CSV exports.
- **Admin Workforce Console (`src/app/(marketing)/admin/workforce/page.tsx`):** 10-tab workspace covering Overview, Teams (including one-click Digital Marketing Team creation), Employees, Attendance & Corrections, Location Snapshots, Work Allocation, Approvals, Daily Reports, Notes, and Offer Letters.
- **Employee Workspace (`src/app/(marketing)/employee/page.tsx`):** 6-tab workspace covering Overview, Attendance & Geolocation, My Work, My Notes (3-scope privacy), Daily Reports, and My Documents (Offer Letter PDF + accept/decline).
- **Invitation Activation (`src/app/(auth)/workforce/accept-invite/page.tsx`):** Public token-based account activation route.
