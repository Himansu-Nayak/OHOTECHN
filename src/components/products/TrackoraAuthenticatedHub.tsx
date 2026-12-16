'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Lock,
  ShieldCheck,
  Server,
  Database,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  FileText,
  ArrowRight,
  Users,
  Clock,
  HelpCircle,
  Building2,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { TrackoraLogo } from '@/components/brand/TrackoraLogo';
import { trackoraConfig, FeatureClassification } from '@/config/trackora';
import { siteConfig } from '@/config/site';

function StatusPill({ status }: { status: FeatureClassification }) {
  const styles: Record<FeatureClassification, string> = {
    VERIFIED: 'bg-[#28B879]/15 text-[#28B879] border-[#28B879]/30',
    AVAILABLE: 'bg-[#FF9B36]/15 text-[#FF9B36] border-[#FF9B36]/30',
    ROADMAP: 'bg-[#65A8E8]/15 text-[#65A8E8] border-[#65A8E8]/30',
    UNAVAILABLE: 'bg-[#EF5B5B]/15 text-[#EF5B5B] border-[#EF5B5B]/30',
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full border font-mono text-[10px] font-bold uppercase ${styles[status]}`}>
      {status}
    </span>
  );
}

export function TrackoraAuthenticatedHub() {
  const { user, isLoading } = useAuth();
  const [serverTier, setServerTier] = React.useState<string>('AUTHENTICATED_ACCOUNT');

  React.useEffect(() => {
    if (!user) return;
    const token = typeof window !== 'undefined' ? localStorage.getItem('oho_token') : null;
    if (!token) return;

    fetch('/api/trackora/details', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json?.accessTier) setServerTier(json.accessTier);
      })
      .catch(() => {});
  }, [user]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] text-[#F8F6F2] flex items-center justify-center font-mono text-xs">
        Verifying authenticated session...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="bg-[#0B0B0B] text-[#F8F6F2] min-h-screen pb-20 pt-28 sm:pt-36 px-4">
        <div className="max-w-lg mx-auto rounded-[32px] bg-[#181818] border border-[#33302C] p-8 sm:p-10 text-center space-y-5 shadow-2xl">
          <div className="w-14 h-14 rounded-2xl bg-[#FF9B36]/15 border border-[#FF9B36]/30 flex items-center justify-center mx-auto text-[#FF9B36]">
            <Lock className="w-7 h-7" />
          </div>
          <TrackoraLogo variant="compact" theme="dark" size="sm" className="mx-auto" />
          <h1 className="text-2xl sm:text-3xl font-black text-[#F8F6F2]">
            Authentication Required
          </h1>
          <p className="text-xs sm:text-sm text-[#C5BDB2] leading-relaxed">
            Detailed TRACKORA architecture specifications, verified capability matrices, retention controls, and enterprise licensing documentation are available exclusively to authenticated OHO TECH accounts.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/login?redirect=/products/trackora/details"
              className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#111111] font-extrabold text-xs uppercase tracking-wider transition-all"
            >
              Sign In to Continue
            </Link>
            <Link
              href="/products/trackora"
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#242424] hover:bg-[#2D2D2D] border border-[#33302C] text-[#F8F6F2] font-mono font-bold text-xs uppercase tracking-wider transition-all"
            >
              Back to Overview
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0B0B0B] text-[#F8F6F2] min-h-screen pb-24 pt-28 sm:pt-36 px-4 sm:px-6 lg:px-8 selection:bg-[#FF9B36] selection:text-[#111111]">
      <main className="max-w-7xl mx-auto space-y-14">
        {/* Header */}
        <section className="rounded-[32px] bg-[#181818] border border-[#33302C] p-6 sm:p-10 shadow-2xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <TrackoraLogo variant="horizontal" theme="dark" size="md" showOwnership />
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#28B879]/15 border border-[#28B879]/30 text-[#28B879] font-mono text-[10px] font-bold uppercase">
                Access Tier: {serverTier.replace(/_/g, ' ')}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#242424] border border-[#33302C] text-[#C5BDB2] font-mono text-[10px]">
                {user.email}
              </span>
            </div>
          </div>

          <div>
            <h1 className="text-3xl sm:text-4xl font-black text-[#F8F6F2] tracking-tight">
              TRACKORA — Authenticated Technical &amp; Commercial Hub
            </h1>
            <p className="text-xs sm:text-sm text-[#C5BDB2] mt-2 max-w-3xl leading-relaxed">
              Verified product capabilities, deployment architecture, data retention &amp; privacy governance, and 1,000-user enterprise package specifications.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/products/trackora/enterprise-quote"
              className="px-6 py-3 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#111111] font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2"
            >
              <span>Request 1,000-User Quotation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/book-demo?product=TRACKORA"
              className="px-6 py-3 rounded-full bg-[#242424] hover:bg-[#2D2D2D] border border-[#33302C] text-[#F8F6F2] font-mono font-bold text-xs uppercase tracking-wider"
            >
              Schedule Technical Demo
            </Link>
          </div>
        </section>

        {/* Verified Feature Matrix */}
        <section className="space-y-6">
          <div className="pb-3 border-b border-[#33302C]">
            <span className="font-mono text-xs font-bold uppercase text-[#FF9B36]">
              01 • VERIFIED CAPABILITY MATRIX
            </span>
            <h2 className="text-2xl font-black text-[#F8F6F2] mt-1">
              Product Capabilities &amp; Safeguard Classifications
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {trackoraConfig.capabilitiesMatrix.map((cap) => (
              <div
                key={cap.id}
                className="p-6 rounded-3xl bg-[#181818] border border-[#33302C] space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[10px] font-mono uppercase text-[#918A80] font-bold">
                      {cap.domain}
                    </div>
                    <h3 className="text-lg font-extrabold text-[#F8F6F2] mt-0.5">{cap.title}</h3>
                  </div>
                  <StatusPill status={cap.status} />
                </div>

                <p className="text-xs text-[#C5BDB2] leading-relaxed">{cap.summary}</p>

                <ul className="space-y-1.5 text-xs text-[#C5BDB2]">
                  {cap.details.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      {cap.status === 'UNAVAILABLE' ? (
                        <XCircle className="w-3.5 h-3.5 text-[#EF5B5B] shrink-0 mt-0.5" />
                      ) : (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#28B879] shrink-0 mt-0.5" />
                      )}
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <div className="p-3 rounded-xl bg-[#111111] border border-[#292724] text-[11px] font-mono text-[#F3D0A1]">
                  <strong>Safeguard:</strong> {cap.safeguard}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Architecture, Retention & 1,000-User Commercial Package */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-[#181818] border border-[#33302C] space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#FF9B36] uppercase">
              <Server className="w-4 h-4" />
              <span>Deployment Topologies</span>
            </div>
            <div className="space-y-3">
              {trackoraConfig.deploymentModels.map((dm) => (
                <div key={dm.name} className="p-3.5 rounded-2xl bg-[#111111] border border-[#292724]">
                  <div className="text-xs font-bold text-[#F8F6F2]">{dm.name}</div>
                  <p className="text-[11px] text-[#918A80] mt-1 leading-relaxed">{dm.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-[#181818] border border-[#33302C] space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#28B879] uppercase">
              <Database className="w-4 h-4" />
              <span>Retention, Privacy &amp; RBAC</span>
            </div>
            <div className="space-y-2.5 text-xs text-[#C5BDB2]">
              <div className="p-3 rounded-xl bg-[#111111] border border-[#292724]">
                <strong className="text-[#F8F6F2] block">Activity Metadata Retention</strong>
                Configurable per tenant policy (Default: 90 days)
              </div>
              <div className="p-3 rounded-xl bg-[#111111] border border-[#292724]">
                <strong className="text-[#F8F6F2] block">Authorized Snapshots</strong>
                Configurable auto-purge (Default: 30 days)
              </div>
              <div className="p-3 rounded-xl bg-[#111111] border border-[#292724]">
                <strong className="text-[#F8F6F2] block">Immutable Audit Logs</strong>
                All admin views, exports, and policy edits logged (365 days)
              </div>
              <div className="p-3 rounded-xl bg-[#111111] border border-[#292724]">
                <strong className="text-[#F8F6F2] block">Permissions Model</strong>
                Least-privilege RBAC: Tenant Admin, Security Auditor, Dept Manager, Endpoint User
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-[#181818] border border-[#FF9B36]/35 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#FF9B36] uppercase">
                <Users className="w-4 h-4" />
                <span>1,000-User Enterprise Package</span>
              </div>
              <h3 className="text-xl font-black text-[#F8F6F2]">
                Quote-Based Commercial Licensing
              </h3>
              <p className="text-xs text-[#C5BDB2] leading-relaxed">
                Final pricing, 18% GST structure, license term, installation fees, and SLA terms are configured by OHO TECH leadership upon commercial review.
              </p>
              <div className="p-3.5 rounded-2xl bg-[#111111] border border-[#292724] text-[11px] font-mono space-y-1 text-[#C5BDB2]">
                <div>Default Capacity: <strong className="text-[#F8F6F2]">1,000 Users</strong></div>
                <div>Commercial Status: <strong className="text-[#FF9B36]">Owner Approval Required</strong></div>
                <div>Billing Entity: <strong className="text-[#F8F6F2]">{siteConfig.legalName}</strong></div>
              </div>
            </div>

            <Link
              href="/products/trackora/enterprise-quote"
              className="w-full py-3 px-5 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#111111] font-extrabold text-xs uppercase tracking-wider text-center transition-all"
            >
              Configure 1,000-User Quote →
            </Link>
          </div>
        </section>

        {/* FAQs & Support */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-[#181818] border border-[#33302C] space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#FF9B36] uppercase">
              <HelpCircle className="w-4 h-4" />
              <span>Frequently Asked Questions</span>
            </div>
            <div className="space-y-3">
              {trackoraConfig.faqs.map((faq) => (
                <div key={faq.q} className="p-4 rounded-2xl bg-[#111111] border border-[#292724] space-y-1.5">
                  <div className="text-sm font-bold text-[#F8F6F2]">{faq.q}</div>
                  <p className="text-xs text-[#C5BDB2] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 p-6 sm:p-8 rounded-3xl bg-[#181818] border border-[#33302C] space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#FF9B36] uppercase">
              <Building2 className="w-4 h-4" />
              <span>Enterprise Support</span>
            </div>
            <p className="text-xs text-[#C5BDB2] leading-relaxed">
              Direct onboarding, DPDP policy templates, and deployment assistance from {siteConfig.legalName}.
            </p>
            <div className="space-y-2 text-xs font-mono">
              <div>
                Email:{' '}
                <a href={`mailto:${siteConfig.contact.email}`} className="text-[#FF9B36] hover:underline">
                  {siteConfig.contact.email}
                </a>
              </div>
              <div>
                Phone:{' '}
                <a href={`tel:${siteConfig.contact.phoneHref}`} className="text-[#F8F6F2] hover:text-[#FF9B36]">
                  {siteConfig.contact.phone}
                </a>
              </div>
              <div className="text-[#918A80] flex items-center gap-1.5 pt-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{siteConfig.contact.hours}</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
