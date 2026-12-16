import * as React from 'react';
import { AlertCircle } from 'lucide-react';
import { Metadata } from 'next';
import { buildMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = buildMetadata({
  title: 'Disclaimer & Terms of Use',
  description: 'General website information and service disclaimer for OHO TECH, operated by COGNISOFTO TECHNOLOGIES PRIVATE LIMITED.',
  path: '/disclaimer',
});

export default function DisclaimerPage() {
  const breadcrumbs = getBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Disclaimer', url: '/disclaimer' },
  ]);

  return (
    <div className="bg-[#0B0B0B] text-[#F8F6F2] min-h-screen pb-16 pt-28 px-4 sm:px-6 lg:px-8 selection:bg-[#FF9B36] selection:text-[#111111]">
      <JsonLd data={breadcrumbs} />
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF9B36]/10 border border-[#FF9B36]/25 text-[#FF9B36] font-mono text-xs font-bold uppercase tracking-wider mb-4">
            <AlertCircle className="w-3.5 h-3.5 text-[#FF9B36]" />
            TERMS &amp; NOTICES
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#F8F6F2] mb-4">
            Disclaimer
          </h1>
          <p className="text-xs font-mono text-[#918A80]">
            Last Updated: December 2026 • {siteConfig.name} ({siteConfig.legalName})
          </p>
        </div>

        {/* Content Body */}
        <div className="bg-[#181818] border border-[#33302C] rounded-3xl p-8 sm:p-12 space-y-8 text-sm text-[#C5BDB2] leading-relaxed shadow-2xl">
          <div>
            <h2 className="text-lg font-bold text-white mb-3">1. General Information Only</h2>
            <p>
              The content provided on {siteConfig.url} by {siteConfig.legalName} (operating as {siteConfig.name}) is for general informational purposes relating to commercial software products, custom software development, digital platforms, and business growth services.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-3">2. Product Demos &amp; Architecture Showcase</h2>
            <p>
              Demonstrations, sample data environments, visual previews, and architectural descriptions displayed on our website illustrate software capabilities and solution frameworks available for licensing or client customization. Specific deliverables, SLAs, and pricing are confirmed in final order summaries or executed client agreements.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-3">3. External Links</h2>
            <p>
              Our website may contain links to external third-party websites or payment gateway interfaces. {siteConfig.legalName} is not responsible for the content, privacy practices, or availability of external third-party websites.
            </p>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-2">
            <h2 className="text-lg font-bold text-white mb-2">Inquiries</h2>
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
              for further information.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
