'use client';

import * as React from 'react';
import { ShieldCheck } from 'lucide-react';
import type { Cart } from '@/api/types/order.types';
import { getSafeCartItemUnitPrice, formatInr } from '@/utils/cartUtils';

export interface CheckoutAmountBreakdownProps {
  cart: Cart | null;
  formattedTotal: string;
}

export function CheckoutAmountBreakdown({
  cart,
  formattedTotal,
}: CheckoutAmountBreakdownProps) {
  const itemCount = cart?.items?.length || 0;
  const rawTotal = cart?.items?.reduce((sum, item) => sum + (getSafeCartItemUnitPrice(item) * item.quantity), 0) || 0;
  
  // Calculate 18% GST breakdown (inclusive pricing)
  const taxableBase = Math.round((rawTotal / 1.18) * 100) / 100;
  const gstAmount = Math.round((rawTotal - taxableBase) * 100) / 100;

  return (
    <div className="lg:col-span-5" id="amount-breakdown-section">
      <div className="bg-[#181818] border border-[#33302C] rounded-[28px] p-6 sm:p-8 shadow-2xl space-y-4 sticky top-28 text-[#F8F6F2]">
        <div className="flex items-center justify-between pb-3 border-b border-[#33302C]">
          <h3 className="text-base font-black text-[#F8F6F2] tracking-tight">
            Order Summary ({itemCount} {itemCount === 1 ? 'platform' : 'platforms'})
          </h3>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-[#FF9B36]/10 text-[#FF9B36] px-2.5 py-0.5 rounded-full border border-[#FF9B36]/25">
            GST-INVOICED (INR ₹)
          </span>
        </div>

        <div className="max-h-64 overflow-y-auto space-y-3 pr-1">
          {cart?.items?.map((item) => {
            const unitPrice = getSafeCartItemUnitPrice(item);
            return (
              <div key={item.id} className="flex justify-between items-center text-xs pb-2 border-b border-[#292724] last:border-0">
                <div>
                  <div className="font-bold text-[#F8F6F2]">{item.product?.name || `Product #${item.id}`}</div>
                  {item.productPlan && (
                    <div className="text-[10px] text-[#FF9B36] font-mono font-medium">Plan: {item.productPlan.name}</div>
                  )}
                  <div className="text-[10px] text-[#918A80] font-mono">
                    Qty: {item.quantity} × {formatInr(unitPrice)}
                  </div>
                </div>
                <div className="font-black text-[#F8F6F2] font-mono">
                  {formatInr(unitPrice * item.quantity)}
                </div>
              </div>
            );
          })}
        </div>

        {/* Enterprise GST Breakdown */}
        <div className="pt-3 border-t border-[#33302C] space-y-2 text-xs font-mono">
          <div className="flex justify-between text-[#C5BDB2]">
            <span>Taxable Value (Base)</span>
            <span className="font-bold text-[#F8F6F2]">{formatInr(taxableBase)}</span>
          </div>
          <div className="flex justify-between text-[#C5BDB2]">
            <span>GST (18% Standard SAC/HSN)</span>
            <span className="font-bold text-[#F3D0A1]">{formatInr(gstAmount)}</span>
          </div>
          <div className="flex justify-between font-extrabold text-[#F8F6F2] text-sm pt-2 border-t border-[#33302C]">
            <span>Total Amount Payable</span>
            <span className="text-lg text-[#FF9B36] font-mono font-black">{formattedTotal}</span>
          </div>
          <div className="text-[10px] text-[#918A80]">
            All prices in Indian Rupees (₹) inclusive of 18% GST. Formal B2B GST tax invoice generated automatically upon payment settlement.
          </div>
        </div>

        <div className="p-3.5 bg-[#28B879]/10 rounded-2xl border border-[#28B879]/25 text-[#28B879] text-[11px] font-medium flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#28B879] shrink-0" />
          <span>Server-Side Verified Price &amp; Instant Entitlement License.</span>
        </div>
      </div>
    </div>
  );
}
