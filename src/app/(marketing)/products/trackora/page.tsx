import * as React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  Activity,
  Globe,
  HardDrive,
  FileSpreadsheet,
  ShieldCheck,
  Lock,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Monitor,
  Building2,
} from 'lucide-react';
import { buildMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';
import { trackoraConfig } from '@/config/trackora';
import { TrackoraLogo } from '@/components/brand/TrackoraLogo';
import { TrackoraDashboardPreview } from '@/components/products/TrackoraDashboardPreview';

export const metadata: Metadata = {
  ...buildMetadata({
    title: 'TRACKORA — Track Smarter. Protect Better. | Workplace Activity Intelligence',
    description:
      'TRACKORA by OHO TECH (COGNISOFTO TECHNOLOGIES PRIVATE LIMITED) is an enterprise workplace activity intelligence and managed-device governance platform.',
    path: '/products/trackora',
  }),
  icons: {
    icon: '/trackora-favicon.png',
    shortcut: '/trackora-favicon.png',
  },
};

const PILLAR_ICONS = [Activity, Globe, HardDrive, FileSpreadsheet];

export default function TrackoraPublicPage() {
  const breadcrumbs = getBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products' },
    { name: 'TRACKORA', url: '/products/trackora' },
  ]);

  const softwareJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'TRACKORA',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Windows, macOS, Linux, Web',
    description: trackoraConfig.shortDescription,
    brand: {
      '@type': 'Brand',
      name: 'TRACKORA',
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.legalName,
      url: siteConfig.url,
    },
    url: `${siteConfig.url}/products/trackora`,
  };

  return (
    <div className="bg-[#0B0B0B] text-[#F8F6F2] min-h-screen pb-24 pt-28 sm:pt-36 px-4 sm:px-6 lg:px-8 selection:bg-[#FF9B36] selection:text-[#111111]">
      <JsonLd data={breadcrumbs} />
      <JsonLd data={softwareJsonLd} />

      <main className="max-w-7xl mx-auto space-y-20">
        {/* 1. HERO SECTION */}
        <section className="relative rounded-[32px] sm:rounded-[44px] bg-[#181818] border border-[#33302C] p-6 sm:p-12 lg:p-16 shadow-2xl overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#FF9B36]/12 rounded-full blur-[160px] pointer-events-none" />

          <div className="relative z-10 max-w-4xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <TrackoraLogo variant="horizontal" theme="dark" size="lg" showOwnership />
              <span className="px-3.5 py-1.5 rounded-full bg-[#FF9B36]/15 border border-[#FF9B36]/30 text-[#FF9B36] font-mono text-[11px] font-bold uppercase tracking-wider">
                Workplace Activity Intelligence &amp; Management
              </span>
            </div>

            <div className="space-y-3 pt-2">
              <p className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#FF9B36]">
                {trackoraConfig.tagline}
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#F8F6F2] leading-[1.06]">
                Enterprise Visibility for Authorized Work Devices.
              </h1>
              <p className="text-sm sm:text-lg text-[#C5BDB2] leading-relaxed max-w-3xl">
                {trackoraConfig.heroDescription}
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/book-demo?product=TRACKORA"
                className="px-7 py-3.5 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#111111] font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg inline-flex items-center gap-2"
              >
                <span>Request a Demo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="#capabilities"
                className="px-6 py-3.5 rounded-full bg-[#242424] hover:bg-[#2D2D2D] border border-[#33302C] text-[#F8F6F2] font-mono font-bold text-xs uppercase tracking-wider transition-all"
              >
                Explore TRACKORA
              </a>

              <Link
                href="/products/trackora/enterprise-quote"
                className="px-6 py-3.5 rounded-full bg-[#111111] hover:bg-[#242424] border border-[#FF9B36]/40 text-[#FF9B36] font-mono font-bold text-xs uppercase tracking-wider transition-all"
              >
                1,000-User Enterprise Quote
              </Link>

              <Link
                href="/products/trackora/details"
                className="px-5 py-3.5 rounded-full border border-[#33302C] hover:border-[#FF9B36]/50 text-[#C5BDB2] hover:text-[#F8F6F2] font-mono font-bold text-xs uppercase tracking-wider transition-all inline-flex items-center gap-2"
              >
                <Lock className="w-3.5 h-3.5 text-[#FF9B36]" />
                <span>Sign In for Full Product Details</span>
              </Link>
            </div>

            <div className="pt-4 border-t border-[#292724] flex flex-wrap items-center gap-4 text-xs font-mono text-[#918A80]">
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-[#FF9B36]" />
                <span>
                  Operated by <strong className="text-[#F8F6F2]">{siteConfig.legalName}</strong>
                </span>
              </span>
              <span>•</span>
              <span>Commercial Model: Quote-Based (1,000-User Package Available)</span>
            </div>
          </div>
        </section>

        {/* 2. FOUR PRIMARY CAPABILITIES */}
        <section id="capabilities" className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#33302C]">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#FF9B36]">
                01 • CORE CAPABILITIES
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-[#F8F6F2] tracking-tight mt-1">
                Four Pillars of Workplace Intelligence
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#918A80] max-w-md">
              {trackoraConfig.shortDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {trackoraConfig.primaryPillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div
                  key={pillar.id}
                  className="p-6 rounded-3xl bg-[#181818] border border-[#33302C] hover:border-[#FF9B36]/40 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-[#242424] border border-[#33302C] flex items-center justify-center text-[#FF9B36]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#28B879]/10 text-[#28B879] border border-[#28B879]/25">
                        {pillar.status}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-[#F8F6F2]">{pillar.title}</h3>
                    <p className="text-xs text-[#C5BDB2] leading-relaxed">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. ILLUSTRATIVE PRODUCT DASHBOARD PREVIEW */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#FF9B36]">
                02 • PRODUCT PREVIEW
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-[#F8F6F2] tracking-tight mt-1">
                Unified Operations &amp; Activity Console
              </h2>
            </div>
            <p className="text-xs text-[#918A80] font-mono">
              Illustrative interface preview using sample demonstration metrics.
            </p>
          </div>
          <TrackoraDashboardPreview />
        </section>

        {/* 4. TRANSPARENCY, PRIVACY & PLATFORM COMPATIBILITY */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Privacy & Data Disclosure */}
          <div className="lg:col-span-7 rounded-3xl bg-[#181818] border border-[#33302C] p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#28B879] uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>Responsible Monitoring &amp; Data Transparency</span>
            </div>
            <h3 className="text-2xl font-black text-[#F8F6F2]">
              Visible, Policy-Governed &amp; Disclosed by Design
            </h3>
            <p className="text-xs sm:text-sm text-[#C5BDB2] leading-relaxed">
              TRACKORA is engineered strictly for authorized company-managed devices with employee notice, role-based access control, and immutable admin audit logs.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
              <div className="p-4 rounded-2xl bg-[#111111] border border-[#292724] space-y-2">
                <div className="font-mono font-bold text-[#28B879] uppercase text-[11px]">
                  Authorized Scope
                </div>
                <ul className="space-y-1.5 text-[#C5BDB2]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#28B879] shrink-0 mt-0.5" />
                    <span>Work-session active &amp; idle timelines</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#28B879] shrink-0 mt-0.5" />
                    <span>Application &amp; domain category insights</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#28B879] shrink-0 mt-0.5" />
                    <span>Managed-device inventory &amp; USB alerts</span>
                  </li>
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-[#111111] border border-[#292724] space-y-2">
                <div className="font-mono font-bold text-[#EF5B5B] uppercase text-[11px]">
                  Strictly Excluded
                </div>
                <ul className="space-y-1.5 text-[#C5BDB2]">
                  <li className="flex items-start gap-2">
                    <XCircle className="w-3.5 h-3.5 text-[#EF5B5B] shrink-0 mt-0.5" />
                    <span>No hidden or stealth agent installation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-3.5 h-3.5 text-[#EF5B5B] shrink-0 mt-0.5" />
                    <span>No covert keylogging, passwords, or OTP capture</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-3.5 h-3.5 text-[#EF5B5B] shrink-0 mt-0.5" />
                    <span>No secret microphone or webcam recording</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Compatibility & Auth Gate Card */}
          <div className="lg:col-span-5 rounded-3xl bg-[#181818] border border-[#33302C] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#FF9B36] uppercase tracking-wider">
                <Monitor className="w-4 h-4" />
                <span>Supported Environments</span>
              </div>
              <div className="space-y-2.5">
                {trackoraConfig.supportedPlatforms.map((plat) => (
                  <div
                    key={plat.name}
                    className="p-3 rounded-xl bg-[#111111] border border-[#292724] flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="font-semibold text-[#F8F6F2]">{plat.name}</span>
                    <span className="font-mono text-[10px] text-[#918A80]">{plat.status}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#111111] border border-[#FF9B36]/30 space-y-3">
              <div className="text-xs font-bold text-[#F8F6F2]">
                Need full architecture, retention &amp; licensing specs?
              </div>
              <p className="text-[11px] text-[#918A80]">
                Sign in with your OHO TECH account to inspect the complete verified feature matrix, retention rules, permissions model, and deployment documentation.
              </p>
              <Link
                href="/products/trackora/details"
                className="w-full py-2.5 px-4 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#111111] font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Open Authenticated Details</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 5. CONVERSION SECTION */}
        <section className="rounded-[32px] bg-[#181818] border border-[#FF9B36]/35 p-8 sm:p-12 text-center space-y-6 shadow-2xl">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF9B36]">
            {trackoraConfig.ownershipLabel}
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-[#F8F6F2] tracking-tight">
            Bring Better Visibility to Your Workplace.
          </h2>
          <p className="text-sm sm:text-base text-[#C5BDB2] max-w-2xl mx-auto">
            Evaluate TRACKORA with a live technical walkthrough or request a customized 1,000-user enterprise quotation for your organization.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/book-demo?product=TRACKORA"
              className="px-7 py-3.5 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#111111] font-extrabold text-xs uppercase tracking-wider transition-all"
            >
              Book a Demo
            </Link>
            <Link
              href="/products/trackora/enterprise-quote"
              className="px-7 py-3.5 rounded-full bg-[#242424] hover:bg-[#2D2D2D] border border-[#33302C] text-[#F8F6F2] font-mono font-bold text-xs uppercase tracking-wider transition-all"
            >
              Request Enterprise Quote
            </Link>
            <Link
              href="/products/trackora/details"
              className="px-6 py-3.5 rounded-full border border-[#33302C] hover:border-[#FF9B36]/40 text-[#C5BDB2] hover:text-[#F8F6F2] font-mono font-bold text-xs uppercase tracking-wider transition-all"
            >
              Sign In for Detailed Product Information
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
