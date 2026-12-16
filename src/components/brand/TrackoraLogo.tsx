'use client';

import * as React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export type TrackoraLogoVariant = 'horizontal' | 'icon' | 'compact';
export type TrackoraLogoTheme = 'dark' | 'light' | 'mono';

export interface TrackoraLogoProps {
  variant?: TrackoraLogoVariant;
  theme?: TrackoraLogoTheme;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  showOwnership?: boolean;
  className?: string;
}

const ICON_SIZES = {
  sm: 32,
  md: 40,
  lg: 48,
  xl: 60,
};

const WORDMARK_SIZES = {
  sm: 'text-base tracking-[0.16em]',
  md: 'text-xl tracking-[0.18em]',
  lg: 'text-2xl tracking-[0.20em]',
  xl: 'text-3xl sm:text-4xl tracking-[0.20em]',
};

/**
 * Authoritative Original TRACKORA Logo Mark:
 * Renders the verified original Trackora asset (shield, orange tracking orbit,
 * pixel accents, and TRACKORA wordmark) without distortion or fabricated SVG T-marks.
 */
export function TrackoraMark({
  size = 40,
  theme = 'dark',
  className,
}: {
  size?: number;
  theme?: TrackoraLogoTheme;
  className?: string;
}) {
  const isLight = theme === 'light';
  const isMono = theme === 'mono';

  return (
    <span
      style={{ width: size, height: size }}
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-0.5',
        isLight ? 'border border-[#33302C]/20 shadow-sm' : 'border border-white/15 shadow-sm',
        isMono && 'grayscale contrast-125',
        className
      )}
    >
      <Image
        src="/trackora-logo.webp"
        alt="TRACKORA — Track Smarter. Protect Better."
        width={size}
        height={size}
        className="h-full w-full object-contain"
        priority={size >= 48}
      />
    </span>
  );
}

export function TrackoraLogo({
  variant = 'horizontal',
  theme = 'dark',
  size = 'md',
  showTagline = false,
  showOwnership = false,
  className,
}: TrackoraLogoProps) {
  const iconSize = ICON_SIZES[size];
  const wordmarkClass = WORDMARK_SIZES[size];

  const isLight = theme === 'light';
  const isMono = theme === 'mono';

  const textPrimary = isMono
    ? 'text-current'
    : isLight
      ? 'text-[#111111]'
      : 'text-[#F8F6F2]';

  const textAccent = isMono ? 'text-current' : 'text-[#FF9B36]';
  const textMuted = isMono
    ? 'text-current opacity-75'
    : isLight
      ? 'text-[#4A4640]'
      : 'text-[#C5BDB2]';

  if (variant === 'icon') {
    return <TrackoraMark size={iconSize} theme={theme} className={className} />;
  }

  return (
    <div className={cn('inline-flex items-center gap-3 select-none', className)}>
      <TrackoraMark size={iconSize} theme={theme} />

      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'font-display font-extrabold uppercase',
              wordmarkClass,
              textPrimary
            )}
          >
            TRACK<span className={textAccent}>ORA</span>
          </span>
          {variant === 'compact' && (
            <span
              className={cn(
                'px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider border',
                isLight
                  ? 'border-[#33302C]/20 text-[#33302C] bg-[#EBE8E2]'
                  : 'border-[#FF9B36]/30 text-[#FF9B36] bg-[#FF9B36]/10'
              )}
            >
              OHO
            </span>
          )}
        </div>

        {showTagline && (
          <span className={cn('text-[11px] font-medium tracking-wide mt-1', textAccent)}>
            Track Smarter. Protect Better.
          </span>
        )}

        {showOwnership && (
          <span className={cn('text-[10px] font-mono uppercase tracking-[0.12em] mt-1', textMuted)}>
            A product by OHO TECH
          </span>
        )}
      </div>
    </div>
  );
}
