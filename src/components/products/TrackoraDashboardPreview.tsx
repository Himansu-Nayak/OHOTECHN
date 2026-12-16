'use client';

import * as React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Activity,
  Monitor,
  Globe,
  ShieldCheck,
  BellRing,
  FileSpreadsheet,
  CheckCircle2,
  AlertTriangle,
  Clock,
} from 'lucide-react';
import { TrackoraLogo } from '@/components/brand/TrackoraLogo';

const SAMPLE_TIMELINE = [
  { time: '09:00 – 11:30', label: 'IDE & Engineering Workspace', status: 'Active', pct: '92%' },
  { time: '11:30 – 13:00', label: 'Enterprise Documentation & Reviews', status: 'Active', pct: '88%' },
  { time: '13:00 – 13:45', label: 'Scheduled Break / Idle Interval', status: 'Idle', pct: '0%' },
  { time: '14:00 – 17:30', label: 'Cloud Console & Release Pipeline', status: 'Active', pct: '94%' },
];

const SAMPLE_APPS = [
  { name: 'VS Code / Engineering IDE', share: '44%', width: 'w-[44%]', category: 'Core Work' },
  { name: 'Chrome — Internal ERP & Docs', share: '29%', width: 'w-[29%]', category: 'Work Web' },
  { name: 'Microsoft Teams / Slack', share: '16%', width: 'w-[16%]', category: 'Collaboration' },
  { name: 'Terminal / Docker Desktop', share: '11%', width: 'w-[11%]', category: 'DevOps' },
];

const SAMPLE_DEVICES = [
  { id: 'CORP-WIN-1042', os: 'Windows 11 Pro', policy: 'Standard Audit Policy', state: 'Online (Disclosed Agent)' },
  { id: 'CORP-MAC-0318', os: 'macOS Sequoia', policy: 'Engineering Policy', state: 'Online (Disclosed Agent)' },
  { id: 'CORP-LNX-0094', os: 'Ubuntu 24.04 LTS', policy: 'DevOps Policy', state: 'Idle (Screen Locked)' },
];

const CONSOLE_VIEWS = [
  { id: 'all', label: 'Overview' },
  { id: 'activity', label: 'Activity & Apps' },
  { id: 'devices', label: 'Device Governance' },
] as const;

