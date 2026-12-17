import { API_BASE_URL, clearTokens, getAccessToken, setTokens } from './client';

export interface WorkforceTeam {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  active: boolean;
  managerUserId?: number | null;
  createdAt: string;
  updatedAt: string;
}

export type AccountStatus = 'DRAFT' | 'INVITATION_PENDING' | 'ACTIVE' | 'SUSPENDED' | 'DEACTIVATED';
export type SessionStatus = 'ACTIVE' | 'CLOSED' | 'EXPIRED' | 'REVOKED' | 'INTERRUPTED';
export type LogoutReason =
  | 'EXPLICIT_LOGOUT'
  | 'SESSION_EXPIRED'
  | 'ADMIN_REVOKED'
  | 'INTERRUPTED'
  | 'CORRECTION_APPROVED';
export type LocationCaptureStatus = 'GRANTED' | 'DENIED' | 'UNAVAILABLE' | 'NOT_REQUESTED';
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
export type TaskStatus =
  | 'ASSIGNED'
  | 'ACKNOWLEDGED'
  | 'IN_PROGRESS'
  | 'SUBMITTED'
  | 'APPROVED'
  | 'CHANGES_REQUESTED'
  | 'COMPLETED'
  | 'BLOCKED'
  | 'ON_HOLD'
  | 'CANCELLED';
export type SubmissionStatus = 'PENDING_REVIEW' | 'APPROVED' | 'CHANGES_REQUESTED';
export type NoteScope = 'PRIVATE_EMPLOYEE' | 'TASK_SHARED' | 'ADMIN_INTERNAL';
export type OfferStatus =
  | 'DRAFT'
  | 'AWAITING_APPROVAL'
  | 'APPROVED'
  | 'ISSUED'
  | 'ACCEPTED'
  | 'DECLINED'
  | 'EXPIRED'
  | 'WITHDRAWN';

export interface EmployeeView {
  id: number;
  userId: number;
  name: string;
  email: string;
  officialEmail?: string | null;
  phone?: string | null;
  role: string;
  employeeCode: string;
  teamId?: number | null;
  teamName?: string | null;
  designation?: string | null;
  reportingManagerId?: number | null;
  joiningDate?: string | null;
  status: AccountStatus;
  invitationDeliveryStatus?: string | null;
  invitationExpiresAt?: string | null;
  createdAt: string;
}

export interface AttendanceView {
  id: number;
  userId: number;
  employeeName: string;
  employeeEmail: string;
  sessionId: string;
  loginAt: string;
  logoutAt?: string | null;
  durationSeconds?: number | null;
  status: SessionStatus;
  logoutReason?: LogoutReason | null;
  loginLocationStatus: LocationCaptureStatus;
  loginLatitude?: number | null;
  loginLongitude?: number | null;
  loginAccuracyMeters?: number | null;
  loginLocationCapturedAt?: string | null;
  logoutLocationStatus: LocationCaptureStatus;
  logoutLatitude?: number | null;
  logoutLongitude?: number | null;
  logoutAccuracyMeters?: number | null;
  logoutLocationCapturedAt?: string | null;
}

export interface TaskView {
  id: number;
  title: string;
  description?: string | null;
  teamId?: number | null;
  teamName?: string | null;
  assignedToUserId?: number | null;
  assignedToName?: string | null;
  assignedByUserId: number;
  priority: TaskPriority;
  status: TaskStatus;
  dueAt?: string | null;
  overdue: boolean;
  acknowledgedAt?: string | null;
  startedAt?: string | null;
  submittedAt?: string | null;
  approvedAt?: string | null;
  completedAt?: string | null;
  checklistJson?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface SubmissionView {
  id: number;
  taskId: number;
  taskTitle: string;
  submittedByUserId: number;
  submittedByName: string;
  summary: string;
  deliverableUrl?: string | null;
  evidenceNotes?: string | null;
  status: SubmissionStatus;
  reviewedByUserId?: number | null;
  reviewComment?: string | null;
  reviewedAt?: string | null;
  createdAt: string;
}

export interface CorrectionView {
  id: number;
  attendanceSessionId: number;
  employeeUserId: number;
  employeeName: string;
  requestedLogoutAt: string;
  reason: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  reviewedByUserId?: number | null;
  reviewComment?: string | null;
  reviewedAt?: string | null;
  createdAt: string;
}

export interface EmployeeNote {
  id: number;
  authorUserId: number;
  employeeUserId?: number | null;
  taskId?: number | null;
  scope: NoteScope;
  title?: string | null;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface DailyWorkUpdate {
  id: number;
  employeeUserId: number;
  teamId?: number | null;
  reportDate: string;
  accomplishments: string;
  blockers?: string | null;
  nextPlan?: string | null;
  hoursWorked?: number | null;
  adminReviewComment?: string | null;
  reviewedByUserId?: number | null;
  reviewedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface OfferLetter {
  id: number;
  offerCode: string;
  employeeProfileId: number;
  employeeUserId: number;
  candidateName: string;
  candidateEmail: string;
  roleTitle: string;
  teamName: string;
  employmentType: string;
  joiningDate: string;
  compensationSummary: string;
  workLocation: string;
  probationTerms?: string | null;
  additionalTerms?: string | null;
  signatoryName: string;
  signatoryTitle: string;
  status: OfferStatus;
  createdByUserId: number;
  approvedByUserId?: number | null;
  approvedAt?: string | null;
  issuedAt?: string | null;
  expiresAt?: string | null;
  respondedAt?: string | null;
  responseNote?: string | null;
  createdAt: string;
  updatedAt: string;
}

async function workforceFetch<T>(
  endpoint: string,
  options: RequestInit = {},
  isRetry = false
): Promise<T> {
  const token = getAccessToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, { ...options, headers });

  if (response.status === 401 && !isRetry && typeof window !== 'undefined') {
    const refreshToken = localStorage.getItem('refreshToken');
    if (refreshToken) {
      try {
        const refreshRes = await fetch(`${API_BASE_URL}/api/auth/refresh`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refreshToken }),
        });
        if (refreshRes.ok) {
          const refreshData = await refreshRes.json();
          if (refreshData.success && refreshData.data?.accessToken) {
            setTokens(refreshData.data.accessToken, refreshData.data.refreshToken);
            return workforceFetch<T>(endpoint, options, true);
          }
        }
      } catch {
        clearTokens();
      }
    }
    clearTokens();
  }

  if (!response.ok) {
    const errBody = await response.json().catch(() => null);
    throw new Error(errBody?.message || `Request failed (${response.status})`);
  }

  return response.json() as Promise<T>;
}

