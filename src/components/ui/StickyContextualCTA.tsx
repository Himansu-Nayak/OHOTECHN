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
      <div className="pointer-events-auto bg-[#0d0d0e]/95 backdrop-blur-xl border border-white/15 text-white rounded-full px-4 sm:px-6 py-2.5 sm:py-3 shadow-[0_16px_40px_rgba(0,0,0,0.45)] flex items-center justify-between gap-3 sm:gap-6 max-w-4xl w-full">
        {/* Title & Metadata */}
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="hidden sm:flex w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/30 items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="truncate">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider hidden md:inline">
                {badge}
              </span>
              {price && (
                <span className="text-xs font-mono font-black text-white bg-white/10 px-2 py-0.5 rounded-md">
                  {price}
                </span>
              )}
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-white truncate tracking-tight">{title}</h4>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Action 1: Launch Live Demo */}
          {onOpenDemo ? (
            <button
              type="button"
              onClick={onOpenDemo}
              className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center gap-1.5 cursor-pointer hover:-translate-y-0.5"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Launch Demo</span>
            </button>
          ) : demoUrl ? (
            <a
              href={demoUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center gap-1.5 hover:-translate-y-0.5"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Launch Demo</span>
            </a>
          ) : null}

          {/* Action 2: Get Instant License / Buy */}
          {buyUrl ? (
            <Link
              href={buyUrl}
              className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-sky-600 hover:bg-sky-500 text-white font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center gap-1.5 hover:-translate-y-0.5"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Instant License</span>
            </Link>
          ) : (
            <Link
              href={quoteUrl}
              className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-sky-600 hover:bg-sky-500 text-white font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center gap-1.5 hover:-translate-y-0.5"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Get Scope Quote</span>
            </Link>
          )}

          {/* Action 3: Book Architecture Call */}
          <Link
            href="/book-demo"
            className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/15 text-slate-200 font-mono text-xs font-bold uppercase tracking-wider transition-all border border-white/10 hover:-translate-y-0.5"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Architecture Call</span>
          </Link>
        </div>
      </div>
    </aside>
  );
}
