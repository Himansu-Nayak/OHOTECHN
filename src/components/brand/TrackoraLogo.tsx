'use client';

import * as React from 'react';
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
  sm: 28,
  md: 36,
  lg: 44,
  xl: 56,
};

const WORDMARK_SIZES = {
  sm: 'text-base tracking-[0.16em]',
  md: 'text-xl tracking-[0.18em]',
  lg: 'text-2xl tracking-[0.20em]',
  xl: 'text-3xl sm:text-4xl tracking-[0.20em]',
};

/**
 * Original TRACKORA geometric emblem:
 * - Outer structured circular motion ring (open signal arc)
 * - Subtle hexagonal/shield protection frame
 * - Distinctive geometric "T" crossbar + stem
 * - Continuous activity pulse pathway node
 */
export function TrackoraMark({
  size = 36,
  theme = 'dark',
  className,
}: {
  size?: number;
  theme?: TrackoraLogoTheme;
  className?: string;
}) {
  const isLight = theme === 'light';
  const isMono = theme === 'mono';

  const bgFill = isMono ? 'transparent' : isLight ? '#F8F6F2' : '#111111';
  const ringStroke = isMono ? 'currentColor' : isLight ? '#242424' : '#33302C';
  const shieldStroke = isMono ? 'currentColor' : isLight ? '#111111' : '#F8F6F2';
  const accentColor = isMono ? 'currentColor' : '#FF9B36';
  const softAccent = isMono ? 'currentColor' : '#F3D0A1';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="TRACKORA Emblem"
      className={cn('shrink-0', className)}
    >
      {/* Obsidian / Light Base Shield Container */}
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        fill={bgFill}
        stroke={ringStroke}
        strokeWidth="2"
      />

      {/* Structured Circular Motion Pathway (270-degree arc) */}
      <path
        d="M32 10C19.85 10 10 19.85 10 32C10 44.15 19.85 54 32 54C44.15 54 54 44.15 54 32"
        stroke={accentColor}
        strokeWidth="3"
        strokeLinecap="round"
        strokeOpacity="0.88"
      />

      {/* Subtle Protection Shield Perimeter */}
      <path
        d="M19 20H45V33C45 41.2 38.9 47.4 32 50C25.1 47.4 19 41.2 19 33V20Z"
        stroke={shieldStroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
        strokeOpacity="0.22"
      />

      {/* Geometric Letter "T" Structure */}
      <path
        d="M21 23H43"
        stroke={shieldStroke}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M32 23V44"
        stroke={shieldStroke}
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* Continuous Activity Signal Pathway */}
      <path
        d="M16 33H24L27.5 27.5L32 37.5L36.5 30L39.5 33H48"
        stroke={accentColor}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Active Telemetry Node */}
      <circle cx="48" cy="18" r="3.5" fill={accentColor} />
      <circle cx="48" cy="18" r="6" stroke={softAccent} strokeWidth="1.2" strokeOpacity="0.55" />
    </svg>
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
  const iconPx = ICON_SIZES[size];
  const isLight = theme === 'light';
  const isMono = theme === 'mono';

  const wordmarkColor = isMono
    ? 'text-current'
    : isLight
    ? 'text-[#111111]'
    : 'text-[#F8F6F2]';

  const mutedColor = isMono
    ? 'text-current opacity-70'
    : isLight
    ? 'text-[#2D2D2D]'
    : 'text-[#C5BDB2]';

  if (variant === 'icon') {
    return <TrackoraMark size={iconPx} theme={theme} className={className} />;
  }

  return (
    <div className={cn('inline-flex items-center gap-3 select-none', className)}>
      <TrackoraMark size={iconPx} theme={theme} />

      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'font-display font-bold uppercase',
              WORDMARK_SIZES[size],
              wordmarkColor
            )}
          >
            TRACK<span className={isMono ? 'opacity-80' : 'text-[#FF9B36]'}>ORA</span>
          </span>
          {variant === 'compact' && (
            <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#FF9B36]/15 text-[#FF9B36] border border-[#FF9B36]/30">
              OHO
            </span>
          )}
        </div>

        {showTagline && (
          <span className={cn('text-[10px] font-mono uppercase tracking-[0.14em] mt-1', mutedColor)}>
            Track Smarter. Protect Better.
          </span>
        )}

        {showOwnership && (
          <span className="text-[10px] font-mono text-[#918A80] mt-0.5">
            A product by OHO TECH
          </span>
        )}
      </div>
    </div>
  );
}
