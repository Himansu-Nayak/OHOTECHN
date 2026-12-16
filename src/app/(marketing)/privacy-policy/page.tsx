import * as React from 'react';
import Link from 'next/link';
import { ShieldCheck, Info } from 'lucide-react';
import { Metadata } from 'next';
import { buildMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy & Data Protection',
  description: 'Privacy policy and data protection practices for OHO TECH, operated by COGNISOFTO TECHNOLOGIES PRIVATE LIMITED.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  const breadcrumbs = getBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Privacy Policy', url: '/privacy-policy' },
  ]);

  return (
    <div className="bg-[#0B0B0B] text-[#F8F6F2] min-h-screen pb-16 pt-28 px-4 sm:px-6 lg:px-8 selection:bg-[#FF9B36] selection:text-[#111111]">
      <JsonLd data={breadcrumbs} />
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF9B36]/10 border border-[#FF9B36]/25 text-[#FF9B36] font-mono text-xs font-bold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-[#FF9B36]" />
            LEGAL DOCUMENTATION
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#F8F6F2] mb-4">
            Privacy Policy
          </h1>
          <p className="text-xs font-mono text-[#918A80]">
            Last Updated: December 2026 • {siteConfig.name} ({siteConfig.legalName})
          </p>
        </div>

        {/* Legal Notice Box */}
        <div className="p-4 rounded-2xl bg-[#181818] border border-[#33302C] text-[#C5BDB2] text-xs leading-relaxed flex items-start gap-3 mb-8">
          <Info className="w-4 h-4 text-[#FF9B36] shrink-0 mt-0.5" />
          <div>
            <strong className="text-[#F8F6F2]">Operating Entity:</strong> This Privacy Policy governs{' '}
            <strong className="text-[#F8F6F2]">{siteConfig.url}</strong> and the{' '}
            <strong className="text-[#F8F6F2]">{siteConfig.name}</strong> platform, owned and operated by{' '}
            <strong className="text-[#F8F6F2]">{siteConfig.legalName}</strong>. For enterprise client engagements, executed Data Processing Addendums (DPA) or Non-Disclosure Agreements (NDA) apply alongside this policy.
          </div>
        </div>

        {/* Content Body */}
        <div className="bg-[#181818] border border-[#33302C] rounded-3xl p-8 sm:p-12 space-y-8 text-sm text-[#C5BDB2] leading-relaxed shadow-2xl">
          <div>
            <h2 className="text-lg font-bold text-white mb-3">1. Information We Collect</h2>
            <p className="mb-3">
              {siteConfig.legalName} (operating as {siteConfig.name}) collects only the information necessary to respond to business enquiries, provide software product accounts, process orders, and deliver custom engineering or digital services. Depending on how you interact with our website, this may include:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
              <li>
                <strong className="text-white">Enquiry &amp; Consultation Forms:</strong> Name, work email address, phone number, organization name, and project scope details submitted on our Contact, Quote Request, or Demo Booking pages.
              </li>
              <li>
                <strong className="text-white">Customer Accounts &amp; Licensing Portal:</strong> Name, email address, phone number, authentication identifiers, and license/device activation metadata when you register or sign in to manage products, downloads, or support tickets.
              </li>
              <li>
                <strong className="text-white">Order &amp; Billing Details:</strong> Contact phone number, billing/deployment address, selected software products or plans, and tax invoicing information submitted during checkout.
              </li>
              <li>
                <strong className="text-white">Technical &amp; Session Data:</strong> Essential cookies, local browser storage (such as shopping cart and session state), and standard request logs required for security and platform functionality.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-3">2. How We Use Collected Information</h2>
            <p>
              We use collected information strictly to communicate regarding your enquiries, prepare technical proposals, process software product orders and tax invoices, provision software licenses and downloads, provide customer support, maintain account security, and improve platform reliability.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-3">3. Payment-Related Data Handling</h2>
            <p className="mb-3">
              Online payments on {siteConfig.name} are processed through supported third-party payment gateways (including Cashfree Payments and Razorpay) or via direct UPI / bank transfer reference verification.
            </p>
            <p>
              {siteConfig.legalName} does <strong className="text-white">not</strong> collect, store, or process raw debit/credit card numbers, CVV/CVC security codes, or internet banking passwords on its own servers. Sensitive payment credentials are entered directly into and handled by the respective payment gateway provider. Our systems retain only order identifiers, payment status, transaction/UTR references, and billing contact details required for verification, accounting, and customer support.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-3">4. Data Protection &amp; Access Controls</h2>
            <p>
              We protect website traffic using HTTPS/TLS encryption in transit and apply role-based access controls, token-based session verification, and administrative safeguards to help protect user and order records from unauthorized access, misuse, or disclosure.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-3">5. Third-Party Service Providers</h2>
            <p>
              We do not sell, rent, or trade personal information to third parties. Information is shared only with essential service providers—such as cloud hosting, authentication, transactional email delivery, and payment gateway processors—solely as needed to operate our services and fulfill customer requests.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-3">6. Data Retention &amp; Your Rights</h2>
            <p>
              We retain enquiry, account, and transaction records only for as long as needed to deliver requested services, maintain active software licenses, resolve disputes, and meet applicable accounting or legal obligations. You may request access to, correction of, or deletion of your personal information (subject to statutory record-keeping requirements) by contacting us directly.
            </p>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-2">
            <h2 className="text-lg font-bold text-white mb-2">Contact Us Regarding Privacy</h2>
            <p>
              <strong className="text-white">{siteConfig.name}</strong> — Operated by{' '}
              <strong className="text-white">{siteConfig.legalName}</strong>
            </p>
            <p>
              Email:{' '}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-emerald-400 font-mono font-bold hover:underline"
              >
                {siteConfig.contact.email}
              </a>
            </p>
            <p>
              Phone:{' '}
              <a
                href={`tel:${siteConfig.contact.phoneHref}`}
                className="text-emerald-400 font-mono font-bold hover:underline"
              >
                {siteConfig.contact.phone}
              </a>
            </p>
            <p className="text-xs text-slate-400 pt-1">
              See also our{' '}
              <Link href="/cookie-policy" className="text-emerald-400 hover:underline">Cookie Policy</Link>,{' '}
              <Link href="/terms-and-conditions" className="text-emerald-400 hover:underline">Terms &amp; Conditions</Link>, and{' '}
              <Link href="/refund-cancellation" className="text-emerald-400 hover:underline">Refund &amp; Cancellation Policy</Link>.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
