'use client';

import * as React from 'react';
import { Cpu, Database, KeyRound, QrCode, ReceiptText, ShieldCheck, Zap, Lock } from 'lucide-react';

const TRUST_PILLARS = [
  {
    icon: Cpu,
    title: 'Java 21 + Spring Boot 4',
    badge: 'RUNTIME',
    description: 'High-throughput virtual threads & non-blocking reactive API gateways.',
  },
  {
    icon: Database,
    title: 'PostgreSQL 17 ACID',
    badge: 'DATA ISOLATION',
    description: 'Single-tenant schema sharding with zero cross-customer data leakage.',
  },
  {
    icon: KeyRound,
    title: 'Cryptographic Licensing',
    badge: 'SECURITY',
    description: 'Hardware-bound RSA-4096 public key licensing preventing unauthorized execution.',
  },
  {
    icon: QrCode,
    title: 'Direct Instant Settlement',
    badge: 'UPIHOST PROTOCOL',
    description: 'Zero third-party MDR transaction costs with real-time NPCI VPA leases.',
  },
  {
    icon: ReceiptText,
    title: 'Tax-Compliant Invoicing',
    badge: 'SAC 998313',
    description: 'Automated 18% SAC/HSN B2B tax invoice generation upon payment.',
  },
];

interface EnterpriseTrustStripProps {
  className?: string;
  theme?: 'light' | 'dark';
}

export function EnterpriseTrustStrip({ className = '', theme = 'dark' }: EnterpriseTrustStripProps) {
  return (
    <section
      className={`w-full max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 py-8 ${className}`}
      aria-label="Enterprise Architecture & Security Trust Strip"
    >
      <div className="rounded-[28px] sm:rounded-[36px] p-6 sm:p-8 border border-white/10 bg-[#0d0d10] text-white shadow-2xl transition-all duration-300 relative overflow-hidden">
        
        {/* Subtle top hairline gradient */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400 block">
                ENTERPRISE ARCHITECTURE GUARANTEES
              </span>
              <h3 className="text-base sm:text-lg font-black tracking-[-0.025em] text-white">
                Engineered For Sovereign Scale &amp; Mission-Critical Workloads
              </h3>
            </div>
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400 self-start md:self-auto">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>100% PRODUCTION-VERIFIED PROTOCOLS</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-6">
          {TRUST_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-4 rounded-2xl border border-white/5 bg-[#14151c]/60 hover:bg-[#181924] hover:border-emerald-500/30 transition-all duration-200 group"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300">
                    {pillar.badge}
                  </span>
                </div>
                <h4 className="text-xs font-bold font-mono tracking-tight text-white mb-1 group-hover:text-emerald-300 transition-colors">
                  {pillar.title}
                </h4>
                <p className="text-[11px] text-slate-400 leading-relaxed font-sans font-normal">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
