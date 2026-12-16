import * as React from 'react';
import Link from 'next/link';
import { FileText, Info } from 'lucide-react';
import { Metadata } from 'next';
import { buildMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = buildMetadata({
  title: 'Terms & Conditions',
  description: 'Terms and conditions governing website usage, software product purchases, and custom engineering services offered by OHO TECH (COGNISOFTO TECHNOLOGIES PRIVATE LIMITED).',
  path: '/terms-and-conditions',
});

export default function TermsAndConditionsPage() {
  const breadcrumbs = getBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Terms & Conditions', url: '/terms-and-conditions' },
  ]);

  return (
    <div className="bg-[#0B0B0B] text-[#F8F6F2] min-h-screen pb-16 pt-28 px-4 sm:px-6 lg:px-8 selection:bg-[#FF9B36] selection:text-[#111111]">
      <JsonLd data={breadcrumbs} />
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF9B36]/10 border border-[#FF9B36]/25 text-[#FF9B36] font-mono text-xs font-bold uppercase tracking-wider mb-4">
            <FileText className="w-3.5 h-3.5 text-[#FF9B36]" />
            LEGAL DOCUMENTATION
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#F8F6F2] mb-4">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs font-mono text-[#918A80]">
            Last Updated: December 2026 • {siteConfig.name} ({siteConfig.legalName})
          </p>
        </div>

        {/* Legal Disclaimer Box */}
        <div className="p-4 rounded-2xl bg-[#181818] border border-[#33302C] text-[#C5BDB2] text-xs leading-relaxed flex items-start gap-3 mb-8">
          <Info className="w-4 h-4 text-[#FF9B36] shrink-0 mt-0.5" />
          <div>
            <strong className="text-[#F8F6F2]">Legal Entity:</strong> This website ({siteConfig.url}) and the{' '}
            <strong className="text-[#F8F6F2]">{siteConfig.name}</strong> brand are owned and operated by{' '}
            <strong className="text-[#F8F6F2]">{siteConfig.legalName}</strong>. Executed Master Services Agreements (MSA) and Statements of Work (SOW) govern custom enterprise engagements and supersede general website terms where applicable.
          </div>
        </div>

        {/* Content Body */}
        <div className="bg-[#181818] border border-[#33302C] rounded-3xl p-8 sm:p-12 space-y-8 text-sm text-[#C5BDB2] leading-relaxed shadow-2xl">
          <div>
            <h2 className="text-lg font-bold text-white mb-3">1. Website Usage &amp; Account Responsibilities</h2>
            <p>
              By accessing {siteConfig.url}, you agree to use this website solely for lawful business evaluation, product licensing, or service enquiry purposes. When creating an account or submitting an order or enquiry form, you agree to provide accurate contact and billing information and to safeguard your account credentials. You may not attempt to disrupt platform availability, bypass security controls, or scrape protected content.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-3">2. Products &amp; Services Offered</h2>
            <p>
              {siteConfig.legalName}, operating under the brand name {siteConfig.name}, provides: (a) pre-engineered commercial software products, license plans, and digital downloads listed in our product catalog, and (b) custom software engineering, web and mobile application development, ERP/EMR/POS integration, cloud deployment, and digital growth services as defined in approved client proposals or contracts.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-3">3. Pricing, Payments &amp; Order Fulfillment</h2>
            <p>
              Listed prices for commercial software products and plans are displayed in Indian Rupees (INR) and, as indicated at checkout, include applicable 18% GST. Online payments may be completed through supported payment gateways (such as Cashfree Payments and Razorpay) or verified direct UPI / bank transfer. Order confirmation, license key provisioning, and digital download access are activated after server-side payment verification.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-3">4. Intellectual Property Rights</h2>
            <p>
              For custom software projects, client-specific deliverables and codebases are assigned in accordance with the terms of the executed project agreement upon full settlement of applicable invoices. For commercial software products and pre-built platform licenses, rights are governed by the selected product license plan. All website trademarks, brand assets, and proprietary frameworks remain the property of {siteConfig.legalName} or their respective licensors.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-3">5. Cancellations &amp; Refunds</h2>
            <p>
              Project cancellations, subscription renewals, and refund eligibility for online software orders are governed by our{' '}
              <Link href="/refund-cancellation" className="text-emerald-400 hover:underline font-medium">
                Refund &amp; Cancellation Policy
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-3">6. Limitation of Liability</h2>
            <p>
              {siteConfig.legalName} provides software products and engineering services with reasonable professional care and skill. To the extent permitted by applicable law, {siteConfig.legalName} is not liable for indirect, incidental, or consequential damages arising from third-party hosting or payment network outages, external API modifications, or misuse of software outside documented specifications.
            </p>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-2">
            <h2 className="text-lg font-bold text-white mb-2">Support &amp; Legal Contact</h2>
            <p>
              <strong className="text-white">{siteConfig.name}</strong> — Operated by{' '}
              <strong className="text-white">{siteConfig.legalName}</strong>
            </p>
            <p>
              Email:{' '}
              <a href={`mailto:${siteConfig.contact.email}`} className="text-emerald-400 font-mono font-bold hover:underline">
                {siteConfig.contact.email}
              </a>
            </p>
            <p>
              Phone:{' '}
              <a href={`tel:${siteConfig.contact.phoneHref}`} className="text-emerald-400 font-mono font-bold hover:underline">
                {siteConfig.contact.phone}
              </a>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