async function workforceFetchBlob(endpoint: string): Promise<Blob> {
  const token = getAccessToken();
  const headers: Record<string, string> = {};
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  const response = await fetch(`${API_BASE_URL}${endpoint}`, { headers });
  if (!response.ok) {
    throw new Error(`Download failed (${response.status})`);
  }
  return response.blob();
}

// --- Public Invite ---
export function acceptWorkforceInviteApi(payload: { token: string; password: string; phone?: string }) {
  return workforceFetch<EmployeeView>('/api/workforce/invitations/accept', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

// --- Admin Workforce APIs ---
export const adminWorkforceApi = {
  listTeams: () => workforceFetch<WorkforceTeam[]>('/api/admin/workforce/teams'),
  createTeam: (payload: { name: string; slug?: string; description?: string; managerUserId?: number | null }) =>
    workforceFetch<WorkforceTeam>('/api/admin/workforce/teams', { method: 'POST', body: JSON.stringify(payload) }),
  updateTeam: (id: number, payload: { name: string; slug?: string; description?: string; active?: boolean }) =>
    workforceFetch<WorkforceTeam>(`/api/admin/workforce/teams/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),

  listEmployees: (teamId?: number) =>
    workforceFetch<EmployeeView[]>(teamId ? `/api/admin/workforce/employees?teamId=${teamId}` : '/api/admin/workforce/employees'),
  createEmployee: (payload: {
    name: string;
    email: string;
    officialEmail?: string;
    phone?: string;
    employeeCode?: string;
    teamId?: number | null;
    designation?: string;
    joiningDate?: string;
    role?: string;
    sendInvitation?: boolean;
  }) =>
    workforceFetch<{ employee: EmployeeView; invitationToken?: string; invitationLink?: string }>(
      '/api/admin/workforce/employees',
      { method: 'POST', body: JSON.stringify(payload) }
    ),
  updateEmployee: (id: number, payload: { status?: AccountStatus; teamId?: number | null; designation?: string }) =>
    workforceFetch<EmployeeView>(`/api/admin/workforce/employees/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  revokeSessions: (id: number) =>
    workforceFetch<{ message: string }>(`/api/admin/workforce/employees/${id}/revoke-sessions`, { method: 'POST' }),

  listAttendance: () => workforceFetch<AttendanceView[]>('/api/admin/workforce/attendance'),
  exportAttendanceCsv: () => workforceFetchBlob('/api/admin/workforce/attendance/export.csv'),
  listCorrections: () => workforceFetch<CorrectionView[]>('/api/admin/workforce/attendance/corrections'),
  reviewCorrection: (id: number, payload: { approved: boolean; comment?: string }) =>
    workforceFetch<CorrectionView>(`/api/admin/workforce/attendance/corrections/${id}/review`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  listTasks: () => workforceFetch<TaskView[]>('/api/admin/workforce/tasks'),
  createTask: (payload: {
    title: string;
    description?: string;
    teamId?: number | null;
    assignedToUserId?: number | null;
    priority?: TaskPriority;
    dueAt?: string | null;
  }) => workforceFetch<TaskView>('/api/admin/workforce/tasks', { method: 'POST', body: JSON.stringify(payload) }),
  listSubmissions: () => workforceFetch<SubmissionView[]>('/api/admin/workforce/submissions'),
  reviewSubmission: (id: number, payload: { approved: boolean; comment?: string }) =>
    workforceFetch<SubmissionView>(`/api/admin/workforce/submissions/${id}/review`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  listNotes: () => workforceFetch<EmployeeNote[]>('/api/admin/workforce/notes'),
  createNote: (payload: { scope: NoteScope; employeeUserId?: number | null; taskId?: number | null; title?: string; content: string }) =>
    workforceFetch<EmployeeNote>('/api/admin/workforce/notes', { method: 'POST', body: JSON.stringify(payload) }),

  listDailyUpdates: () => workforceFetch<DailyWorkUpdate[]>('/api/admin/workforce/daily-updates'),
  reviewDailyUpdate: (id: number, comment: string) =>
    workforceFetch<DailyWorkUpdate>(`/api/admin/workforce/daily-updates/${id}/review`, {
      method: 'POST',
      body: JSON.stringify({ comment }),
    }),

  listOffers: () => workforceFetch<OfferLetter[]>('/api/admin/workforce/offers'),
  createOffer: (payload: {
    employeeProfileId: number;
    roleTitle: string;
    teamName: string;
    employmentType: string;
    joiningDate: string;
    compensationSummary: string;
    workLocation: string;
    probationTerms?: string;
    additionalTerms?: string;
    signatoryName: string;
    signatoryTitle: string;
  }) => workforceFetch<OfferLetter>('/api/admin/workforce/offers', { method: 'POST', body: JSON.stringify(payload) }),
  approveOffer: (id: number) => workforceFetch<OfferLetter>(`/api/admin/workforce/offers/${id}/approve`, { method: 'POST' }),
  issueOffer: (id: number) => workforceFetch<OfferLetter>(`/api/admin/workforce/offers/${id}/issue`, { method: 'POST' }),
  withdrawOffer: (id: number, reason: string) =>
    workforceFetch<OfferLetter>(`/api/admin/workforce/offers/${id}/withdraw`, { method: 'POST', body: JSON.stringify({ reason }) }),
  downloadOfferPdf: (id: number) => workforceFetchBlob(`/api/admin/workforce/offers/${id}/pdf`),
};

// --- Employee Workforce APIs ---
export const employeeWorkforceApi = {
  getProfile: () => workforceFetch<EmployeeView>('/api/employee/profile'),
  listAttendance: () => workforceFetch<AttendanceView[]>('/api/employee/attendance'),
  recordLoginLocation: (payload: {
    status: LocationCaptureStatus;
    latitude?: number | null;
    longitude?: number | null;
    accuracyMeters?: number | null;
  }) => workforceFetch<AttendanceView>('/api/employee/attendance/login-location', { method: 'POST', body: JSON.stringify(payload) }),
  recordLogout: (payload?: {
    status: LocationCaptureStatus;
    latitude?: number | null;
    longitude?: number | null;
    accuracyMeters?: number | null;
  }) => workforceFetch<AttendanceView>('/api/employee/attendance/logout', { method: 'POST', body: JSON.stringify(payload || { status: 'NOT_REQUESTED' }) }),
  listCorrections: () => workforceFetch<CorrectionView[]>('/api/employee/attendance/corrections'),
  submitCorrection: (payload: { attendanceSessionId: number; requestedLogoutAt: string; reason: string }) =>
    workforceFetch<CorrectionView>('/api/employee/attendance/corrections', { method: 'POST', body: JSON.stringify(payload) }),

  listTasks: () => workforceFetch<TaskView[]>('/api/employee/tasks'),
  updateTaskStatus: (id: number, payload: { status: TaskStatus; checklistJson?: string }) =>
    workforceFetch<TaskView>(`/api/employee/tasks/${id}/status`, { method: 'PATCH', body: JSON.stringify(payload) }),
  submitTask: (id: number, payload: { summary: string; deliverableUrl?: string; evidenceNotes?: string }) =>
    workforceFetch<SubmissionView>(`/api/employee/tasks/${id}/submit`, { method: 'POST', body: JSON.stringify(payload) }),
  listTaskSubmissions: (id: number) => workforceFetch<SubmissionView[]>(`/api/employee/tasks/${id}/submissions`),

  listNotes: () => workforceFetch<EmployeeNote[]>('/api/employee/notes'),
  createNote: (payload: { scope: NoteScope; taskId?: number | null; title?: string; content: string }) =>
    workforceFetch<EmployeeNote>('/api/employee/notes', { method: 'POST', body: JSON.stringify(payload) }),

  listDailyUpdates: () => workforceFetch<DailyWorkUpdate[]>('/api/employee/daily-updates'),
  submitDailyUpdate: (payload: { reportDate?: string; accomplishments: string; blockers?: string; nextPlan?: string; hoursWorked?: number }) =>
    workforceFetch<DailyWorkUpdate>('/api/employee/daily-updates', { method: 'POST', body: JSON.stringify(payload) }),

  listOffers: () => workforceFetch<OfferLetter[]>('/api/employee/offers'),
  respondOffer: (id: number, payload: { accepted: boolean; responseNote?: string }) =>
    workforceFetch<OfferLetter>(`/api/employee/offers/${id}/respond`, { method: 'POST', body: JSON.stringify(payload) }),
  downloadOfferPdf: (id: number) => workforceFetchBlob(`/api/employee/offers/${id}/pdf`),
};
