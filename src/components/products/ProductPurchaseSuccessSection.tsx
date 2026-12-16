'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Check,
  Copy,
  Monitor,
  ArrowRight,
  Download,
} from 'lucide-react';

export interface ProductPurchaseSuccessSectionProps {
  productName: string;
  planName?: string;
  activationLimit?: number;
  purchasedOrderId: number | null;
  demoCustomerEmail: string;
  generatedKey: string | null;
  isCopiedKey: boolean;
  onCopyKey: () => void;
  onDownloadInvoice: () => void;
  onResetPurchase: () => void;
}

export function ProductPurchaseSuccessSection({
  productName,
  planName = 'Commercial Perpetual',
  activationLimit = 1,
  purchasedOrderId,
  demoCustomerEmail,
  generatedKey,
  isCopiedKey,
  onCopyKey,
  onDownloadInvoice,
  onResetPurchase,
}: ProductPurchaseSuccessSectionProps) {
  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
      {/* Status Banner */}
      <div className="p-6 rounded-[28px] bg-[#181818] border border-[#28B879]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#28B879] text-[#0B0B0B] flex items-center justify-center shrink-0 shadow-lg shadow-[#28B879]/30">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#28B879]/15 text-[#28B879] font-mono text-[11px] font-bold uppercase tracking-wider mb-1 border border-[#28B879]/30">
              <Sparkles className="w-3 h-3 text-[#28B879]" /> Payment Confirmed (₹ INR) &amp; Subscription Active
            </div>
            <h3 className="text-2xl font-black text-[#F8F6F2]">
              Congratulations! Your Software License is Generated
            </h3>
            <p className="text-xs text-[#C5BDB2] font-medium">
              Order #ORD-{purchasedOrderId} has been verified and settled in full. Your software seat is ready for immediate PC activation.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-2 text-xs font-mono font-bold shrink-0">
          <span className="px-3 py-1 rounded-full bg-[#28B879] text-[#0B0B0B] flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" /> STATUS: ACTIVE
          </span>
          <span className="px-3 py-1 rounded-full bg-[#242424] text-[#28B879] border border-[#33302C]">
            SUBSCRIPTION: ACTIVE
          </span>
        </div>
      </div>

      {/* Cryptographic Key Box */}
      <div className="p-8 rounded-[32px] bg-[#111111] text-[#F8F6F2] border border-[#FF9B36]/45 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF9B36]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#292724]">
            <div>
              <span className="text-[11px] font-mono font-bold tracking-widest text-[#FF9B36] uppercase">
                AUTHORITATIVE CRYPTOGRAPHIC LICENSE KEY
              </span>
              <h4 className="text-xl font-black text-[#F8F6F2]">{productName}</h4>
            </div>

            <div className="text-xs font-mono text-[#918A80]">
              Plan: <span className="text-[#F8F6F2] font-bold">{planName}</span> • Seats: <span className="text-[#FF9B36] font-bold">{activationLimit} Device(s)</span>
            </div>
          </div>

          {/* Monospace Key Display */}
          <div className="p-5 rounded-2xl bg-[#0B0B0B]/80 border border-[#FF9B36]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="font-mono font-extrabold text-xl sm:text-2xl text-[#FF9B36] tracking-wider break-all select-all">
              {generatedKey}
            </div>

            <button
              type="button"
              onClick={onCopyKey}
              className={`px-5 py-3 rounded-xl font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer shadow-md ${
                isCopiedKey
                  ? 'bg-[#28B879] text-[#0B0B0B] shadow-[#28B879]/30'
                  : 'bg-[#FF9B36] hover:bg-[#F28A22] text-[#0B0B0B]'
              }`}
            >
              {isCopiedKey ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>COPIED!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>COPY KEY</span>
                </>
              )}
            </button>
          </div>

          {/* Clear Step-by-Step Guide for PC Desktop Software Activation */}
          <div className="p-6 rounded-2xl bg-[#181818] border border-[#33302C] space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#FF9B36] uppercase tracking-wider">
              <Monitor className="w-4 h-4" />
              <span>How to Unlock &amp; Activate the Software on Your PC / Laptop:</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-sans">
              <div className="p-3.5 rounded-xl bg-[#0B0B0B] border border-[#292724]">
                <div className="text-[10px] font-mono font-bold text-[#918A80] mb-1">STEP 1</div>
                <div className="font-bold text-[#F8F6F2] mb-1">Launch Software</div>
                <p className="text-[11px] text-[#918A80] leading-normal">
                  Open or launch your installed desktop software application on your PC.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#0B0B0B] border border-[#292724]">
                <div className="text-[10px] font-mono font-bold text-[#918A80] mb-1">STEP 2</div>
                <div className="font-bold text-[#F8F6F2] mb-1">Sign In at Startup</div>
                <p className="text-[11px] text-[#918A80] leading-normal">
                  Log in with your customer account email (<span className="text-[#FF9B36] font-mono">{demoCustomerEmail}</span>).
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#0B0B0B] border border-[#292724]">
                <div className="text-[10px] font-mono font-bold text-[#918A80] mb-1">STEP 3</div>
                <div className="font-bold text-[#F8F6F2] mb-1">Enter License Key</div>
                <p className="text-[11px] text-[#918A80] leading-normal">
                  At the startup activation prompt, paste your generated key: <span className="text-[#FF9B36] font-mono">{generatedKey}</span>.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#0B0B0B] border border-[#292724]">
                <div className="text-[10px] font-mono font-bold text-[#918A80] mb-1">STEP 4</div>
                <div className="font-bold text-[#F8F6F2] mb-1">Subscription Active</div>
                <p className="text-[11px] text-[#918A80] leading-normal">
                  Hardware ID activates automatically, all features unlock, and your subscription is active!
                </p>
              </div>
            </div>
          </div>

          {/* Action Links */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/my-products?newPurchase=true"
                className="py-3 px-6 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#0B0B0B] font-bold text-xs uppercase tracking-wider transition-all shadow-md flex items-center gap-2"
              >
                <span>Open Customer Portal (/my-products)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={onDownloadInvoice}
                className="py-3 px-5 rounded-full bg-[#242424] hover:bg-[#2D2D2D] text-[#F8F6F2] font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer border border-[#33302C]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Tax Invoice (PDF)</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onResetPurchase}
              className="text-xs font-mono font-bold text-[#918A80] hover:text-[#F8F6F2] underline cursor-pointer"
            >
              + Purchase Another License / Package
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
