import * as React from 'react';
import { Cookie } from 'lucide-react';
import { Metadata } from 'next';
import { buildMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = buildMetadata({
  title: 'Cookie Policy',
  description: 'Information about how OHO TECH (COGNISOFTO TECHNOLOGIES PRIVATE LIMITED) uses cookies and browser storage technologies.',
  path: '/cookie-policy',
});

export default function CookiePolicyPage() {
  const breadcrumbs = getBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Cookie Policy', url: '/cookie-policy' },
  ]);

  return (
    <div className="bg-[#08090b] text-[#f8fafc] min-h-screen pb-16 pt-28 px-4 sm:px-6 lg:px-8 selection:bg-[#10b981] selection:text-[#08090b]">
      <JsonLd data={breadcrumbs} />
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider mb-4">
            <Cookie className="w-3.5 h-3.5 text-emerald-400" />
            COOKIE STATEMENT
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white mb-4">
            Cookie Policy
          </h1>
          <p className="text-xs font-mono text-slate-400">
            Last Updated: December 2026 • {siteConfig.name} ({siteConfig.legalName})
          </p>
        </div>

        {/* Content Body */}
        <div className="bg-[#111216] border border-white/10 rounded-3xl p-8 sm:p-12 space-y-8 text-sm text-slate-300 leading-relaxed shadow-2xl">
          <div>
            <h2 className="text-lg font-bold text-white mb-3">1. What Are Cookies?</h2>
            <p>
              Cookies and similar browser storage mechanisms are small files stored on your computer or mobile device when visiting a website. They help websites preserve session continuity, maintain shopping cart state, and remember preferences.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-3">2. How {siteConfig.name} Uses Cookies</h2>
            <p>
              {siteConfig.legalName} (operating as {siteConfig.name}) uses essential cookies and browser storage required for authentication, session navigation, shopping cart persistence, user interface settings, and standard site performance diagnostics.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-3">3. Managing Your Preferences</h2>
            <p>
              Most web browsers allow users to control or block cookies through browser settings. Disabling essential cookies or storage may affect sign-in, shopping cart, or checkout functionality.
            </p>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-2">
            <h2 className="text-lg font-bold text-white mb-2">Questions</h2>
            <p>
              <strong className="text-white">{siteConfig.name}</strong> — Operated by{' '}
              <strong className="text-white">{siteConfig.legalName}</strong>
            </p>
            <p>
              Contact{' '}
              <a href={`mailto:${siteConfig.contact.email}`} className="text-emerald-400 font-mono font-bold hover:underline">
                {siteConfig.contact.email}
              </a>{' '}
              or{' '}
              <a href={`tel:${siteConfig.contact.phoneHref}`} className="text-emerald-400 font-mono font-bold hover:underline">
                {siteConfig.contact.phone}
              </a>{' '}
              for questions about our cookie usage.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