export function TrackoraDashboardPreview() {
  const prefersReduced = useReducedMotion();
  const [consoleView, setConsoleView] = React.useState<(typeof CONSOLE_VIEWS)[number]['id']>('all');

  return (
    <div className="rounded-3xl bg-[#181818] border border-[#33302C] shadow-2xl overflow-hidden">
      {/* Top Bar + Interactive View Switcher + Mandatory Demonstration Data Label */}
      <div className="px-5 py-3.5 bg-[#111111] border-b border-[#33302C] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <TrackoraLogo variant="compact" theme="dark" size="sm" />
          <span className="text-[11px] font-mono text-[#918A80]">
            Enterprise Console Preview
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div role="tablist" aria-label="TRACKORA console views" className="inline-flex rounded-full bg-[#181818] border border-[#292724] p-0.5">
            {CONSOLE_VIEWS.map((view) => {
              const active = consoleView === view.id;
              return (
                <button
                  key={view.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setConsoleView(view.id)}
                  className={`relative px-3 py-1 rounded-full text-[10px] font-mono font-semibold transition-colors cursor-pointer ${
                    active ? 'text-[#111111]' : 'text-[#C5BDB2] hover:text-[#F8F6F2]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="trackora-console-tab"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#FF9B36]"
                    />
                  )}
                  <span className="relative z-10">{view.label}</span>
                </button>
              );
            })}
          </div>
          <span className="px-3 py-1 rounded-full bg-[#E9A23B]/15 border border-[#E9A23B]/30 text-[#E9A23B] font-mono text-[10px] font-bold uppercase tracking-wider">
            Illustrative Demo UI · Sample Data Only
          </span>
        </div>
      </div>

      {/* Main Preview Grid */}
      <div className="p-5 sm:p-7 space-y-6">
        {/* Top KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="p-4 rounded-2xl bg-[#111111] border border-[#292724]">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#918A80] uppercase mb-1">
              <span>Managed Endpoints</span>
              <Monitor className="w-3.5 h-3.5 text-[#FF9B36]" />
            </div>
            <div className="text-xl font-black text-[#F8F6F2]">1,000 Seats</div>
            <div className="text-[10px] font-mono text-[#28B879] mt-0.5">Sample Enterprise Scope</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#111111] border border-[#292724]">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#918A80] uppercase mb-1">
              <span>Avg Active Ratio</span>
              <Activity className="w-3.5 h-3.5 text-[#28B879]" />
            </div>
            <div className="text-xl font-black text-[#F8F6F2]">86.4%</div>
            <div className="text-[10px] font-mono text-[#C5BDB2] mt-0.5">Work-hours sample</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#111111] border border-[#292724]">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#918A80] uppercase mb-1">
              <span>Policy Alerts</span>
              <BellRing className="w-3.5 h-3.5 text-[#E9A23B]" />
            </div>
            <div className="text-xl font-black text-[#F8F6F2]">3 Logged</div>
            <div className="text-[10px] font-mono text-[#918A80] mt-0.5">USB / Unapproved App</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#111111] border border-[#292724]">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#918A80] uppercase mb-1">
              <span>Audit &amp; Exports</span>
              <FileSpreadsheet className="w-3.5 h-3.5 text-[#65A8E8]" />
            </div>
            <div className="text-xl font-black text-[#F8F6F2]">CSV / PDF</div>
            <div className="text-[10px] font-mono text-[#918A80] mt-0.5">JSON · HTML Supported</div>
          </div>
        </div>

        {/* Middle 2-Column Preview */}
        <AnimatePresence mode="wait">
          {(consoleView === 'all' || consoleView === 'activity') && (
            <motion.div
              key="activity-panel"
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-5"
            >
          {/* Activity Timeline */}
          <div className="lg:col-span-7 p-4 sm:p-5 rounded-2xl bg-[#111111] border border-[#292724] space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-mono font-bold text-[#F8F6F2] uppercase tracking-wider flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#FF9B36]" />
                <span>Sample Activity Timeline</span>
              </div>
              <span className="text-[10px] font-mono text-[#918A80]">Disclosed Work Hours</span>
            </div>
            <div className="space-y-2">
              {SAMPLE_TIMELINE.map((slot) => (
                <div
                  key={slot.time}
                  className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-[#181818] border border-[#292724] text-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] text-[#FF9B36] font-bold">{slot.time}</span>
                    <span className="text-[#F8F6F2] font-medium">{slot.label}</span>
                  </div>
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded-full border ${
                      slot.status === 'Active'
                        ? 'bg-[#28B879]/10 text-[#28B879] border-[#28B879]/25'
                        : 'bg-[#242424] text-[#918A80] border-[#33302C]'
                    }`}
                  >
                    {slot.status} · {slot.pct}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Application Usage */}
          <div className="lg:col-span-5 p-4 sm:p-5 rounded-2xl bg-[#111111] border border-[#292724] space-y-3">
            <div className="text-xs font-mono font-bold text-[#F8F6F2] uppercase tracking-wider flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-[#FF9B36]" />
              <span>Application &amp; Web Breakdown</span>
            </div>
            <div className="space-y-3">
              {SAMPLE_APPS.map((app) => (
                <div key={app.name} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[#C5BDB2] truncate">{app.name}</span>
                    <span className="font-mono font-bold text-[#F8F6F2]">{app.share}</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#242424] overflow-hidden">
                    <motion.div
                      initial={prefersReduced ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: 'left' }}
                      className={`h-full rounded-full bg-[#FF9B36] ${app.width}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Managed Devices & Policy Notice */}
        {(consoleView === 'all' || consoleView === 'devices') && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 p-4 rounded-2xl bg-[#111111] border border-[#292724]">
            <div className="text-[11px] font-mono font-bold text-[#918A80] uppercase tracking-wider mb-3">
              Managed Endpoint Inventory (Illustrative Sample)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {SAMPLE_DEVICES.map((dev) => (
                <div key={dev.id} className="p-3 rounded-xl bg-[#181818] border border-[#292724] space-y-1">
                  <div className="font-mono text-xs font-bold text-[#FF9B36]">{dev.id}</div>
                  <div className="text-[11px] text-[#F8F6F2]">{dev.os}</div>
                  <div className="text-[10px] font-mono text-[#28B879] flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 shrink-0" />
                    <span>{dev.state}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 p-4 rounded-2xl bg-[#111111] border border-[#33302C] flex flex-col justify-between">
            <div className="flex items-start gap-2.5 text-xs text-[#C5BDB2]">
              <ShieldCheck className="w-4 h-4 text-[#28B879] shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#F8F6F2]">Transparent Governance:</strong> Zero hidden keylogging, zero covert mic/webcam capture, and full admin audit logging.
              </span>
            </div>
            <div className="mt-3 pt-3 border-t border-[#292724] flex items-center gap-2 text-[10px] font-mono text-[#E9A23B]">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>Sample demonstration data — not live client telemetry.</span>
            </div>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
