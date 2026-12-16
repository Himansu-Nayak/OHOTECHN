'use client';

import * as React from 'react';
import Link from 'next/link';
import { X, ArrowRight, ShieldCheck, Check, Sparkles, Scale, ExternalLink } from 'lucide-react';
import { ProductDto } from '@/api/types';
import { formatInr } from '@/utils/cartUtils';
import { DemoIcon } from './DemoIcon';

interface ProductComparisonDrawerProps {
  selectedProducts: ProductDto[];
  onRemove: (id: number) => void;
  onClear: () => void;
  onOpenLiveDemo: (prod: ProductDto) => void;
}

export function ProductComparisonDrawer({
  selectedProducts,
  onRemove,
  onClear,
  onOpenLiveDemo,
}: ProductComparisonDrawerProps) {
  const [isOpenModal, setIsOpenModal] = React.useState(false);

  if (selectedProducts.length === 0) return null;

  return (
    <>
      {/* Floating Bottom Comparison Dock */}
      <div className="fixed bottom-6 inset-x-0 z-40 flex justify-center px-4 pointer-events-none animate-in slide-in-from-bottom duration-300">
        <div className="pointer-events-auto bg-[#111111]/95 backdrop-blur-xl border border-[#33302C] text-[#F8F6F2] rounded-full px-4 sm:px-6 py-3 shadow-[0_16px_40px_rgba(0,0,0,0.65)] flex items-center gap-3 sm:gap-6 max-w-2xl w-full justify-between">
          <div className="flex items-center gap-2 sm:gap-3 overflow-hidden">
            <div className="w-8 h-8 rounded-full bg-[#FF9B36]/15 border border-[#FF9B36]/30 flex items-center justify-center shrink-0">
              <Scale className="w-4 h-4 text-[#FF9B36]" />
            </div>
            <div className="text-xs font-mono">
              <span className="font-bold text-[#F8F6F2]">{selectedProducts.length}</span>
              <span className="text-[#918A80] hidden sm:inline"> of 3 platforms selected</span>
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
              {selectedProducts.map((p) => (
                <span
                  key={p.id}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#181818] text-[11px] font-medium text-[#C5BDB2] border border-[#33302C] whitespace-nowrap"
                >
                  <DemoIcon slug={p.name} category={p.categoryName} size={11} className="text-[#FF9B36]" />
                  <span className="max-w-[100px] truncate">{p.name}</span>
                  <button
                    type="button"
                    onClick={() => onRemove(p.id)}
                    className="hover:text-[#EF5B5B] p-0.5 transition-colors"
                    aria-label={`Remove ${p.name}`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onClear}
              className="text-[11px] font-mono text-[#918A80] hover:text-[#F8F6F2] px-2 py-1 transition-colors"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setIsOpenModal(true)}
              className="px-4 py-2 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#0B0B0B] font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:-translate-y-0.5"
            >
              Compare Side-by-Side
            </button>
          </div>
        </div>
      </div>

      {/* Side-by-Side Comparison Modal */}
      {isOpenModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
          <div
            className="fixed inset-0 bg-[#0B0B0B]/85 backdrop-blur-md transition-opacity"
            onClick={() => setIsOpenModal(false)}
          />

          <div className="relative w-full max-w-5xl bg-[#111111] text-[#F8F6F2] border border-[#33302C] rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden z-10 my-auto animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="flex items-center justify-between pb-6 border-b border-[#292724]">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF9B36]/15 border border-[#FF9B36]/30 text-[#FF9B36] font-mono text-[10px] font-bold uppercase tracking-wider mb-2">
                  <Sparkles className="w-3 h-3" />
                  TECHNICAL PLATFORM BENCHMARK
                </div>
                <h2 className="text-2xl sm:text-3xl font-black tracking-[-0.03em] text-[#F8F6F2]">
                  Side-by-Side Architecture Comparison
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsOpenModal(false)}
                className="p-2 rounded-full bg-[#181818] text-[#C5BDB2] hover:text-[#F8F6F2] transition-colors border border-[#33302C]"
                aria-label="Close comparison"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Comparison Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 overflow-x-auto">
              {selectedProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="bg-[#181818] border border-[#33302C] rounded-2xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#918A80] mb-2">
                      <span className="uppercase text-[#FF9B36] font-bold">{prod.categoryName || 'Enterprise'}</span>
                      <span>PROD-0{prod.id}</span>
                    </div>

                    <h3 className="text-lg font-bold text-[#F8F6F2] mb-2 leading-snug">{prod.name}</h3>
                    <p className="text-xs text-[#918A80] leading-relaxed mb-4 line-clamp-3">
                      {prod.description}
                    </p>

                    <div className="p-3 rounded-xl bg-[#111111] border border-[#292724] mb-4 font-mono">
                      <div className="text-[10px] text-[#918A80] uppercase">Starting Price</div>
                      <div className="text-xl font-black text-[#F8F6F2]">{formatInr(prod.price || 29000)}</div>
                      <div className="text-[10px] text-[#28B879] font-bold flex items-center gap-1 mt-1">
                        <ShieldCheck className="w-3 h-3" /> Perpetual Source Rights
                      </div>
                    </div>

                    {/* Technical Matrix */}
                    <div className="space-y-2 text-xs font-mono text-[#C5BDB2] border-t border-[#292724] pt-4">
                      <div className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#FF9B36] shrink-0" />
                        <span>Single-Tenant PostgreSQL 17</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#FF9B36] shrink-0" />
                        <span>Spring Boot 4.1 Backend Engine</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#FF9B36] shrink-0" />
                        <span>Hardware Cryptographic Licensing</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#FF9B36] shrink-0" />
                        <span>24/7 SLA Engineering Desk</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 space-y-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsOpenModal(false);
                        onOpenLiveDemo(prod);
                      }}
                      className="w-full py-2.5 px-3 rounded-xl bg-[#FF9B36] hover:bg-[#F28A22] text-[#0B0B0B] font-mono text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5"
                    >
                      <span>Live Test-Drive</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                    <Link
                      href={`/products/${prod.id}`}
                      className="w-full py-2.5 px-3 rounded-xl bg-[#242424] hover:bg-[#2D2D2D] border border-[#33302C] text-[#F8F6F2] font-mono text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 text-center"
                    >
                      <span>View Full Specs</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
