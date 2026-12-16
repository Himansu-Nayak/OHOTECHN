'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import {
  Briefcase,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Loader2,
  Lock,
  LogOut,
  MapPin,
  Send,
  StickyNote,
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
  TaskStatus,
  TaskView,
  employeeWorkforceApi,
} from '@/api/workforce';

type EmployeeTab = 'overview' | 'attendance' | 'tasks' | 'notes' | 'daily' | 'documents';

function formatIst(iso?: string | null): string {
  if (!iso) return '—';
  try {
    return new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Kolkata',
    }).format(new Date(iso)) + ' IST';
  } catch {
    return iso;
  }
}

export default function EmployeeWorkspacePage() {
  const { user, isLoading: authLoading, logout } = useAuth();
  const router = useRouter();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = React.useState<EmployeeTab>('overview');
  const [loading, setLoading] = React.useState(true);
  const [profile, setProfile] = React.useState<EmployeeView | null>(null);
  const [attendance, setAttendance] = React.useState<AttendanceView[]>([]);
  const [corrections, setCorrections] = React.useState<CorrectionView[]>([]);
  const [tasks, setTasks] = React.useState<TaskView[]>([]);
  const [notes, setNotes] = React.useState<EmployeeNote[]>([]);
  const [dailyUpdates, setDailyUpdates] = React.useState<DailyWorkUpdate[]>([]);
  const [offers, setOffers] = React.useState<OfferLetter[]>([]);

  // Forms state
  const [submittingTaskId, setSubmittingTaskId] = React.useState<number | null>(null);
  const [submitSummary, setSubmitSummary] = React.useState('');
  const [submitUrl, setSubmitUrl] = React.useState('');

  const [noteScope, setNoteScope] = React.useState<'PRIVATE_EMPLOYEE' | 'TASK_SHARED'>('PRIVATE_EMPLOYEE');
  const [noteTaskId, setNoteTaskId] = React.useState<string>('');
  const [noteTitle, setNoteTitle] = React.useState('');
  const [noteContent, setNoteContent] = React.useState('');

  const [dailyAccomplishments, setDailyAccomplishments] = React.useState('');
  const [dailyBlockers, setDailyBlockers] = React.useState('');
  const [dailyNextPlan, setDailyNextPlan] = React.useState('');
  const [dailyHours, setDailyHours] = React.useState('8');

  const [correctionSessionId, setCorrectionSessionId] = React.useState('');
  const [correctionTime, setCorrectionTime] = React.useState('');
  const [correctionReason, setCorrectionReason] = React.useState('');

  const [locationBusy, setLocationBusy] = React.useState(false);

  const loadAll = React.useCallback(async () => {
    setLoading(true);
    try {
      const [p, a, c, t, n, d, o] = await Promise.all([
        employeeWorkforceApi.getProfile().catch(() => null),
        employeeWorkforceApi.listAttendance().catch(() => []),
        employeeWorkforceApi.listCorrections().catch(() => []),
        employeeWorkforceApi.listTasks().catch(() => []),
        employeeWorkforceApi.listNotes().catch(() => []),
        employeeWorkforceApi.listDailyUpdates().catch(() => []),
        employeeWorkforceApi.listOffers().catch(() => []),
      ]);
      setProfile(p);
      setAttendance(a);
      setCorrections(c);
      setTasks(t);
      setNotes(n);
      setDailyUpdates(d);
      setOffers(o);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.replace('/login?redirect=/employee');
      return;
    }
    const allowed = ['ROLE_EMPLOYEE', 'ROLE_MANAGER', 'ROLE_ADMIN'].includes(user.role);
    if (!allowed) {
      router.replace('/dashboard');
      return;
    }
    loadAll();
  }, [authLoading, user, router, loadAll]);

  const captureBrowserLocation = (): Promise<{
    status: 'GRANTED' | 'DENIED' | 'UNAVAILABLE';
    latitude?: number;
    longitude?: number;
    accuracyMeters?: number;
  }> => {
    return new Promise((resolve) => {
      if (typeof navigator === 'undefined' || !navigator.geolocation) {
        resolve({ status: 'UNAVAILABLE' });
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) =>
          resolve({
            status: 'GRANTED',
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            accuracyMeters: pos.coords.accuracy,
          }),
        (err) => {
          resolve({ status: err.code === 1 ? 'DENIED' : 'UNAVAILABLE' });
        },
        { enableHighAccuracy: true, timeout: 8000 }
      );
    });
  };

  const handleRecordLoginLocation = async () => {
    setLocationBusy(true);
    try {
      const loc = await captureBrowserLocation();
      await employeeWorkforceApi.recordLoginLocation(loc);
      showToast(
        loc.status === 'GRANTED'
          ? 'Login location snapshot recorded'
          : `Location permission ${loc.status.toLowerCase()} — recorded honestly`,
        loc.status === 'GRANTED' ? 'success' : 'info'
      );
      await loadAll();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Unable to record location', 'error');
    } finally {
      setLocationBusy(false);
    }
  };

  const handleEmployeeLogout = async () => {
    setLocationBusy(true);
    try {
      const loc = await captureBrowserLocation();
      await employeeWorkforceApi.recordLogout(loc);
      showToast('Attendance logout recorded', 'success');
    } catch {
      // Proceed to sign out even if no open attendance session
    } finally {
      setLocationBusy(false);
      await logout();
      router.push('/login');
    }
  };

  const handleUpdateTaskStatus = async (taskId: number, status: TaskStatus) => {
    try {
      await employeeWorkforceApi.updateTaskStatus(taskId, { status });
      showToast(`Task updated to ${status}`, 'success');
      await loadAll();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Unable to update task', 'error');
    }
  };

  const handleSubmitTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!submittingTaskId || !submitSummary.trim()) return;
    try {
      await employeeWorkforceApi.submitTask(submittingTaskId, {
        summary: submitSummary.trim(),
        deliverableUrl: submitUrl.trim() || undefined,
      });
      showToast('Work submitted for administrator review', 'success');
      setSubmittingTaskId(null);
      setSubmitSummary('');
      setSubmitUrl('');
      await loadAll();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Submission failed', 'error');
    }
  };

  const handleCreateNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteContent.trim()) return;
    try {
      await employeeWorkforceApi.createNote({
        scope: noteScope,
        taskId: noteScope === 'TASK_SHARED' && noteTaskId ? Number(noteTaskId) : null,
        title: noteTitle.trim() || undefined,
        content: noteContent.trim(),
      });
      showToast('Note saved', 'success');
      setNoteTitle('');
      setNoteContent('');
      await loadAll();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Unable to save note', 'error');
    }
  };

  const handleSubmitDailyUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dailyAccomplishments.trim()) return;
    try {
      await employeeWorkforceApi.submitDailyUpdate({
        accomplishments: dailyAccomplishments.trim(),
        blockers: dailyBlockers.trim() || undefined,
        nextPlan: dailyNextPlan.trim() || undefined,
        hoursWorked: dailyHours ? Number(dailyHours) : undefined,
      });
      showToast('Daily work report submitted', 'success');
      setDailyAccomplishments('');
      setDailyBlockers('');
      setDailyNextPlan('');
      await loadAll();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Failed to submit daily report', 'error');
    }
  };

  const handleSubmitCorrection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!correctionSessionId || !correctionTime || !correctionReason.trim()) return;
    try {
      await employeeWorkforceApi.submitCorrection({
        attendanceSessionId: Number(correctionSessionId),
        requestedLogoutAt: new Date(correctionTime).toISOString(),
        reason: correctionReason.trim(),
      });
      showToast('Attendance correction request submitted', 'success');
      setCorrectionSessionId('');
      setCorrectionTime('');
      setCorrectionReason('');
      await loadAll();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Correction request failed', 'error');
    }
  };

  const handleDownloadOfferPdf = async (offerId: number, code: string) => {
    try {
      const blob = await employeeWorkforceApi.downloadOfferPdf(offerId);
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

  const handleRespondOffer = async (offerId: number, accepted: boolean) => {
    try {
      await employeeWorkforceApi.respondOffer(offerId, { accepted });
      showToast(accepted ? 'Offer letter accepted' : 'Offer letter declined', 'success');
      await loadAll();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Failed to respond to offer', 'error');
    }
  };

  if (authLoading || loading) {
    return (
      <main className="min-h-screen bg-[#111111] text-white flex items-center justify-center pt-24">
        <Loader2 className="h-7 w-7 animate-spin text-[#FF9B36]" />
      </main>
    );
  }

  const activeSession = attendance.find((a) => a.status === 'ACTIVE');
  const pendingTasks = tasks.filter((t) => !['APPROVED', 'COMPLETED', 'CANCELLED'].includes(t.status));

  return (
    <main className="min-h-screen bg-[#F8F6F2] text-[#111111] pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Banner */}
        <section className="rounded-2xl bg-[#111111] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border border-black/10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9B36]">
              OHO TECH · Employee Workspace
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold mt-1">
              Welcome, {profile?.name || user?.name}
            </h1>
            <p className="text-sm text-[#C5BDB2] mt-1">
              {profile
                ? `${profile.designation || 'Team Member'} · ${profile.teamName || 'Unassigned Team'} · Code ${profile.employeeCode}`
                : 'COGNISOFTO TECHNOLOGIES PRIVATE LIMITED'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleRecordLoginLocation}
              disabled={locationBusy}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 px-4 py-2.5 text-sm font-medium text-white transition-colors"
            >
              <MapPin className="h-4 w-4 text-[#FF9B36]" />
              <span>Share Login Location</span>
            </button>
            <button
              type="button"
              onClick={handleEmployeeLogout}
              disabled={locationBusy}
              className="inline-flex items-center gap-2 rounded-xl bg-[#FF9B36] hover:bg-[#f08b24] px-4 py-2.5 text-sm font-semibold text-[#111111] transition-colors"
            >
              <LogOut className="h-4 w-4" />
              <span>Clock Out & Sign Out</span>
            </button>
          </div>
        </section>

        {/* Navigation Tabs */}
        <nav aria-label="Employee workspace sections" className="flex flex-wrap gap-2">
          {(
            [
              { id: 'overview', label: 'Overview', icon: Briefcase },
              { id: 'attendance', label: 'Attendance & Location', icon: Clock },
              { id: 'tasks', label: `My Work (${pendingTasks.length})`, icon: CheckCircle2 },
              { id: 'notes', label: 'My Notes', icon: StickyNote },
              { id: 'daily', label: 'Daily Reports', icon: Send },
              { id: 'documents', label: `My Documents (${offers.length})`, icon: FileText },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-[#111111] text-white'
                    : 'bg-white text-[#111111] border border-black/10 hover:bg-black/5'
                }`}
              >
                <Icon className="h-4 w-4 text-[#FF9B36]" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* OVERVIEW */}
        {activeTab === 'overview' && (
          <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <article className="rounded-2xl bg-white border border-black/10 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-600">Session Status</p>
              <p className="text-xl font-bold mt-2">{activeSession ? 'ACTIVE' : 'CLOCKED OUT'}</p>
              <p className="text-xs text-neutral-600 mt-1">
                {activeSession ? `Since ${formatIst(activeSession.loginAt)}` : 'No active attendance session'}
              </p>
            </article>
            <article className="rounded-2xl bg-white border border-black/10 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-600">Assigned Tasks</p>
              <p className="text-xl font-bold mt-2">{tasks.length}</p>
              <p className="text-xs text-neutral-600 mt-1">{pendingTasks.length} open / active</p>
            </article>
            <article className="rounded-2xl bg-white border border-black/10 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-600">Team Assignment</p>
              <p className="text-xl font-bold mt-2 flex items-center gap-2">
                <Users className="h-5 w-5 text-[#FF9B36]" />
                <span>{profile?.teamName || 'Unassigned'}</span>
              </p>
              <p className="text-xs text-neutral-600 mt-1">{profile?.designation || 'Employee'}</p>
            </article>
            <article className="rounded-2xl bg-white border border-black/10 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-600">Offer Documents</p>
              <p className="text-xl font-bold mt-2">{offers.length}</p>
              <p className="text-xs text-neutral-600 mt-1">
                {offers[0] ? `Latest: ${offers[0].status}` : 'No issued offers'}
              </p>
            </article>
          </section>
        )}

        {/* ATTENDANCE */}
        {activeTab === 'attendance' && (
          <section className="space-y-6">
            <div className="rounded-2xl border border-[#FF9B36]/40 bg-[#FFF8EF] p-4 text-xs text-[#4A4640]">
              <p className="font-semibold text-[#111111]">Location Privacy Notice</p>
              <p className="mt-1">
                OHO TECH requests your browser location only as a one-time snapshot when you clock in or clock out.
                No continuous background tracking is performed, and denying location permission never blocks your login or logout.
              </p>
            </div>
            <article className="rounded-2xl bg-white border border-black/10 p-6 overflow-x-auto">
              <h2 className="text-lg font-bold mb-4 text-[#111111]">My Attendance & Location Snapshots (IST)</h2>
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-black/10 text-xs uppercase text-neutral-600">
                    <th className="py-2 pr-4">ID</th>
                    <th className="py-2 pr-4">Login At</th>
                    <th className="py-2 pr-4">Logout At</th>
                    <th className="py-2 pr-4">Duration</th>
                    <th className="py-2 pr-4">Status / Reason</th>
                    <th className="py-2 pr-4">Login Location</th>
                    <th className="py-2">Logout Location</th>
                  </tr>
                </thead>
                <tbody>
                  {attendance.map((row) => (
                    <tr key={row.id} className="border-b border-black/5">
                      <td className="py-3 pr-4 font-mono text-xs">#{row.id}</td>
                      <td className="py-3 pr-4">{formatIst(row.loginAt)}</td>
                      <td className="py-3 pr-4">{formatIst(row.logoutAt)}</td>
                      <td className="py-3 pr-4 text-xs">
                        {row.durationSeconds != null
                          ? `${Math.floor(row.durationSeconds / 60)}m ${row.durationSeconds % 60}s`
                          : '—'}
                      </td>
                      <td className="py-3 pr-4">
                        <span className="font-semibold">{row.status}</span>
                        {row.logoutReason ? ` (${row.logoutReason})` : ''}
                      </td>
                      <td className="py-3 pr-4 text-xs">
                        {row.loginLocationStatus}
                        {row.loginLatitude != null && row.loginLongitude != null
                          ? ` (${row.loginLatitude.toFixed(4)}, ${row.loginLongitude.toFixed(4)})`
                          : ''}
                      </td>
                      <td className="py-3 text-xs">
                        {row.logoutLocationStatus}
                        {row.logoutLatitude != null && row.logoutLongitude != null
                          ? ` (${row.logoutLatitude.toFixed(4)}, ${row.logoutLongitude.toFixed(4)})`
                          : ''}
                      </td>
                    </tr>
                  ))}
                  {attendance.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-6 text-center text-neutral-600">
                        No attendance records yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </article>

            <article className="rounded-2xl bg-white border border-black/10 p-6">
              <h3 className="text-base font-bold mb-3 text-[#111111]">Request Attendance Logout Correction</h3>
              <form onSubmit={handleSubmitCorrection} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="number"
                  value={correctionSessionId}
                  onChange={(e) => setCorrectionSessionId(e.target.value)}
                  placeholder="Attendance Session ID (e.g. 1)"
                  className="rounded-xl border border-black/15 px-3 py-2 text-sm"
                  required
                />
                <input
                  aria-label="Correction requested logout time"
                  type="datetime-local"
                  value={correctionTime}
                  onChange={(e) => setCorrectionTime(e.target.value)}
                  className="rounded-xl border border-black/15 px-3 py-2 text-sm"
                  required
                />
                <input
                  type="text"
                  value={correctionReason}
                  onChange={(e) => setCorrectionReason(e.target.value)}
                  placeholder="Reason for correction"
                  className="rounded-xl border border-black/15 px-3 py-2 text-sm"
                  required
                />
                <button
                  type="submit"
                  className="md:col-span-3 w-fit rounded-xl bg-[#111111] text-white px-5 py-2.5 text-sm font-semibold hover:bg-neutral-800"
                >
                  Submit Correction Request
                </button>
              </form>
              {corrections.length > 0 && (
                <ul className="mt-4 space-y-2 text-sm">
                  {corrections.map((c) => (
                    <li key={c.id} className="rounded-xl bg-[#F8F6F2] p-3 flex justify-between">
                      <span>
                        Session #{c.attendanceSessionId} → {formatIst(c.requestedLogoutAt)} ({c.reason})
                      </span>
                      <span className="font-semibold">{c.status}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          </section>
        )}

        {/* TASKS */}
        {activeTab === 'tasks' && (
          <section className="space-y-4">
            {tasks.map((task) => (
              <article key={task.id} className="rounded-2xl bg-white border border-black/10 p-6 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-neutral-600">#{task.id}</span>
                      <span className="text-xs font-semibold uppercase px-2 py-0.5 rounded bg-[#FF9B36]/20 text-[#111111]">
                        {task.priority}
                      </span>
                      <span className="text-xs font-semibold uppercase px-2 py-0.5 rounded bg-neutral-100">
                        {task.status}
                      </span>
                      {task.overdue && (
                        <span className="text-xs font-semibold uppercase px-2 py-0.5 rounded bg-red-100 text-red-700">
                          OVERDUE
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold mt-1 text-[#111111]">{task.title}</h3>
                    {task.description && <p className="text-sm text-neutral-600 mt-1">{task.description}</p>}
                    <p className="text-xs text-neutral-600 mt-1">
                      Due: {formatIst(task.dueAt)} · Team: {task.teamName || 'General'}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {task.status === 'ASSIGNED' && (
                      <button
                        type="button"
                        onClick={() => handleUpdateTaskStatus(task.id, 'ACKNOWLEDGED')}
                        className="rounded-xl border border-black/15 px-3 py-1.5 text-xs font-semibold hover:bg-black/5"
                      >
                        Acknowledge
                      </button>
                    )}
                    {['ASSIGNED', 'ACKNOWLEDGED', 'CHANGES_REQUESTED', 'BLOCKED'].includes(task.status) && (
                      <button
                        type="button"
                        onClick={() => handleUpdateTaskStatus(task.id, 'IN_PROGRESS')}
                        className="rounded-xl border border-black/15 px-3 py-1.5 text-xs font-semibold hover:bg-black/5"
                      >
                        Start Work
                      </button>
                    )}
                    {['IN_PROGRESS', 'ACKNOWLEDGED', 'CHANGES_REQUESTED'].includes(task.status) && (
                      <button
                        type="button"
                        onClick={() => setSubmittingTaskId(task.id)}
                        className="rounded-xl bg-[#FF9B36] px-3 py-1.5 text-xs font-semibold text-[#111111] hover:bg-[#f08b24]"
                      >
                        Submit for Approval
                      </button>
                    )}
                  </div>
                </div>

                {submittingTaskId === task.id && (
                  <form onSubmit={handleSubmitTask} className="rounded-xl bg-[#F8F6F2] p-4 space-y-3">
                    <textarea
                      value={submitSummary}
                      onChange={(e) => setSubmitSummary(e.target.value)}
                      placeholder="Summarize completed deliverables and work..."
                      rows={3}
                      className="w-full rounded-xl border border-black/15 bg-white p-3 text-sm"
                      required
                    />
                    <input
                      type="url"
                      value={submitUrl}
                      onChange={(e) => setSubmitUrl(e.target.value)}
                      placeholder="Deliverable URL (optional)"
                      className="w-full rounded-xl border border-black/15 bg-white px-3 py-2 text-sm"
                    />
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="rounded-xl bg-[#111111] text-white px-4 py-2 text-xs font-semibold"
                      >
                        Send Submission
                      </button>
                      <button
                        type="button"
                        onClick={() => setSubmittingTaskId(null)}
                        className="rounded-xl border border-black/15 px-4 py-2 text-xs font-semibold"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </article>
            ))}
            {tasks.length === 0 && (
              <p className="rounded-2xl bg-white border border-black/10 p-8 text-center text-neutral-600">
                No tasks assigned yet.
              </p>
            )}
          </section>
        )}

        {/* NOTES */}
        {activeTab === 'notes' && (
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <article className="rounded-2xl bg-white border border-black/10 p-6">
              <h2 className="text-lg font-bold mb-1 text-[#111111]">Create Note</h2>
              <p className="text-xs text-neutral-600 mb-4 flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-[#FF9B36]" />
                <span>Private employee notes are strictly visible only to you.</span>
              </p>
              <form onSubmit={handleCreateNote} className="space-y-3">
                <select
                  aria-label="Note visibility scope"
                  value={noteScope}
                  onChange={(e) => setNoteScope(e.target.value as 'PRIVATE_EMPLOYEE' | 'TASK_SHARED')}
                  className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
                >
                  <option value="PRIVATE_EMPLOYEE">PRIVATE_EMPLOYEE (Only Me)</option>
                  <option value="TASK_SHARED">TASK_SHARED (Shared with Task Admin)</option>
                </select>
                {noteScope === 'TASK_SHARED' && (
                  <select
                    aria-label="Select task for shared note"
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
                  placeholder="Note title (optional)"
                  className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
                />
                <textarea
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  placeholder="Write your note..."
                  rows={4}
                  className="w-full rounded-xl border border-black/15 p-3 text-sm"
                  required
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#111111] text-white py-2.5 text-sm font-semibold"
                >
                  Save Note
                </button>
              </form>
            </article>

            <article className="lg:col-span-2 space-y-3">
              {notes.map((n) => (
                <div key={n.id} className="rounded-2xl bg-white border border-black/10 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase px-2 py-0.5 rounded bg-[#F8F6F2] border border-black/10">
                      {n.scope}
                    </span>
                    <span className="text-xs text-neutral-600">{formatIst(n.updatedAt)}</span>
                  </div>
                  {n.title && <h3 className="font-bold mt-2 text-[#111111]">{n.title}</h3>}
                  <p className="text-sm text-neutral-700 mt-1 whitespace-pre-wrap">{n.content}</p>
                </div>
              ))}
              {notes.length === 0 && (
                <p className="rounded-2xl bg-white border border-black/10 p-8 text-center text-neutral-600">
                  No notes yet.
                </p>
              )}
            </article>
          </section>
        )}

        {/* DAILY REPORTS */}
        {activeTab === 'daily' && (
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <article className="rounded-2xl bg-white border border-black/10 p-6">
              <h2 className="text-lg font-bold mb-4 text-[#111111]">Submit Daily Work Update</h2>
              <form onSubmit={handleSubmitDailyUpdate} className="space-y-3">
                <textarea
                  value={dailyAccomplishments}
                  onChange={(e) => setDailyAccomplishments(e.target.value)}
                  placeholder="What did you accomplish today?"
                  rows={3}
                  className="w-full rounded-xl border border-black/15 p-3 text-sm"
                  required
                />
                <input
                  type="text"
                  value={dailyBlockers}
                  onChange={(e) => setDailyBlockers(e.target.value)}
                  placeholder="Blockers (optional)"
                  className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  value={dailyNextPlan}
                  onChange={(e) => setDailyNextPlan(e.target.value)}
                  placeholder="Next plan (optional)"
                  className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  step="0.5"
                  value={dailyHours}
                  onChange={(e) => setDailyHours(e.target.value)}
                  placeholder="Hours worked"
                  className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#111111] text-white py-2.5 text-sm font-semibold"
                >
                  Submit Daily Update
                </button>
              </form>
            </article>

            <article className="lg:col-span-2 space-y-3">
              {dailyUpdates.map((u) => (
                <div key={u.id} className="rounded-2xl bg-white border border-black/10 p-5 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold">{u.reportDate}</span>
                    <span className="text-xs text-neutral-600">{u.hoursWorked ?? '-'} hrs</span>
                  </div>
                  <p className="text-sm text-neutral-800">{u.accomplishments}</p>
                  {u.blockers && <p className="text-xs text-amber-800">Blockers: {u.blockers}</p>}
                  {u.adminReviewComment && (
                    <p className="text-xs rounded-lg bg-emerald-50 border border-emerald-200 p-2 text-emerald-900">
                      Admin Review: {u.adminReviewComment}
                    </p>
                  )}
                </div>
              ))}
            </article>
          </section>
        )}

        {/* DOCUMENTS (OFFER LETTERS) */}
        {activeTab === 'documents' && (
          <section className="space-y-4">
            {offers.map((o) => (
              <article key={o.id} className="rounded-2xl bg-white border border-black/10 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-neutral-600">{o.offerCode}</p>
                  <h3 className="text-lg font-bold text-[#111111]">
                    {o.roleTitle} — {o.teamName}
                  </h3>
                  <p className="text-sm text-neutral-600">
                    {o.employmentType} · Joining {o.joiningDate} · {o.workLocation}
                  </p>
                  <p className="text-xs font-semibold mt-1">Status: {o.status}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleDownloadOfferPdf(o.id, o.offerCode)}
                    className="inline-flex items-center gap-2 rounded-xl border border-black/15 px-4 py-2 text-sm font-semibold hover:bg-black/5"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download PDF</span>
                  </button>
                  {o.status === 'ISSUED' && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleRespondOffer(o.id, true)}
                        className="rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 text-sm font-semibold"
                      >
                        Accept Offer
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRespondOffer(o.id, false)}
                        className="rounded-xl border border-red-300 text-red-700 px-4 py-2 text-sm font-semibold hover:bg-red-50"
                      >
                        Decline
                      </button>
                    </>
                  )}
                </div>
              </article>
            ))}
            {offers.length === 0 && (
              <p className="rounded-2xl bg-white border border-black/10 p-8 text-center text-neutral-600">
                No issued offer letters available yet.
              </p>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
