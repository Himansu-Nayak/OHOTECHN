'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Download,
  FileText,
  Loader2,
  MapPin,
  Plus,
  Send,
  ShieldAlert,
  StickyNote,
  UserPlus,
  Users,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import {
  AttendanceView,
  CorrectionView,
  DailyWorkUpdate,
  EmployeeNote,
  EmployeeView,
  OfferLetter,
  SubmissionView,
  TaskPriority,
  TaskView,
  WorkforceTeam,
  adminWorkforceApi,
} from '@/api/workforce';

type AdminWfTab =
  | 'overview'
  | 'teams'
  | 'employees'
  | 'attendance'
  | 'locations'
  | 'tasks'
  | 'approvals'
  | 'daily'
  | 'notes'
  | 'offers';

function formatIst(iso?: string | null): string {
  if (!iso) return '—';
  try {
    return (
      new Intl.DateTimeFormat('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
        timeZone: 'Asia/Kolkata',
      }).format(new Date(iso)) + ' IST'
    );
  } catch {
    return iso;
  }
}

export default function AdminWorkforcePage() {
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = React.useState<AdminWfTab>('overview');
  const [loading, setLoading] = React.useState(true);
  const [teams, setTeams] = React.useState<WorkforceTeam[]>([]);
  const [employees, setEmployees] = React.useState<EmployeeView[]>([]);
  const [attendance, setAttendance] = React.useState<AttendanceView[]>([]);
  const [corrections, setCorrections] = React.useState<CorrectionView[]>([]);
  const [tasks, setTasks] = React.useState<TaskView[]>([]);
  const [submissions, setSubmissions] = React.useState<SubmissionView[]>([]);
  const [dailyUpdates, setDailyUpdates] = React.useState<DailyWorkUpdate[]>([]);
  const [notes, setNotes] = React.useState<EmployeeNote[]>([]);
  const [offers, setOffers] = React.useState<OfferLetter[]>([]);

  // Create Team
  const [teamName, setTeamName] = React.useState('');
  const [teamDesc, setTeamDesc] = React.useState('');

  // Create Employee
  const [empName, setEmpName] = React.useState('');
  const [empEmail, setEmpEmail] = React.useState('');
  const [empPhone, setEmpPhone] = React.useState('');
  const [empTeamId, setEmpTeamId] = React.useState('');
  const [empDesignation, setEmpDesignation] = React.useState('');
  const [empSendInvite, setEmpSendInvite] = React.useState(true);
  const [latestInviteLink, setLatestInviteLink] = React.useState<string | null>(null);

  // Create Task
  const [taskTitle, setTaskTitle] = React.useState('');
  const [taskDesc, setTaskDesc] = React.useState('');
  const [taskTeamId, setTaskTeamId] = React.useState('');
  const [taskAssigneeId, setTaskAssigneeId] = React.useState('');
  const [taskPriority, setTaskPriority] = React.useState<TaskPriority>('MEDIUM');
  const [taskDueAt, setTaskDueAt] = React.useState('');

  // Review comments
  const [reviewComments, setReviewComments] = React.useState<Record<string, string>>({});

  // Create Note
  const [noteScope, setNoteScope] = React.useState<'ADMIN_INTERNAL' | 'TASK_SHARED'>('ADMIN_INTERNAL');
  const [noteTaskId, setNoteTaskId] = React.useState('');
  const [noteTitle, setNoteTitle] = React.useState('');
  const [noteContent, setNoteContent] = React.useState('');

  // Create Offer Letter
  const [offerProfileId, setOfferProfileId] = React.useState('');
  const [offerRoleTitle, setOfferRoleTitle] = React.useState('');
  const [offerTeamName, setOfferTeamName] = React.useState('Digital Marketing Team');
  const [offerEmpType, setOfferEmpType] = React.useState('FULL_TIME');
  const [offerJoiningDate, setOfferJoiningDate] = React.useState('');
  const [offerCompensation, setOfferCompensation] = React.useState('');
  const [offerLocation, setOfferLocation] = React.useState('');
  const [offerSignatoryName, setOfferSignatoryName] = React.useState('');
  const [offerSignatoryTitle, setOfferSignatoryTitle] = React.useState('');

  const loadAll = React.useCallback(async () => {
    setLoading(true);
    try {
      const [tm, em, att, cor, tk, sub, du, nt, ofr] = await Promise.all([
        adminWorkforceApi.listTeams().catch(() => []),
        adminWorkforceApi.listEmployees().catch(() => []),
        adminWorkforceApi.listAttendance().catch(() => []),
        adminWorkforceApi.listCorrections().catch(() => []),
        adminWorkforceApi.listTasks().catch(() => []),
        adminWorkforceApi.listSubmissions().catch(() => []),
        adminWorkforceApi.listDailyUpdates().catch(() => []),
        adminWorkforceApi.listNotes().catch(() => []),
        adminWorkforceApi.listOffers().catch(() => []),
      ]);
      setTeams(tm);
      setEmployees(em);
      setAttendance(att);
      setCorrections(cor);
      setTasks(tk);
      setSubmissions(sub);
      setDailyUpdates(du);
      setNotes(nt);
      setOffers(ofr);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.replace('/login?redirect=/admin/workforce');
      return;
    }
    if (!['ROLE_ADMIN', 'ROLE_MANAGER'].includes(user.role)) {
      router.replace('/dashboard');
      return;
    }
    loadAll();
  }, [authLoading, user, router, loadAll]);

  const handleCreateTeam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamName.trim()) return;
    try {
      await adminWorkforceApi.createTeam({ name: teamName.trim(), description: teamDesc.trim() || undefined });
      showToast('Team created', 'success');
      setTeamName('');
      setTeamDesc('');
      await loadAll();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Failed to create team', 'error');
    }
  };

  const handleSeedDigitalMarketing = async () => {
    try {
      await adminWorkforceApi.createTeam({
        name: 'Digital Marketing Team',
        slug: 'digital-marketing-team',
        description: 'SEO, performance marketing, social campaigns, and Trackora growth.',
      });
      showToast('Digital Marketing Team created', 'success');
      await loadAll();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Could not create team', 'error');
    }
  };

  const handleCreateEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!empName.trim() || !empEmail.trim()) return;
    try {
      const res = await adminWorkforceApi.createEmployee({
        name: empName.trim(),
        email: empEmail.trim(),
        phone: empPhone.trim() || undefined,
        teamId: empTeamId ? Number(empTeamId) : null,
        designation: empDesignation.trim() || undefined,
        sendInvitation: empSendInvite,
      });
      showToast(`Employee created (${res.employee.employeeCode})`, 'success');
      if (res.invitationLink) {
        setLatestInviteLink(res.invitationLink);
      }
      setEmpName('');
      setEmpEmail('');
      setEmpPhone('');
      setEmpDesignation('');
      await loadAll();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Failed to create employee', 'error');
    }
  };

  const handleRevokeSessions = async (profileId: number) => {
    try {
      await adminWorkforceApi.revokeSessions(profileId);
      showToast('Active sessions revoked', 'success');
      await loadAll();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Failed to revoke sessions', 'error');
    }
  };

  const handleExportAttendanceCsv = async () => {
    try {
      const blob = await adminWorkforceApi.exportAttendanceCsv();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'oho-workforce-attendance.csv';
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Export failed', 'error');
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    try {
      await adminWorkforceApi.createTask({
        title: taskTitle.trim(),
        description: taskDesc.trim() || undefined,
        teamId: taskTeamId ? Number(taskTeamId) : null,
        assignedToUserId: taskAssigneeId ? Number(taskAssigneeId) : null,
        priority: taskPriority,
        dueAt: taskDueAt ? new Date(taskDueAt).toISOString() : null,
      });
      showToast('Task allocated', 'success');
      setTaskTitle('');
      setTaskDesc('');
      setTaskDueAt('');
      await loadAll();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Task creation failed', 'error');
    }
  };

  const handleReviewSubmission = async (subId: number, approved: boolean) => {
    const comment = reviewComments[`sub-${subId}`] || '';
    try {
      await adminWorkforceApi.reviewSubmission(subId, { approved, comment });
      showToast(approved ? 'Submission approved' : 'Changes requested', 'success');
      await loadAll();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Review failed', 'error');
    }
  };

  const handleReviewCorrection = async (id: number, approved: boolean) => {
    const comment = reviewComments[`cor-${id}`] || '';
    try {
      await adminWorkforceApi.reviewCorrection(id, { approved, comment });
      showToast(approved ? 'Correction approved' : 'Correction rejected', 'success');
      await loadAll();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Correction review failed', 'error');
    }
  };

  const handleCreateNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteContent.trim()) return;
    try {
      await adminWorkforceApi.createNote({
        scope: noteScope,
        taskId: noteScope === 'TASK_SHARED' && noteTaskId ? Number(noteTaskId) : null,
        title: noteTitle.trim() || undefined,
        content: noteContent.trim(),
      });
      showToast('Note created', 'success');
      setNoteTitle('');
      setNoteContent('');
      await loadAll();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Failed to save note', 'error');
    }
  };

  const handleCreateOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!offerProfileId) return;
    try {
      await adminWorkforceApi.createOffer({
        employeeProfileId: Number(offerProfileId),
        roleTitle: offerRoleTitle.trim(),
        teamName: offerTeamName.trim(),
        employmentType: offerEmpType,
        joiningDate: offerJoiningDate,
        compensationSummary: offerCompensation.trim(),
        workLocation: offerLocation.trim(),
        signatoryName: offerSignatoryName.trim(),
        signatoryTitle: offerSignatoryTitle.trim(),
      });
      showToast('Offer letter draft created', 'success');
      setOfferRoleTitle('');
      setOfferCompensation('');
      setOfferLocation('');
      await loadAll();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Offer validation failed', 'error');
    }
  };

  const handleDownloadOfferPdf = async (offerId: number, code: string) => {
    try {
      const blob = await adminWorkforceApi.downloadOfferPdf(offerId);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${code}.pdf`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'PDF download failed', 'error');
    }
  };

  if (authLoading || loading) {
    return (
      <main className="min-h-screen bg-[#111111] text-white flex items-center justify-center pt-24">
        <Loader2 className="h-7 w-7 animate-spin text-[#FF9B36]" />
      </main>
    );
  }

  const pendingApprovals = submissions.filter((s) => s.status === 'PENDING_REVIEW');
  const activeSessions = attendance.filter((a) => a.status === 'ACTIVE');
  const hasDigitalMarketing = teams.some((t) => t.slug === 'digital-marketing-team');

  return (
    <main className="min-h-screen bg-[#F8F6F2] text-[#111111] pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <section className="rounded-2xl bg-[#111111] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF9B36] hover:underline mb-2"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Admin Console</span>
            </Link>
            <h1 className="text-2xl sm:text-3xl font-bold">
              Office Workforce & Digital Marketing Management
            </h1>
            <p className="text-sm text-[#C5BDB2] mt-1">
              COGNISOFTO TECHNOLOGIES PRIVATE LIMITED · Teams, Attendance, Locations, Approvals & Offer Letters
            </p>
          </div>
          {!hasDigitalMarketing && (
            <button
              type="button"
              onClick={handleSeedDigitalMarketing}
              className="inline-flex items-center gap-2 rounded-xl bg-[#FF9B36] hover:bg-[#f08b24] px-4 py-2.5 text-sm font-semibold text-[#111111]"
            >
              <Plus className="h-4 w-4" />
              <span>Create Digital Marketing Team</span>
            </button>
          )}
        </section>

        {/* Tabs */}
        <nav aria-label="Workforce admin sections" className="flex flex-wrap gap-2">
          {(
            [
              { id: 'overview', label: 'Overview', icon: Users },
              { id: 'teams', label: `Teams (${teams.length})`, icon: Users },
              { id: 'employees', label: `Employees (${employees.length})`, icon: UserPlus },
              { id: 'attendance', label: `Attendance (${attendance.length})`, icon: Clock },
              { id: 'locations', label: 'Location Records', icon: MapPin },
              { id: 'tasks', label: `Work Allocation (${tasks.length})`, icon: ClipboardCheck },
              { id: 'approvals', label: `Approvals (${pendingApprovals.length})`, icon: CheckCircle2 },
              { id: 'daily', label: `Daily Reports (${dailyUpdates.length})`, icon: Send },
              { id: 'notes', label: 'Notes', icon: StickyNote },
              { id: 'offers', label: `Offer Letters (${offers.length})`, icon: FileText },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-[#111111] text-white'
                    : 'bg-white text-[#111111] border border-black/10 hover:bg-black/5'
                }`}
              >
                <Icon className="h-4 w-4 text-[#FF9B36]" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </nav>

        {/* OVERVIEW */}
        {activeTab === 'overview' && (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <article className="rounded-2xl bg-white border border-black/10 p-5">
              <p className="text-xs font-semibold uppercase text-neutral-600">Teams</p>
              <p className="text-2xl font-bold mt-2">{teams.length}</p>
              <p className="text-xs text-neutral-600 mt-1">
                {hasDigitalMarketing ? 'Digital Marketing Team active' : 'Create Digital Marketing Team'}
              </p>
            </article>
            <article className="rounded-2xl bg-white border border-black/10 p-5">
              <p className="text-xs font-semibold uppercase text-neutral-600">Employees</p>
              <p className="text-2xl font-bold mt-2">{employees.length}</p>
              <p className="text-xs text-neutral-600 mt-1">
                {employees.filter((e) => e.status === 'ACTIVE').length} active accounts
              </p>
            </article>
            <article className="rounded-2xl bg-white border border-black/10 p-5">
              <p className="text-xs font-semibold uppercase text-neutral-600">Live Sessions</p>
              <p className="text-2xl font-bold mt-2">{activeSessions.length}</p>
              <p className="text-xs text-neutral-600 mt-1">{corrections.filter((c) => c.status === 'PENDING').length} pending corrections</p>
            </article>
            <article className="rounded-2xl bg-white border border-black/10 p-5">
              <p className="text-xs font-semibold uppercase text-neutral-600">Pending Approvals</p>
              <p className="text-2xl font-bold mt-2">{pendingApprovals.length}</p>
              <p className="text-xs text-neutral-600 mt-1">{offers.length} offer letters tracked</p>
            </article>
          </section>
        )}

        {/* TEAMS */}
        {activeTab === 'teams' && (
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <article className="rounded-2xl bg-white border border-black/10 p-6">
              <h2 className="text-lg font-bold mb-4 text-[#111111]">Create Team</h2>
              <form onSubmit={handleCreateTeam} className="space-y-3">
                <input
                  type="text"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="Team name (e.g. Digital Marketing Team)"
                  className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
                  required
                />
                <textarea
                  value={teamDesc}
                  onChange={(e) => setTeamDesc(e.target.value)}
                  placeholder="Team responsibilities"
                  rows={3}
                  className="w-full rounded-xl border border-black/15 p-3 text-sm"
                />
                <button type="submit" className="w-full rounded-xl bg-[#111111] text-white py-2.5 text-sm font-semibold">
                  Create Team
                </button>
              </form>
            </article>
            <article className="lg:col-span-2 space-y-3">
              {teams.map((t) => (
                <div key={t.id} className="rounded-2xl bg-white border border-black/10 p-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-lg text-[#111111]">{t.name}</h3>
                    <p className="text-xs font-mono text-neutral-600">{t.slug}</p>
                    {t.description && <p className="text-sm text-neutral-600 mt-1">{t.description}</p>}
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                    {t.active ? 'ACTIVE' : 'INACTIVE'}
                  </span>
                </div>
              ))}
            </article>
          </section>
        )}

        {/* EMPLOYEES */}
        {activeTab === 'employees' && (
          <section className="space-y-6">
            <article className="rounded-2xl bg-white border border-black/10 p-6">
              <h2 className="text-lg font-bold mb-4 text-[#111111]">Create & Invite Employee</h2>
              <form onSubmit={handleCreateEmployee} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  value={empName}
                  onChange={(e) => setEmpName(e.target.value)}
                  placeholder="Full name"
                  className="rounded-xl border border-black/15 px-3 py-2 text-sm"
                  required
                />
                <input
                  type="email"
                  value={empEmail}
                  onChange={(e) => setEmpEmail(e.target.value)}
                  placeholder="Email address"
                  className="rounded-xl border border-black/15 px-3 py-2 text-sm"
                  required
                />
                <input
                  type="tel"
                  value={empPhone}
                  onChange={(e) => setEmpPhone(e.target.value)}
                  placeholder="Phone (optional)"
                  className="rounded-xl border border-black/15 px-3 py-2 text-sm"
                />
                <select
                  aria-label="Filter or select employee team"
                  value={empTeamId}
                  onChange={(e) => setEmpTeamId(e.target.value)}
                  className="rounded-xl border border-black/15 px-3 py-2 text-sm"
                >
                  <option value="">Select team...</option>
                  {teams.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={empDesignation}
                  onChange={(e) => setEmpDesignation(e.target.value)}
                  placeholder="Designation (e.g. SEO Specialist)"
                  className="rounded-xl border border-black/15 px-3 py-2 text-sm"
                />
                <label className="inline-flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={empSendInvite}
                    onChange={(e) => setEmpSendInvite(e.target.checked)}
                  />
                  <span>Generate 72h activation invite</span>
                </label>
                <button
                  type="submit"
                  className="md:col-span-3 w-fit rounded-xl bg-[#111111] text-white px-5 py-2.5 text-sm font-semibold"
                >
                  Create Employee Account
                </button>
              </form>
              {latestInviteLink && (
                <div className="mt-4 rounded-xl bg-[#F8F6F2] border border-[#FF9B36]/40 p-3 text-xs">
                  <span className="font-semibold">Latest Invitation Link: </span>
                  <code className="font-mono">{latestInviteLink}</code>
                </div>
              )}
            </article>

            <article className="rounded-2xl bg-white border border-black/10 p-6 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-black/10 text-xs uppercase text-neutral-600">
                    <th className="py-2 pr-4">Code</th>
                    <th className="py-2 pr-4">Name</th>
                    <th className="py-2 pr-4">Team</th>
                    <th className="py-2 pr-4">Designation</th>
                    <th className="py-2 pr-4">Status</th>
                    <th className="py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((e) => (
                    <tr key={e.id} className="border-b border-black/5">
                      <td className="py-3 pr-4 font-mono text-xs">{e.employeeCode}</td>
                      <td className="py-3 pr-4">
                        <p className="font-semibold">{e.name}</p>
                        <p className="text-xs text-neutral-600">{e.email}</p>
                      </td>
                      <td className="py-3 pr-4">{e.teamName || '—'}</td>
                      <td className="py-3 pr-4">{e.designation || '—'}</td>
                      <td className="py-3 pr-4 text-xs font-semibold">{e.status}</td>
                      <td className="py-3">
                        <button
                          type="button"
                          onClick={() => handleRevokeSessions(e.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                        >
                          <ShieldAlert className="h-3.5 w-3.5" />
                          <span>Revoke Sessions</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </article>
          </section>
        )}

        {/* ATTENDANCE */}
        {activeTab === 'attendance' && (
          <section className="space-y-6">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleExportAttendanceCsv}
                className="inline-flex items-center gap-2 rounded-xl bg-[#111111] text-white px-4 py-2 text-sm font-semibold"
              >
                <Download className="h-4 w-4 text-[#FF9B36]" />
                <span>Export Attendance CSV</span>
              </button>
            </div>
            <article className="rounded-2xl bg-white border border-black/10 p-6 overflow-x-auto">
              <h2 className="text-lg font-bold mb-4 text-[#111111]">Attendance Sessions (IST)</h2>
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-black/10 text-xs uppercase text-neutral-600">
                    <th className="py-2 pr-4">Employee</th>
                    <th className="py-2 pr-4">Login</th>
                    <th className="py-2 pr-4">Logout</th>
                    <th className="py-2 pr-4">Status</th>
                    <th className="py-2">Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {attendance.map((a) => (
                    <tr key={a.id} className="border-b border-black/5">
                      <td className="py-3 pr-4 font-semibold">{a.employeeName}</td>
                      <td className="py-3 pr-4">{formatIst(a.loginAt)}</td>
                      <td className="py-3 pr-4">{formatIst(a.logoutAt)}</td>
                      <td className="py-3 pr-4 font-semibold text-xs">{a.status}</td>
                      <td className="py-3 text-xs">{a.logoutReason || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </article>

            {corrections.length > 0 && (
              <article className="rounded-2xl bg-white border border-black/10 p-6 space-y-3">
                <h3 className="text-base font-bold text-[#111111]">Attendance Correction Requests</h3>
                {corrections.map((c) => (
                  <div key={c.id} className="rounded-xl bg-[#F8F6F2] p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div className="text-sm">
                      <p className="font-semibold">
                        {c.employeeName} — Session #{c.attendanceSessionId} → {formatIst(c.requestedLogoutAt)}
                      </p>
                      <p className="text-xs text-neutral-600">{c.reason} · Status: {c.status}</p>
                    </div>
                    {c.status === 'PENDING' && (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={reviewComments[`cor-${c.id}`] || ''}
                          onChange={(e) => setReviewComments((p) => ({ ...p, [`cor-${c.id}`]: e.target.value }))}
                          placeholder="Review note"
                          className="rounded-lg border border-black/15 bg-white px-2.5 py-1.5 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => handleReviewCorrection(c.id, true)}
                          className="rounded-lg bg-emerald-700 text-white px-3 py-1.5 text-xs font-semibold"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => handleReviewCorrection(c.id, false)}
                          className="rounded-lg border border-red-300 text-red-700 px-3 py-1.5 text-xs font-semibold"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </article>
            )}
          </section>
        )}

        {/* LOCATIONS */}
        {activeTab === 'locations' && (
          <section className="rounded-2xl bg-white border border-black/10 p-6 overflow-x-auto">
            <h2 className="text-lg font-bold mb-4 text-[#111111]">Permission-Based Login & Logout Location Snapshots</h2>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-black/10 text-xs uppercase text-neutral-600">
                  <th className="py-2 pr-4">Employee</th>
                  <th className="py-2 pr-4">Login Permission & Coords</th>
                  <th className="py-2 pr-4">Login Accuracy</th>
                  <th className="py-2 pr-4">Logout Permission & Coords</th>
                </tr>
              </thead>
              <tbody>
                {attendance.map((a) => (
                  <tr key={a.id} className="border-b border-black/5">
                    <td className="py-3 pr-4 font-semibold">{a.employeeName}</td>
                    <td className="py-3 pr-4 text-xs">
                      {a.loginLocationStatus}
                      {a.loginLatitude != null && a.loginLongitude != null
                        ? ` · ${a.loginLatitude.toFixed(5)}, ${a.loginLongitude.toFixed(5)}`
                        : ''}
                    </td>
                    <td className="py-3 pr-4 text-xs">
                      {a.loginAccuracyMeters != null ? `${Math.round(a.loginAccuracyMeters)} m` : '—'}
                    </td>
                    <td className="py-3 pr-4 text-xs">
                      {a.logoutLocationStatus}
                      {a.logoutLatitude != null && a.logoutLongitude != null
                        ? ` · ${a.logoutLatitude.toFixed(5)}, ${a.logoutLongitude.toFixed(5)}`
                        : ''}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {/* WORK ALLOCATION */}
        {activeTab === 'tasks' && (
          <section className="space-y-6">
            <article className="rounded-2xl bg-white border border-black/10 p-6">
              <h2 className="text-lg font-bold mb-4 text-[#111111]">Allocate Work Task</h2>
              <form onSubmit={handleCreateTask} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="Task title"
                  className="rounded-xl border border-black/15 px-3 py-2 text-sm"
                  required
                />
                <select
                  aria-label="Select team for task"
                  value={taskTeamId}
                  onChange={(e) => setTaskTeamId(e.target.value)}
                  className="rounded-xl border border-black/15 px-3 py-2 text-sm"
                >
                  <option value="">Select team...</option>
                  {teams.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Assign employee to task"
                  value={taskAssigneeId}
                  onChange={(e) => setTaskAssigneeId(e.target.value)}
                  className="rounded-xl border border-black/15 px-3 py-2 text-sm"
                >
                  <option value="">Assign employee...</option>
                  {employees.map((e) => (
                    <option key={e.userId} value={e.userId}>
                      {e.name} ({e.employeeCode})
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Task priority"
                  value={taskPriority}
                  onChange={(e) => setTaskPriority(e.target.value as TaskPriority)}
                  className="rounded-xl border border-black/15 px-3 py-2 text-sm"
                >
                  <option value="LOW">LOW</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="HIGH">HIGH</option>
                  <option value="URGENT">URGENT</option>
                </select>
                <input
                  aria-label="Task due date"
                  type="datetime-local"
                  value={taskDueAt}
                  onChange={(e) => setTaskDueAt(e.target.value)}
                  className="rounded-xl border border-black/15 px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  value={taskDesc}
                  onChange={(e) => setTaskDesc(e.target.value)}
                  placeholder="Task instructions"
                  className="rounded-xl border border-black/15 px-3 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="md:col-span-3 w-fit rounded-xl bg-[#111111] text-white px-5 py-2.5 text-sm font-semibold"
                >
                  Allocate Task
                </button>
              </form>
            </article>
            <article className="space-y-3">
              {tasks.map((t) => (
                <div key={t.id} className="rounded-2xl bg-white border border-black/10 p-5 flex justify-between items-start gap-4">
                  <div>
                    <h3 className="font-bold text-[#111111]">{t.title}</h3>
                    <p className="text-xs text-neutral-600 mt-1">
                      Assignee: {t.assignedToName || 'Unassigned'} · Team: {t.teamName || '—'} · Due: {formatIst(t.dueAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded bg-[#F8F6F2]">{t.status}</span>
                    {t.overdue && (
                      <span className="text-xs font-semibold px-2.5 py-1 rounded bg-red-100 text-red-700">OVERDUE</span>
                    )}
                  </div>
                </div>
              ))}
            </article>
          </section>
        )}

        {/* APPROVALS */}
        {activeTab === 'approvals' && (
          <section className="space-y-4">
            {submissions.map((s) => (
              <article key={s.id} className="rounded-2xl bg-white border border-black/10 p-6 space-y-3">
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <p className="text-xs font-semibold text-neutral-600">
                      Task #{s.taskId} · Submitted by {s.submittedByName}
                    </p>
                    <h3 className="text-lg font-bold text-[#111111]">{s.taskTitle}</h3>
                    <p className="text-sm text-neutral-700 mt-1">{s.summary}</p>
                    {s.deliverableUrl && (
                      <a
                        href={s.deliverableUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-[#FF9B36] hover:underline mt-1 inline-block"
                      >
                        {s.deliverableUrl}
                      </a>
                    )}
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded bg-neutral-100">{s.status}</span>
                </div>
                {s.status === 'PENDING_REVIEW' && (
                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    <input
                      type="text"
                      value={reviewComments[`sub-${s.id}`] || ''}
                      onChange={(e) => setReviewComments((p) => ({ ...p, [`sub-${s.id}`]: e.target.value }))}
                      placeholder="Review comment (required to request changes)"
                      className="flex-1 min-w-[240px] rounded-xl border border-black/15 px-3 py-2 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => handleReviewSubmission(s.id, true)}
                      className="rounded-xl bg-emerald-700 text-white px-4 py-2 text-xs font-semibold"
                    >
                      Approve Work
                    </button>
                    <button
                      type="button"
                      onClick={() => handleReviewSubmission(s.id, false)}
                      className="rounded-xl border border-amber-400 text-amber-900 px-4 py-2 text-xs font-semibold"
                    >
                      Request Changes
                    </button>
                  </div>
                )}
              </article>
            ))}
            {submissions.length === 0 && (
              <p className="rounded-2xl bg-white border border-black/10 p-8 text-center text-neutral-600">
                No work submissions yet.
              </p>
            )}
          </section>
        )}

        {/* DAILY REPORTS */}
        {activeTab === 'daily' && (
          <section className="space-y-3">
            {dailyUpdates.map((d) => (
              <article key={d.id} className="rounded-2xl bg-white border border-black/10 p-5 space-y-2">
                <div className="flex justify-between">
                  <span className="font-bold">
                    Employee #{d.employeeUserId} · {d.reportDate}
                  </span>
                  <span className="text-xs text-neutral-600">{d.hoursWorked ?? '-'} hrs</span>
                </div>
                <p className="text-sm">{d.accomplishments}</p>
                {d.adminReviewComment ? (
                  <p className="text-xs text-emerald-800 bg-emerald-50 rounded-lg p-2">Reviewed: {d.adminReviewComment}</p>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={reviewComments[`du-${d.id}`] || ''}
                      onChange={(e) => setReviewComments((p) => ({ ...p, [`du-${d.id}`]: e.target.value }))}
                      placeholder="Add manager review comment"
                      className="flex-1 rounded-xl border border-black/15 px-3 py-1.5 text-xs"
                    />
                    <button
                      type="button"
                      onClick={async () => {
                        const c = reviewComments[`du-${d.id}`];
                        if (!c?.trim()) return;
                        await adminWorkforceApi.reviewDailyUpdate(d.id, c.trim());
                        showToast('Daily report reviewed', 'success');
                        await loadAll();
                      }}
                      className="rounded-xl bg-[#111111] text-white px-3 py-1.5 text-xs font-semibold"
                    >
                      Save Review
                    </button>
                  </div>
                )}
              </article>
            ))}
          </section>
        )}

        {/* NOTES */}
        {activeTab === 'notes' && (
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <article className="rounded-2xl bg-white border border-black/10 p-6">
              <h2 className="text-lg font-bold mb-4 text-[#111111]">Add Admin / Task Note</h2>
              <form onSubmit={handleCreateNote} className="space-y-3">
                <select
                  aria-label="Note scope"
                  value={noteScope}
                  onChange={(e) => setNoteScope(e.target.value as 'ADMIN_INTERNAL' | 'TASK_SHARED')}
                  className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
                >
                  <option value="ADMIN_INTERNAL">ADMIN_INTERNAL</option>
                  <option value="TASK_SHARED">TASK_SHARED</option>
                </select>
                {noteScope === 'TASK_SHARED' && (
                  <select
                    aria-label="Select task for note"
                    value={noteTaskId}
                    onChange={(e) => setNoteTaskId(e.target.value)}
                    className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
                    required
                  >
                    <option value="">Select task...</option>
                    {tasks.map((t) => (
                      <option key={t.id} value={t.id}>
                        #{t.id} — {t.title}
                      </option>
                    ))}
                  </select>
                )}
                <input
                  type="text"
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  placeholder="Title"
                  className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
                />
                <textarea
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  placeholder="Content"
                  rows={4}
                  className="w-full rounded-xl border border-black/15 p-3 text-sm"
                  required
                />
                <button type="submit" className="w-full rounded-xl bg-[#111111] text-white py-2.5 text-sm font-semibold">
                  Save Note
                </button>
              </form>
            </article>
            <article className="lg:col-span-2 space-y-3">
              {notes.map((n) => (
                <div key={n.id} className="rounded-2xl bg-white border border-black/10 p-5">
                  <div className="flex justify-between">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#F8F6F2]">{n.scope}</span>
                    <span className="text-xs text-neutral-600">{formatIst(n.updatedAt)}</span>
                  </div>
                  {n.title && <h3 className="font-bold mt-2 text-[#111111]">{n.title}</h3>}
                  <p className="text-sm text-neutral-700 mt-1">{n.content}</p>
                </div>
              ))}
            </article>
          </section>
        )}

        {/* OFFER LETTERS */}
        {activeTab === 'offers' && (
          <section className="space-y-6">
            <article className="rounded-2xl bg-white border border-black/10 p-6">
              <h2 className="text-lg font-bold mb-4 text-[#111111]">Create Offer Letter Draft</h2>
              <form onSubmit={handleCreateOffer} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <select
                  aria-label="Select employee for offer letter"
                  value={offerProfileId}
                  onChange={(e) => setOfferProfileId(e.target.value)}
                  className="rounded-xl border border-black/15 px-3 py-2 text-sm"
                  required
                >
                  <option value="">Select employee...</option>
                  {employees.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.name} ({e.employeeCode})
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={offerRoleTitle}
                  onChange={(e) => setOfferRoleTitle(e.target.value)}
                  placeholder="Role title"
                  className="rounded-xl border border-black/15 px-3 py-2 text-sm"
                  required
                />
                <input
                  type="text"
                  value={offerTeamName}
                  onChange={(e) => setOfferTeamName(e.target.value)}
                  placeholder="Team name"
                  className="rounded-xl border border-black/15 px-3 py-2 text-sm"
                  required
                />
                <select
                  aria-label="Employment type"
                  value={offerEmpType}
                  onChange={(e) => setOfferEmpType(e.target.value)}
                  className="rounded-xl border border-black/15 px-3 py-2 text-sm"
                >
                  <option value="FULL_TIME">FULL_TIME</option>
                  <option value="INTERNSHIP">INTERNSHIP</option>
                  <option value="CONTRACT">CONTRACT</option>
                </select>
                <input
                  aria-label="Joining date"
                  type="date"
                  value={offerJoiningDate}
                  onChange={(e) => setOfferJoiningDate(e.target.value)}
                  className="rounded-xl border border-black/15 px-3 py-2 text-sm"
                  required
                />
                <input
                  type="text"
                  value={offerCompensation}
                  onChange={(e) => setOfferCompensation(e.target.value)}
                  placeholder="Compensation (e.g. INR 6,00,000 p.a.)"
                  className="rounded-xl border border-black/15 px-3 py-2 text-sm"
                  required
                />
                <input
                  type="text"
                  value={offerLocation}
                  onChange={(e) => setOfferLocation(e.target.value)}
                  placeholder="Work location"
                  className="rounded-xl border border-black/15 px-3 py-2 text-sm"
                  required
                />
                <input
                  type="text"
                  value={offerSignatoryName}
                  onChange={(e) => setOfferSignatoryName(e.target.value)}
                  placeholder="Authorized signatory name"
                  className="rounded-xl border border-black/15 px-3 py-2 text-sm"
                  required
                />
                <input
                  type="text"
                  value={offerSignatoryTitle}
                  onChange={(e) => setOfferSignatoryTitle(e.target.value)}
                  placeholder="Signatory title"
                  className="rounded-xl border border-black/15 px-3 py-2 text-sm"
                  required
                />
                <button
                  type="submit"
                  className="md:col-span-3 w-fit rounded-xl bg-[#111111] text-white px-5 py-2.5 text-sm font-semibold"
                >
                  Create Offer Draft
                </button>
              </form>
            </article>

            <article className="space-y-3">
              {offers.map((o) => (
                <div key={o.id} className="rounded-2xl bg-white border border-black/10 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-mono text-neutral-600">{o.offerCode}</p>
                    <h3 className="font-bold text-[#111111]">
                      {o.candidateName} — {o.roleTitle} ({o.teamName})
                    </h3>
                    <p className="text-xs text-neutral-600">
                      Status: <span className="font-semibold">{o.status}</span> · Joining: {o.joiningDate}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleDownloadOfferPdf(o.id, o.offerCode)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-black/15 px-3 py-1.5 text-xs font-semibold"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>PDF</span>
                    </button>
                    {(o.status === 'DRAFT' || o.status === 'AWAITING_APPROVAL') && (
                      <button
                        type="button"
                        onClick={async () => {
                          await adminWorkforceApi.approveOffer(o.id);
                          showToast('Offer approved', 'success');
                          await loadAll();
                        }}
                        className="rounded-xl bg-[#111111] text-white px-3 py-1.5 text-xs font-semibold"
                      >
                        Approve
                      </button>
                    )}
                    {o.status === 'APPROVED' && (
                      <button
                        type="button"
                        onClick={async () => {
                          await adminWorkforceApi.issueOffer(o.id);
                          showToast('Offer issued to employee', 'success');
                          await loadAll();
                        }}
                        className="rounded-xl bg-[#FF9B36] text-[#111111] px-3 py-1.5 text-xs font-semibold"
                      >
                        Issue Offer
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </article>
          </section>
        )}
      </div>
    </main>
  );
}
