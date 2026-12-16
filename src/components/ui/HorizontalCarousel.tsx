'use client';

import * as React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface HorizontalCarouselProps {
  children: React.ReactNode[];
  ariaLabel: string;
  itemClassName?: string;
  className?: string;
  darkControls?: boolean;
}

export function HorizontalCarousel({
  children,
  ariaLabel,
  itemClassName,
  className,
  darkControls = true,
}: HorizontalCarouselProps) {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(true);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const totalItems = React.Children.count(children);

  const updateScrollState = React.useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(maxScroll - el.scrollLeft > 8);

    const firstChild = el.firstElementChild as HTMLElement | null;
    if (firstChild) {
      const step = firstChild.offsetWidth + 20;
      const idx = Math.min(totalItems - 1, Math.max(0, Math.round(el.scrollLeft / step)));
      setActiveIndex(idx);
    }
  }, [totalItems]);

  React.useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const scrollByStep = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const firstChild = el.firstElementChild as HTMLElement | null;
    const step = firstChild ? firstChild.offsetWidth + 20 : Math.max(300, el.clientWidth * 0.75);
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollByStep('next');
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollByStep('prev');
    }
  };

  const btnStyle = darkControls
    ? 'bg-[#181818] border-[#33302C] text-[#F8F6F2] hover:border-[#FF9B36] hover:text-[#FF9B36]'
    : 'bg-white border-[#E5DFD5] text-[#111111] hover:border-[#111111]';

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className={cn('relative focus:outline-none', className)}
    >
      {/* Top Controls + Position Indicator */}
      <div className="flex items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className={darkControls ? 'text-[#C5BDB2]' : 'text-[#68635D]'}>
            {String(activeIndex + 1).padStart(2, '0')} / {String(totalItems).padStart(2, '0')}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByStep('prev')}
            disabled={!canScrollLeft}
            aria-label={`Previous item in ${ariaLabel}`}
            className={cn(
              'w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed',
              btnStyle
            )}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => scrollByStep('next')}
            disabled={!canScrollRight}
            aria-label={`Next item in ${ariaLabel}`}
            className={cn(
              'w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed',
              btnStyle
            )}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Scrollable Track with Snap & Touch Swipe */}
      <div
        ref={trackRef}
        onScroll={updateScrollState}
        className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-3 scrollbar-none"
      >
        {React.Children.map(children, (child, idx) => (
          <div
            key={idx}
            className={cn('snap-start shrink-0', itemClassName || 'w-[85%] sm:w-[46%] lg:w-[32%]')}
          >
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
