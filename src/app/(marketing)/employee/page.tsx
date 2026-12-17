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
  Menu,
  Send,
  StickyNote,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { DashboardShell } from '@/components/dashboard/V15DashboardPrimitives';
import {
  AttendanceView,
  CorrectionView,
  DailyWorkUpdate,
  EmployeeNote,
  EmployeeView,
  OfferLetter,
  SubmissionView,
  TaskStatus,
  TaskView,
  employeeWorkforceApi,
} from '@/api/workforce';

type EmployeeTab = 'overview' | 'attendance' | 'tasks' | 'notes' | 'daily' | 'documents';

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

export default function EmployeeWorkspacePage() {
  const { user, isLoading: authLoading, logout } = useAuth();
  const router = useRouter();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = React.useState<EmployeeTab>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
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
  const [taskSubmissionsMap, setTaskSubmissionsMap] = React.useState<Record<number, SubmissionView[]>>({});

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

  const [taskFilter, setTaskFilter] = React.useState<'ALL' | 'OPEN' | 'SUBMITTED' | 'APPROVED' | 'CHANGES_REQUESTED'>('ALL');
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
    const allowed = ['ROLE_EMPLOYEE', 'EMPLOYEE', 'ROLE_MANAGER', 'MANAGER', 'ROLE_ADMIN', 'ADMIN'].includes(user.role);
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

  if (authLoading || loading || !user) {
    return (
      <div className="min-h-screen bg-[#08090b] flex items-center justify-center text-xs text-slate-300 font-sans">
        <div className="flex items-center gap-2 bg-[#111216] px-4 py-3 rounded-xl border border-white/10">
          <Loader2 className="h-4 w-4 animate-spin text-[#FF9B36]" />
          <span>Loading Employee Workspace...</span>
        </div>
      </div>
    );
  }

  const activeSession = attendance.find((a) => a.status === 'ACTIVE');
  const pendingTasks = tasks.filter((t) => !['APPROVED', 'COMPLETED', 'CANCELLED'].includes(t.status));

  const navItems: { id: EmployeeTab; label: string; icon: React.ComponentType<{ className?: string }>; count?: number }[] = [
    { id: 'overview', label: 'Overview', icon: Briefcase },
    { id: 'attendance', label: 'Attendance & Location', icon: Clock },
    { id: 'tasks', label: 'My Work', icon: CheckCircle2, count: pendingTasks.length },
    { id: 'notes', label: 'My Notes', icon: StickyNote },
    { id: 'daily', label: 'Daily Reports', icon: Send },
    { id: 'documents', label: 'My Documents', icon: FileText, count: offers.length },
  ];

  const inputCls =
    'rounded-xl border border-white/15 bg-[#08090b] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-400 focus:border-[#FF9B36] focus:outline-none';
  const cardCls = 'rounded-2xl bg-[#111216] border border-white/10 p-6';

  return (
    <DashboardShell className="flex flex-col font-sans bg-[#08090b] text-slate-100 min-h-screen">
      {/* Employee Top Header (No Product / Marketing Nav) */}
      <header className="sticky top-0 z-30 h-16 border-b border-white/10 bg-[#111216]/95 backdrop-blur-xl px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open employee navigation menu"
            className="lg:hidden p-2 rounded-lg bg-[#161820] border border-white/10 text-slate-200"
          >
            <Menu className="h-4 w-4" />
          </button>
          <img src="/OHO_TECH_LOGO.png" alt="OHO TECH Logo" className="h-8 w-auto object-contain shrink-0" />
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-widest text-[#FF9B36] font-semibold">
              OHO TECH · Employee Workspace
            </p>
            <h1 className="text-sm sm:text-base font-bold text-white truncate">
              Welcome, {profile?.name || user.name}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleRecordLoginLocation}
            disabled={locationBusy}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#161820] hover:bg-white/10 px-3 py-1.5 text-xs font-semibold text-slate-200"
          >
            <MapPin className="h-3.5 w-3.5 text-[#FF9B36]" />
            <span>Share Login Location</span>
          </button>
          <button
            type="button"
            onClick={handleEmployeeLogout}
            disabled={locationBusy}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF9B36] hover:bg-[#f08b24] px-3 py-1.5 text-xs font-semibold text-[#111111]"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Clock Out & Sign Out</span>
          </button>
        </div>
      </header>

      <div className="flex-1 flex w-full max-w-[1920px] mx-auto relative">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-white/10 bg-[#0d0f14] p-4 gap-1.5">
          <div className="px-3 py-2 mb-2 rounded-xl bg-[#111216] border border-white/10">
            <p className="text-xs font-bold text-white truncate">{profile?.name || user.name}</p>
            <p className="text-[11px] text-slate-400 truncate">
              {profile ? `${profile.designation || 'Team Member'} · ${profile.teamName || 'Unassigned'}` : user.email}
            </p>
          </div>
          <nav aria-label="Employee workspace sections" className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#FF9B36] text-[#111111]'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className={`h-4 w-4 ${active ? 'text-[#111111]' : 'text-[#FF9B36]'}`} />
                    <span>{item.label}</span>
                  </span>
                  {item.count !== undefined && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        active ? 'bg-[#111111]/15 text-[#111111]' : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div className="fixed inset-0 bg-black/70" onClick={() => setMobileMenuOpen(false)} />
            <div className="relative z-10 w-72 max-w-[85vw] bg-[#0d0f14] border-r border-white/10 p-4 flex flex-col gap-2">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-sm font-bold text-white">Employee Menu</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-1.5 rounded-lg bg-white/5 text-slate-300"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold ${
                      active ? 'bg-[#FF9B36] text-[#111111]' : 'text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </span>
                    {item.count !== undefined && <span>{item.count}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Central Viewport */}
        <div className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 space-y-6">
          <div className="sm:hidden">
            <button
              type="button"
              onClick={handleRecordLoginLocation}
              disabled={locationBusy}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#111216] px-4 py-2.5 text-xs font-semibold text-slate-200"
            >
              <MapPin className="h-4 w-4 text-[#FF9B36]" />
              <span>Share Login Location</span>
            </button>
          </div>

          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <section className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <article className={cardCls}>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Session Status</p>
                  <p className="text-xl font-bold text-white mt-2">{activeSession ? 'ACTIVE' : 'CLOCKED OUT'}</p>
                  <p className="text-xs text-slate-400 mt-1">
                    {activeSession ? `Since ${formatIst(activeSession.loginAt)}` : 'No active attendance session'}
                  </p>
                </article>
                <article className={cardCls}>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Assigned Tasks</p>
                  <p className="text-xl font-bold text-white mt-2">{tasks.length}</p>
                  <p className="text-xs text-slate-400 mt-1">{pendingTasks.length} open / active</p>
                </article>
                <article className={cardCls}>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Team Assignment</p>
                  <p className="text-xl font-bold text-white mt-2 flex items-center gap-2">
                    <Users className="h-5 w-5 text-[#FF9B36]" />
                    <span>{profile?.teamName || 'Unassigned'}</span>
                  </p>
                  <p className="text-xs text-slate-400 mt-1">{profile?.designation || 'Employee'}</p>
                </article>
                <article className={cardCls}>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Offer Documents</p>
                  <p className="text-xl font-bold text-white mt-2">{offers.length}</p>
                  <p className="text-xs text-slate-400 mt-1">
                    {offers[0] ? `Latest: ${offers[0].status}` : 'No issued offers'}
                  </p>
                </article>
              </div>

              <article className={cardCls}>
                <h2 className="text-base font-bold text-white mb-4">My Work Breakdown (Live Status)</h2>
                {tasks.length === 0 ? (
                  <p className="text-xs text-slate-400">No tasks assigned yet.</p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="rounded-xl bg-[#08090b] border border-white/10 p-3">
                      <p className="text-[11px] uppercase text-slate-400">Pending / Open</p>
                      <p className="text-lg font-bold text-white mt-1">{pendingTasks.length}</p>
                    </div>
                    <div className="rounded-xl bg-[#08090b] border border-white/10 p-3">
                      <p className="text-[11px] uppercase text-slate-400">Submitted</p>
                      <p className="text-lg font-bold text-[#FF9B36] mt-1">{tasks.filter((t) => t.status === 'SUBMITTED').length}</p>
                    </div>
                    <div className="rounded-xl bg-[#08090b] border border-white/10 p-3">
                      <p className="text-[11px] uppercase text-slate-400">Approved</p>
                      <p className="text-lg font-bold text-emerald-400 mt-1">{tasks.filter((t) => t.status === 'APPROVED' || t.status === 'COMPLETED').length}</p>
                    </div>
                    <div className="rounded-xl bg-[#08090b] border border-white/10 p-3">
                      <p className="text-[11px] uppercase text-slate-400">Needs Changes</p>
                      <p className="text-lg font-bold text-amber-300 mt-1">{tasks.filter((t) => t.status === 'CHANGES_REQUESTED').length}</p>
                    </div>
                  </div>
                )}
              </article>
            </section>
          )}

          {/* ATTENDANCE */}
          {activeTab === 'attendance' && (
            <section className="space-y-6">
              <div className="rounded-2xl border border-[#FF9B36]/40 bg-[#FF9B36]/10 p-4 text-xs text-slate-200">
                <p className="font-semibold text-[#FF9B36]">Location Privacy Notice</p>
                <p className="mt-1">
                  OHO TECH requests your browser location only as a one-time snapshot when you clock in or clock out.
                  No continuous background tracking is performed, and denying location permission never blocks your login or logout.
                </p>
              </div>
              <article className={`${cardCls} overflow-x-auto`}>
                <h2 className="text-lg font-bold text-white mb-4">My Attendance & Location Snapshots (IST)</h2>
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-xs uppercase text-slate-400">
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
                      <tr key={row.id} className="border-b border-white/5">
                        <td className="py-3 pr-4 font-mono text-xs text-slate-400">#{row.id}</td>
                        <td className="py-3 pr-4 text-slate-300">{formatIst(row.loginAt)}</td>
                        <td className="py-3 pr-4 text-slate-300">{formatIst(row.logoutAt)}</td>
                        <td className="py-3 pr-4 text-xs text-slate-300">
                          {row.durationSeconds != null
                            ? `${Math.floor(row.durationSeconds / 60)}m ${row.durationSeconds % 60}s`
                            : '—'}
                        </td>
                        <td className="py-3 pr-4">
                          <span className="font-semibold text-[#FF9B36]">{row.status}</span>
                          {row.logoutReason ? ` (${row.logoutReason})` : ''}
                        </td>
                        <td className="py-3 pr-4 text-xs text-slate-300">
                          {row.loginLocationStatus}
                          {row.loginLatitude != null && row.loginLongitude != null
                            ? ` (${row.loginLatitude.toFixed(4)}, ${row.loginLongitude.toFixed(4)})`
                            : ''}
                        </td>
                        <td className="py-3 text-xs text-slate-300">
                          {row.logoutLocationStatus}
                          {row.logoutLatitude != null && row.logoutLongitude != null
                            ? ` (${row.logoutLatitude.toFixed(4)}, ${row.logoutLongitude.toFixed(4)})`
                            : ''}
                        </td>
                      </tr>
                    ))}
                    {attendance.length === 0 && (
                      <tr>
                        <td colSpan={7} className="py-6 text-center text-slate-400">
                          No attendance records yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </article>

              <article className={cardCls}>
                <h3 className="text-base font-bold text-white mb-3">Request Attendance Logout Correction</h3>
                <form onSubmit={handleSubmitCorrection} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="number"
                    value={correctionSessionId}
                    onChange={(e) => setCorrectionSessionId(e.target.value)}
                    placeholder="Attendance Session ID (e.g. 1)"
                    className={inputCls}
                    required
                  />
                  <input
                    aria-label="Correction requested logout time"
                    type="datetime-local"
                    value={correctionTime}
                    onChange={(e) => setCorrectionTime(e.target.value)}
                    className={inputCls}
                    required
                  />
                  <input
                    type="text"
                    value={correctionReason}
                    onChange={(e) => setCorrectionReason(e.target.value)}
                    placeholder="Reason for correction"
                    className={inputCls}
                    required
                  />
                  <button
                    type="submit"
                    className="md:col-span-3 w-fit rounded-xl bg-[#FF9B36] text-[#111111] px-5 py-2.5 text-sm font-semibold hover:bg-[#f08b24]"
                  >
                    Submit Correction Request
                  </button>
                </form>
                {corrections.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm">
                    {corrections.map((c) => (
                      <li key={c.id} className="rounded-xl bg-[#08090b] border border-white/10 p-3 flex justify-between text-slate-300">
                        <span>
                          Session #{c.attendanceSessionId} → {formatIst(c.requestedLogoutAt)} ({c.reason})
                        </span>
                        <span className="font-semibold text-[#FF9B36]">{c.status}</span>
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
              <div className="flex flex-wrap gap-2">
                {(['ALL', 'OPEN', 'SUBMITTED', 'APPROVED', 'CHANGES_REQUESTED'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setTaskFilter(f)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                      taskFilter === f
                        ? 'bg-[#FF9B36] text-[#111111]'
                        : 'bg-[#111216] border border-white/10 text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    {f.replace('_', ' ')}
                  </button>
                ))}
              </div>
              {tasks
                .filter((t) => {
                  if (taskFilter === 'ALL') return true;
                  if (taskFilter === 'OPEN') return ['ASSIGNED', 'ACKNOWLEDGED', 'IN_PROGRESS', 'BLOCKED'].includes(t.status);
                  return t.status === taskFilter;
                })
                .map((task) => (
                <article key={task.id} className={`${cardCls} space-y-3`}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-slate-400">#{task.id}</span>
                        <span className="text-xs font-semibold uppercase px-2 py-0.5 rounded bg-[#FF9B36]/20 text-[#FF9B36]">
                          {task.priority}
                        </span>
                        <span className="text-xs font-semibold uppercase px-2 py-0.5 rounded bg-white/10 text-slate-200">
                          {task.status}
                        </span>
                        {task.overdue && (
                          <span className="text-xs font-semibold uppercase px-2 py-0.5 rounded bg-red-500/20 text-red-300">
                            OVERDUE
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-white mt-1">{task.title}</h3>
                      {task.description && <p className="text-sm text-slate-300 mt-1">{task.description}</p>}
                      <p className="text-xs text-slate-400 mt-1">
                        Due: {formatIst(task.dueAt)} · Team: {task.teamName || 'General'}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {task.status === 'ASSIGNED' && (
                        <button
                          type="button"
                          onClick={() => handleUpdateTaskStatus(task.id, 'ACKNOWLEDGED')}
                          className="rounded-xl border border-white/15 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10"
                        >
                          Acknowledge
                        </button>
                      )}
                      {['ASSIGNED', 'ACKNOWLEDGED', 'CHANGES_REQUESTED', 'BLOCKED'].includes(task.status) && (
                        <button
                          type="button"
                          onClick={() => handleUpdateTaskStatus(task.id, 'IN_PROGRESS')}
                          className="rounded-xl border border-white/15 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10"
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
                          {task.status === 'CHANGES_REQUESTED' ? 'Resubmit Work' : 'Submit for Approval'}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={async () => {
                          if (taskSubmissionsMap[task.id]) {
                            setTaskSubmissionsMap((prev) => {
                              const next = { ...prev };
                              delete next[task.id];
                              return next;
                            });
                            return;
                          }
                          const list = await employeeWorkforceApi.listTaskSubmissions(task.id).catch(() => []);
                          setTaskSubmissionsMap((prev) => ({ ...prev, [task.id]: list }));
                        }}
                        className="rounded-xl border border-white/15 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10"
                      >
                        {taskSubmissionsMap[task.id] ? 'Hide Feedback' : 'View Feedback'}
                      </button>
                    </div>
                  </div>

                  {taskSubmissionsMap[task.id] && (
                    <div className="rounded-xl bg-[#08090b] border border-white/10 p-4 space-y-2">
                      <p className="text-xs font-semibold uppercase text-slate-400">Submission & Review History</p>
                      {taskSubmissionsMap[task.id].length === 0 ? (
                        <p className="text-xs text-slate-400">No submissions recorded yet.</p>
                      ) : (
                        taskSubmissionsMap[task.id].map((sub) => (
                          <div key={sub.id} className="border-t border-white/5 pt-2 text-xs space-y-1">
                            <div className="flex justify-between">
                              <span className="font-semibold text-[#FF9B36]">{sub.status}</span>
                              <span className="text-slate-400">{formatIst(sub.createdAt)}</span>
                            </div>
                            <p className="text-slate-200">{sub.summary}</p>
                            {sub.reviewComment && (
                              <p className="text-amber-300">Admin Feedback: {sub.reviewComment}</p>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  )}

                  {submittingTaskId === task.id && (
                    <form onSubmit={handleSubmitTask} className="rounded-xl bg-[#08090b] border border-white/10 p-4 space-y-3">
                      <textarea
                        value={submitSummary}
                        onChange={(e) => setSubmitSummary(e.target.value)}
                        placeholder="Summarize completed deliverables and work..."
                        rows={3}
                        className={`w-full ${inputCls}`}
                        required
                      />
                      <input
                        type="url"
                        value={submitUrl}
                        onChange={(e) => setSubmitUrl(e.target.value)}
                        placeholder="Deliverable URL (optional)"
                        className={`w-full ${inputCls}`}
                      />
                      <div className="flex gap-2">
                        <button
                          type="submit"
                          className="rounded-xl bg-[#FF9B36] text-[#111111] px-4 py-2 text-xs font-semibold"
                        >
                          Send Submission
                        </button>
                        <button
                          type="button"
                          onClick={() => setSubmittingTaskId(null)}
                          className="rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-slate-200"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </article>
              ))}
              {tasks.length === 0 && (
                <p className={`${cardCls} text-center text-slate-400`}>No tasks assigned yet.</p>
              )}
            </section>
          )}

          {/* NOTES */}
          {activeTab === 'notes' && (
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <article className={cardCls}>
                <h2 className="text-lg font-bold text-white mb-1">Create Note</h2>
                <p className="text-xs text-slate-400 mb-4 flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-[#FF9B36]" />
                  <span>Private employee notes are strictly visible only to you.</span>
                </p>
                <form onSubmit={handleCreateNote} className="space-y-3">
                  <select
                    aria-label="Note visibility scope"
                    value={noteScope}
                    onChange={(e) => setNoteScope(e.target.value as 'PRIVATE_EMPLOYEE' | 'TASK_SHARED')}
                    className={`w-full ${inputCls}`}
                  >
                    <option value="PRIVATE_EMPLOYEE">PRIVATE_EMPLOYEE (Only Me)</option>
                    <option value="TASK_SHARED">TASK_SHARED (Shared with Task Admin)</option>
                  </select>
                  {noteScope === 'TASK_SHARED' && (
                    <select
                      aria-label="Select task for shared note"
                      value={noteTaskId}
                      onChange={(e) => setNoteTaskId(e.target.value)}
                      className={`w-full ${inputCls}`}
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
                    className={`w-full ${inputCls}`}
                  />
                  <textarea
                    value={noteContent}
                    onChange={(e) => setNoteContent(e.target.value)}
                    placeholder="Write your note..."
                    rows={4}
                    className={`w-full ${inputCls}`}
                    required
                  />
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#FF9B36] text-[#111111] py-2.5 text-sm font-semibold"
                  >
                    Save Note
                  </button>
                </form>
              </article>

              <article className="lg:col-span-2 space-y-3">
                {notes.map((n) => (
                  <div key={n.id} className={cardCls}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase px-2 py-0.5 rounded bg-white/10 text-[#FF9B36]">
                        {n.scope}
                      </span>
                      <span className="text-xs text-slate-400">{formatIst(n.updatedAt)}</span>
                    </div>
                    {n.title && <h3 className="font-bold text-white mt-2">{n.title}</h3>}
                    <p className="text-sm text-slate-300 mt-1 whitespace-pre-wrap">{n.content}</p>
                  </div>
                ))}
                {notes.length === 0 && (
                  <p className={`${cardCls} text-center text-slate-400`}>No notes yet.</p>
                )}
              </article>
            </section>
          )}

          {/* DAILY REPORTS */}
          {activeTab === 'daily' && (
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <article className={cardCls}>
                <h2 className="text-lg font-bold text-white mb-4">Submit Daily Work Update</h2>
                <form onSubmit={handleSubmitDailyUpdate} className="space-y-3">
                  <textarea
                    value={dailyAccomplishments}
                    onChange={(e) => setDailyAccomplishments(e.target.value)}
                    placeholder="What did you accomplish today?"
                    rows={3}
                    className={`w-full ${inputCls}`}
                    required
                  />
                  <input
                    type="text"
                    value={dailyBlockers}
                    onChange={(e) => setDailyBlockers(e.target.value)}
                    placeholder="Blockers (optional)"
                    className={`w-full ${inputCls}`}
                  />
                  <input
                    type="text"
                    value={dailyNextPlan}
                    onChange={(e) => setDailyNextPlan(e.target.value)}
                    placeholder="Next plan (optional)"
                    className={`w-full ${inputCls}`}
                  />
                  <input
                    type="number"
                    step="0.5"
                    value={dailyHours}
                    onChange={(e) => setDailyHours(e.target.value)}
                    placeholder="Hours worked"
                    className={`w-full ${inputCls}`}
                  />
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#FF9B36] text-[#111111] py-2.5 text-sm font-semibold"
                  >
                    Submit Daily Update
                  </button>
                </form>
              </article>

              <article className="lg:col-span-2 space-y-3">
                {dailyUpdates.map((u) => (
                  <div key={u.id} className={`${cardCls} space-y-2`}>
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-white">{u.reportDate}</span>
                      <span className="text-xs text-slate-400">{u.hoursWorked ?? '-'} hrs</span>
                    </div>
                    <p className="text-sm text-slate-300">{u.accomplishments}</p>
                    {u.blockers && <p className="text-xs text-amber-300">Blockers: {u.blockers}</p>}
                    {u.adminReviewComment && (
                      <p className="text-xs rounded-lg bg-emerald-500/15 border border-emerald-500/30 p-2 text-emerald-300">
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
                <article key={o.id} className={`${cardCls} flex flex-col md:flex-row md:items-center justify-between gap-4`}>
                  <div>
                    <p className="text-xs font-mono text-slate-400">{o.offerCode}</p>
                    <h3 className="text-lg font-bold text-white">
                      {o.roleTitle} — {o.teamName}
                    </h3>
                    <p className="text-sm text-slate-300">
                      {o.employmentType} · Joining {o.joiningDate} · {o.workLocation}
                    </p>
                    <p className="text-xs font-semibold text-[#FF9B36] mt-1">Status: {o.status}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleDownloadOfferPdf(o.id, o.offerCode)}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-white/10"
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
                          className="rounded-xl border border-red-400/40 text-red-300 px-4 py-2 text-sm font-semibold hover:bg-red-500/15"
                        >
                          Decline
                        </button>
                      </>
                    )}
                  </div>
                </article>
              ))}
              {offers.length === 0 && (
                <p className={`${cardCls} text-center text-slate-400`}>No issued offer letters available yet.</p>
              )}
            </section>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
