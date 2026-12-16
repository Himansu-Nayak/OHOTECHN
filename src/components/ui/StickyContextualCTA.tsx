'use client';

import * as React from 'react';
import Link from 'next/link';
import { ExternalLink, Zap, PhoneCall, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

interface StickyContextualCTAProps {
  title: string;
  price?: string;
  badge?: string;
  demoUrl?: string;
  onOpenDemo?: () => void;
  buyUrl?: string;
  quoteUrl?: string;
}

export function StickyContextualCTA({
  title,
  price,
  badge = 'ENTERPRISE SOLUTION',
  demoUrl,
  onOpenDemo,
  buyUrl,
  quoteUrl = '/contact',
}: StickyContextualCTAProps) {
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled past 450px
      const scrolled = window.scrollY > 450;
      setIsVisible(scrolled);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Contextual Quick Actions Bar"
      className="fixed bottom-4 inset-x-0 z-40 flex justify-center px-3 sm:px-6 pointer-events-none animate-in slide-in-from-bottom-4 duration-300"
    >
      <div className="pointer-events-auto bg-[#111111]/95 backdrop-blur-xl border border-[#33302C] text-[#F8F6F2] rounded-full px-4 sm:px-6 py-2.5 sm:py-3 shadow-[0_16px_40px_rgba(0,0,0,0.65)] flex items-center justify-between gap-3 sm:gap-6 max-w-4xl w-full">
        {/* Title & Metadata */}
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="hidden sm:flex w-8 h-8 rounded-full bg-[#FF9B36]/15 border border-[#FF9B36]/30 items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4 text-[#FF9B36]" />
          </div>
          <div className="truncate">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold text-[#FF9B36] uppercase tracking-wider hidden md:inline">
                {badge}
              </span>
              {price && (
                <span className="text-xs font-mono font-black text-[#F8F6F2] bg-[#242424] border border-[#33302C] px-2 py-0.5 rounded-md">
                  {price}
                </span>
              )}
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-[#F8F6F2] truncate tracking-tight">{title}</h4>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Action 1: Launch Live Demo */}
          {onOpenDemo ? (
            <button
              type="button"
              onClick={onOpenDemo}
              className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#0B0B0B] font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center gap-1.5 cursor-pointer hover:-translate-y-0.5"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Launch Demo</span>
            </button>
          ) : demoUrl ? (
            <a
              href={demoUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#FF9B36] hover:bg-[#F28A22] text-[#0B0B0B] font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center gap-1.5 hover:-translate-y-0.5"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Launch Demo</span>
            </a>
          ) : null}

          {/* Action 2: Get Instant License / Buy */}
          {buyUrl ? (
            <Link
              href={buyUrl}
              className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#242424] hover:bg-[#2D2D2D] border border-[#33302C] hover:border-[#FF9B36]/50 text-[#F8F6F2] font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center gap-1.5 hover:-translate-y-0.5"
            >
              <Zap className="w-3.5 h-3.5 text-[#FF9B36]" />
              <span>Instant License</span>
            </Link>
          ) : (
            <Link
              href={quoteUrl}
              className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#242424] hover:bg-[#2D2D2D] border border-[#33302C] hover:border-[#FF9B36]/50 text-[#F8F6F2] font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center gap-1.5 hover:-translate-y-0.5"
            >
              <Zap className="w-3.5 h-3.5 text-[#FF9B36]" />
              <span>Get Scope Quote</span>
            </Link>
          )}

          {/* Action 3: Book Architecture Call */}
          <Link
            href="/book-demo"
            className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#181818] hover:bg-[#242424] text-[#C5BDB2] hover:text-[#F8F6F2] font-mono text-xs font-bold uppercase tracking-wider transition-all border border-[#292724] hover:-translate-y-0.5"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#FF9B36]" />
            <span>Architecture Call</span>
          </Link>
        </div>
      </div>
    </aside>
  );
}
