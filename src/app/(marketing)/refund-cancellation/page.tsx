import * as React from 'react';
import Link from 'next/link';
import { RefreshCw, Info } from 'lucide-react';
import { Metadata } from 'next';
import { buildMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = buildMetadata({
  title: 'Refund & Cancellation Policy',
  description: 'Refund, cancellation, and payment support terms for OHO TECH (COGNISOFTO TECHNOLOGIES PRIVATE LIMITED) software licenses, subscriptions, and custom engineering services.',
  path: '/refund-cancellation',
});

export default function RefundCancellationPage() {
  const breadcrumbs = getBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Refund & Cancellation Policy', url: '/refund-cancellation' },
  ]);

  return (
    <div className="bg-[#0B0B0B] text-[#F8F6F2] min-h-screen pb-16 pt-28 px-4 sm:px-6 lg:px-8 selection:bg-[#FF9B36] selection:text-[#111111]">
      <JsonLd data={breadcrumbs} />
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF9B36]/10 border border-[#FF9B36]/25 text-[#FF9B36] font-mono text-xs font-bold uppercase tracking-wider mb-4">
            <RefreshCw className="w-3.5 h-3.5 text-[#FF9B36]" />
            COMMERCIAL &amp; PAYMENT POLICY
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#F8F6F2] mb-4">
            Refund &amp; Cancellation Policy
          </h1>
          <p className="text-xs font-mono text-[#918A80]">
            Last Updated: December 2026 • {siteConfig.name} ({siteConfig.legalName})
          </p>
        </div>

        {/* Info Box */}
        <div className="p-4 rounded-2xl bg-[#181818] border border-[#33302C] text-[#C5BDB2] text-xs leading-relaxed flex items-start gap-3 mb-8">
          <Info className="w-4 h-4 text-[#FF9B36] shrink-0 mt-0.5" />
          <div>
            <strong className="text-[#F8F6F2]">Policy Scope:</strong> This policy applies to online software product purchases, license subscriptions, and custom software development services offered by{' '}
            <strong className="text-[#F8F6F2]">{siteConfig.name}</strong>, operated by{' '}
            <strong className="text-[#F8F6F2]">{siteConfig.legalName}</strong>.
          </div>
        </div>

        {/* Content Body */}
        <div className="bg-[#181818] border border-[#33302C] rounded-3xl p-8 sm:p-12 space-y-8 text-sm text-[#C5BDB2] leading-relaxed shadow-2xl">
          <div>
            <h2 className="text-lg font-bold text-white mb-3">1. Online Software Products &amp; License Purchases</h2>
            <p className="mb-3">
              Commercial software packages, license keys, and downloadable deployment artifacts purchased through {siteConfig.url} are digital goods provisioned after payment verification.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
              <li>
                <strong className="text-white">Non-Refundable After Provisioning:</strong> Once a software license key is issued or downloadable source/installer files have been provisioned or accessed, the purchase is non-refundable except in the verified scenarios below.
              </li>
              <li>
                <strong className="text-white">Eligible Exceptions:</strong> A refund may be requested if (i) a duplicate payment was charged for the same order, (ii) a payment was debited from your bank or card due to a gateway error without order activation, or (iii) the purchased license or software package could not be provisioned by our support team.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-3">2. Custom Development &amp; Service Engagements</h2>
            <p className="mb-3">
              Custom software development, web/mobile engineering, and digital growth engagements are billed according to milestone deliverables defined in approved project proposals or agreements.
            </p>
            <p>
              Due to engineering capacity and architecture work allocated upfront, initial deposits covering discovery, architecture design, and sprint initialization are non-refundable once project work has commenced.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-3">3. Cancellation Procedure</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
              <li>
                <strong className="text-white">Subscriptions &amp; Recurring Plans:</strong> Active recurring software subscriptions may be cancelled prior to the next billing renewal cycle via your{' '}
                <Link href="/subscriptions" className="text-emerald-400 hover:underline">Subscriptions</Link>{' '}
                page or by emailing{' '}
                <a href={`mailto:${siteConfig.contact.email}`} className="text-emerald-400 font-mono hover:underline">
                  {siteConfig.contact.email}
                </a>
                . Unused portions of an already active billing cycle are non-refundable.
              </li>
              <li>
                <strong className="text-white">Custom Projects:</strong> Clients may request project cancellation by sending written notice to{' '}
                <a href={`mailto:${siteConfig.contact.email}`} className="text-emerald-400 font-mono hover:underline">
                  {siteConfig.contact.email}
                </a>
                . Upon receipt, work stops and only completed development hours and unbilled milestone progress up to the notice date are payable.
              </li>
              <li>
                <strong className="text-white">Pending / Unpaid Checkout Orders:</strong> Checkout orders that have not yet been paid or verified can be cancelled prior to payment completion without charge.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-3">4. Refund Request &amp; Processing Procedure</h2>
            <p className="mb-3">
              To request a billing review or refund for a duplicate charge, failed transaction debit, or eligible exception, email{' '}
              <a href={`mailto:${siteConfig.contact.email}`} className="text-emerald-400 font-mono hover:underline">
                {siteConfig.contact.email}
              </a>{' '}
              or call{' '}
              <a href={`tel:${siteConfig.contact.phoneHref}`} className="text-emerald-400 font-mono hover:underline">
                {siteConfig.contact.phone}
              </a>{' '}
              with your Order ID, registered account email, payment date, and gateway/UTR transaction reference.
            </p>
            <p>
              Once verified against our order and payment gateway records, approved refunds are initiated back to the original payment method. Final credit reflection depends on the settlement cycle of the payment gateway (such as Cashfree Payments or Razorpay) and the customer&apos;s issuing bank or card network.
            </p>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-2">
            <h2 className="text-lg font-bold text-white mb-2">Payment &amp; Billing Assistance</h2>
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
