'use client';

import * as React from 'react';
import Link from 'next/link';
import { ShieldAlert, Search, Filter, Calendar, ChevronLeft, ChevronRight, Lock } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { getAdminAuditLogsApi } from '@/api/admin';
import { AuditLogDto } from '@/api/types';

export default function AdminAuditLogsPage() {
  const { user } = useAuth();

  const [logs, setLogs] = React.useState<AuditLogDto[]>([]);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [search, setSearch] = React.useState<string>('');
  const [actionFilter, setActionFilter] = React.useState<string>('');
  const [page, setPage] = React.useState<number>(0);
  const [totalPages, setTotalPages] = React.useState<number>(1);
  const [totalElements, setTotalElements] = React.useState<number>(0);

  React.useEffect(() => {
    let isCancelled = false;
    getAdminAuditLogsApi(page, 20, actionFilter || undefined, undefined, search || undefined)
      .then((res) => {
        if (!isCancelled && res.success && res.data) {
          setLogs(res.data.content || []);
          setTotalPages(res.data.totalPages || 1);
          setTotalElements(res.data.totalElements || 0);
        }
      })
      .catch((e) => {
        if (!isCancelled) console.warn('Failed to load audit logs', e);
      })
      .finally(() => {
        if (!isCancelled) setLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [page, actionFilter, search]);

  const isAdmin = user && (user.role === 'ROLE_ADMIN' || user.role === 'ADMIN' || user.role === 'ROLE_DEVELOPER' || user.role === 'DEVELOPER');

  if (!user || !isAdmin) {
    return (
      <div className="bg-[#08090b] min-h-screen pb-16 pt-28 sm:pt-36 px-4">
        <div className="max-w-md mx-auto bg-[#111216] border border-white/10 rounded-[32px] p-8 text-center shadow-2xl">
          <Lock className="w-12 h-12 text-rose-500 mx-auto mb-4" />
          <h1 className="text-2xl font-black text-white mb-2">Access Restricted</h1>
          <p className="text-xs text-slate-400 mb-6">Administrator or Developer credentials required to access system audit logs.</p>
          <Link href="/login" className="px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold uppercase tracking-wider inline-block transition-colors">
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#08090b] text-white min-h-screen pb-16 pt-28 sm:pt-36 px-3 sm:px-6 lg:px-8">
      <main className="max-w-7xl w-full mx-auto" id="audit-logs-main">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Link href="/admin" className="text-xs font-mono font-bold text-sky-400 hover:underline">← Back to Admin Console</Link>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white flex items-center gap-3">
              <ShieldAlert className="w-8 h-8 text-sky-400" />
              Security Audit Logs
            </h1>
            <p className="text-xs font-medium text-slate-400 mt-1">
              Immutable activity trail of user authentication, admin changes, licensing operations, and security events.
            </p>
          </div>

          <div className="text-xs font-mono text-slate-300 font-bold bg-[#111216] px-4 py-2 rounded-full border border-white/10">
            Total Logged Events: {totalElements}
          </div>
        </div>

        {/* Filters Bar */}
        <div className="bg-[#111216] border border-white/10 rounded-[28px] p-4 mb-6 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search description or email..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
              className="w-full pl-10 pr-4 py-2 bg-[#161820] border border-white/10 rounded-full text-xs font-medium text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
            />
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-400" />
              <select
                value={actionFilter}
                onChange={(e) => {
                  setActionFilter(e.target.value);
                  setPage(0);
                }}
                className="bg-[#161820] border border-white/10 rounded-full px-3 py-2 text-xs font-bold text-white focus:outline-none"
              >
                <option value="" className="bg-[#161820] text-white">All Actions</option>
                <option value="USER_REGISTERED" className="bg-[#161820] text-white">USER_REGISTERED</option>
                <option value="USER_LOGIN_SUCCESS" className="bg-[#161820] text-white">USER_LOGIN_SUCCESS</option>
                <option value="USER_LOGIN_FAILED" className="bg-[#161820] text-white">USER_LOGIN_FAILED</option>
                <option value="ACCOUNT_LOCKED" className="bg-[#161820] text-white">ACCOUNT_LOCKED</option>
                <option value="PASSWORD_CHANGED" className="bg-[#161820] text-white">PASSWORD_CHANGED</option>
                <option value="USER_ROLE_CHANGED" className="bg-[#161820] text-white">USER_ROLE_CHANGED</option>
                <option value="USER_STATUS_CHANGED" className="bg-[#161820] text-white">USER_STATUS_CHANGED</option>
                <option value="PRODUCT_CREATED" className="bg-[#161820] text-white">PRODUCT_CREATED</option>
                <option value="PRODUCT_UPDATED" className="bg-[#161820] text-white">PRODUCT_UPDATED</option>
                <option value="LICENSE_REVOKED" className="bg-[#161820] text-white">LICENSE_REVOKED</option>
                <option value="LICENSE_SUSPENDED" className="bg-[#161820] text-white">LICENSE_SUSPENDED</option>
              </select>
            </div>
          </div>
        </div>

        {/* Audit Logs Table */}
        <div className="bg-[#111216] border border-white/10 rounded-[28px] overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#161820]/80 border-b border-white/10 text-slate-300 uppercase font-mono font-bold">
                  <th className="py-3.5 px-4">Timestamp</th>
                  <th className="py-3.5 px-4">Actor</th>
                  <th className="py-3.5 px-4">Role</th>
                  <th className="py-3.5 px-4">Action</th>
                  <th className="py-3.5 px-4">Entity</th>
                  <th className="py-3.5 px-4">Description</th>
                  <th className="py-3.5 px-4">IP Address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {loading ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-xs font-mono text-slate-500">
                      Loading security audit trail...
                    </td>
                  </tr>
                ) : logs.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-xs font-mono text-slate-500">
                      No matching audit log records found.
                    </td>
                  </tr>
                ) : (
                  logs.map((log) => (
                    <tr key={log.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-3 px-4 font-mono text-[11px] text-slate-400 whitespace-nowrap">
                        {new Date(log.createdAt).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'medium' })}
                      </td>
                      <td className="py-3 px-4 font-bold text-white">
                        <div>{log.actorName || 'System'}</div>
                        <div className="text-[10px] font-mono text-slate-400">{log.actorEmail || '—'}</div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/5 text-slate-300 border border-white/10">
                          {log.actorRole || 'SYSTEM'}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-sky-400">
                        {log.action}
                      </td>
                      <td className="py-3 px-4 font-mono text-[11px] text-slate-300">
                        {log.entityType ? `${log.entityType} #${log.entityId || ''}` : '—'}
                      </td>
                      <td className="py-3 px-4 text-slate-300 max-w-xs truncate" title={log.description}>
                        {log.description}
                      </td>
                      <td className="py-3 px-4 font-mono text-[11px] text-slate-400">
                        {log.ipAddress || '127.0.0.1'}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Footer */}
          <div className="p-4 border-t border-white/10 bg-[#161820]/40 flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400">
              Page {page + 1} of {totalPages}
            </span>
            <div className="flex items-center gap-2">
              <button
                disabled={page === 0}
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                className="px-3 py-1.5 rounded-full border border-white/10 hover:bg-white/5 disabled:opacity-40 font-bold flex items-center gap-1 cursor-pointer text-slate-300"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Prev
              </button>
              <button
                disabled={page >= totalPages - 1}
                onClick={() => setPage((p) => p + 1)}
                className="px-3 py-1.5 rounded-full border border-white/10 hover:bg-white/5 disabled:opacity-40 font-bold flex items-center gap-1 cursor-pointer text-slate-300"
              >
                Next <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
