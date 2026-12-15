'use client';

import * as React from 'react';
import { Check, Clock, Server, ShieldCheck, Zap, ExternalLink, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';
import { DeploymentStatus, DeploymentDto } from '@/api/types';

const DEPLOYMENT_STAGES: Array<{
  status: DeploymentStatus;
  label: string;
  shortDesc: string;
}> = [
  { status: 'PENDING', label: 'Order Queued', shortDesc: 'Awaiting cloud allocation' },
  { status: 'ASSIGNED', label: 'Pod Allocated', shortDesc: 'Dedicated node assigned' },
  { status: 'CONFIGURING', label: 'Configuring', shortDesc: 'PostgreSQL 17 schema sync' },
  { status: 'TESTING', label: 'Security Verification', shortDesc: 'Automated health tests' },
  { status: 'READY', label: 'Ready for Launch', shortDesc: 'SSL & Domain bindings verified' },
  { status: 'LIVE', label: 'Live & Operational', shortDesc: 'Active production system' },
];

interface DeploymentProgressStepperProps {
  deployment: DeploymentDto;
}

export function DeploymentProgressStepper({ deployment }: DeploymentProgressStepperProps) {
  const currentStatus = deployment.status;
  const isFailed = currentStatus === 'SUSPENDED' || currentStatus === 'CANCELLED';
  const isLive = currentStatus === 'LIVE';

  // Calculate current stage index
  const currentStageIndex = isFailed
    ? -1
    : DEPLOYMENT_STAGES.findIndex((s) => s.status === currentStatus);
  const activeIndex = currentStageIndex >= 0 ? currentStageIndex : 0;

  return (
    <div className="mt-4 p-5 sm:p-6 rounded-2xl bg-[#161820] border border-white/10 shadow-[0_2px_12px_rgba(0,0,0,0.2)] space-y-5">
      {/* Stepper Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className={cn("w-2.5 h-2.5 rounded-full", isLive ? "bg-emerald-400" : "bg-sky-400 animate-ping")} />
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200">
            Automated Cloud Deployment Pipeline
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={cn(
              "px-3 py-1 rounded-full text-[10px] font-mono font-extrabold uppercase tracking-wider border",
              isLive
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                : isFailed
                ? "bg-rose-500/10 text-rose-400 border-rose-500/20"
                : "bg-sky-500/10 text-sky-400 border-sky-500/20"
            )}
          >
            Stage: {currentStatus}
          </span>
          {deployment.updatedAt && (
            <span className="text-[10px] font-mono text-slate-400">
              Synced: {new Date(deployment.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          )}
        </div>
      </div>

      {/* Horizontal Visual Stepper (Desktop & Tablet) */}
      <div className="hidden sm:block">
        <div className="relative flex items-center justify-between">
          {/* Background Connecting Line */}
          <div className="absolute top-4 left-6 right-6 h-0.5 bg-white/10 -z-0" />
          
          {/* Active Filled Progress Line */}
          <div
            className="absolute top-4 left-6 h-0.5 bg-emerald-500 transition-all duration-500 -z-0"
            style={{
              width: `${(activeIndex / (DEPLOYMENT_STAGES.length - 1)) * 100}%`,
            }}
          />

          {DEPLOYMENT_STAGES.map((stage, idx) => {
            const isCompleted = idx < activeIndex || isLive;
            const isCurrent = idx === activeIndex && !isLive && !isFailed;

            return (
              <div key={stage.status} className="flex flex-col items-center relative z-10 text-center max-w-[100px]">
                {/* Step Circle Node */}
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 border",
                    isCompleted
                      ? "bg-emerald-500 text-slate-950 border-emerald-400 shadow-sm"
                      : isCurrent
                      ? "bg-[#111216] text-sky-400 border-sky-400 ring-4 ring-sky-500/20 shadow-md"
                      : "bg-[#111216] text-slate-400 border-white/10"
                  )}
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  ) : (
                    <span>{idx + 1}</span>
                  )}
                </div>

                {/* Step Text Label */}
                <span
                  className={cn(
                    "mt-2 text-[10px] font-mono font-bold tracking-tight block leading-tight",
                    isCurrent
                      ? "text-sky-400 font-extrabold"
                      : isCompleted
                      ? "text-slate-200"
                      : "text-slate-400"
                  )}
                >
                  {stage.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Compact Progress Bar */}
      <div className="sm:hidden space-y-2">
        <div className="flex justify-between items-center text-xs font-mono">
          <span className="font-bold text-slate-200">
            Step {activeIndex + 1} of {DEPLOYMENT_STAGES.length}: {DEPLOYMENT_STAGES[activeIndex]?.label}
          </span>
          <span className="text-[10px] text-emerald-400 font-bold">
            {Math.round(((activeIndex + 1) / DEPLOYMENT_STAGES.length) * 100)}% Complete
          </span>
        </div>
        <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
          <div
            className="bg-emerald-500 h-full transition-all duration-500"
            style={{ width: `${((activeIndex + 1) / DEPLOYMENT_STAGES.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Customer Status Details & Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-white/10 text-xs">
        <div className="text-slate-400 text-[11px] leading-relaxed max-w-xl">
          {deployment.customerNotes ||
            (isLive
              ? 'Your dedicated enterprise environment is provisioned, secured with SSL, and ready for operational use.'
              : 'Our orchestration engine is provisioning dedicated containers, initializing your database, and performing automated security tests.')}
        </div>

        {isLive && deployment.accessUrl && (
          <a
            href={deployment.accessUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-md shrink-0 hover:-translate-y-0.5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Launch Cloud Instance</span>
          </a>
        )}
      </div>
    </div>
  );
}
