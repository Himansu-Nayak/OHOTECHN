'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

export type ButtonVariant = 
  | 'primary' 
  | 'secondary' 
  | 'tertiary' 
  | 'danger' 
  | 'outline' 
  | 'ghost' 
  | 'emerald' 
  | 'sky';

export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';

export interface ResponsiveButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidthOnMobile?: boolean;
  fullWidth?: boolean;
  touchTarget?: boolean;
}

export const ResponsiveButton = React.forwardRef<HTMLButtonElement, ResponsiveButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      fullWidthOnMobile = false,
      fullWidth = false,
      touchTarget = true,
      children,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const sizeStyles: Record<ButtonSize, string> = {
      xs: 'px-2.5 py-1 text-[11px] font-mono gap-1 rounded-lg',
      sm: 'px-3.5 py-1.5 text-xs font-semibold gap-1.5 rounded-xl',
      md: 'px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-bold gap-2 rounded-2xl',
      lg: 'px-6 py-3.5 sm:py-4 text-sm sm:text-base font-extrabold gap-2.5 rounded-full',
    };

    const variantStyles: Record<ButtonVariant, string> = {
      primary: 'bg-[#FF9B36] hover:bg-[#F28A22] active:bg-[#D97719] text-[#0B0B0B] font-semibold shadow-sm border border-[#FF9B36] hover:border-[#F28A22]',
      secondary: 'bg-[#181818] hover:bg-[#242424] text-[#F8F6F2] border border-[#33302C] hover:border-[#FF9B36]/50 shadow-2xs',
      tertiary: 'bg-[#242424] hover:bg-[#2D2D2D] text-[#C5BDB2] border border-[#33302C]',
      outline: 'bg-transparent hover:bg-[#181818] text-[#F8F6F2] border border-[#33302C] hover:border-[#FF9B36]',
      ghost: 'bg-transparent hover:bg-[#181818] text-[#C5BDB2] hover:text-[#F8F6F2] border-none shadow-none',
      danger: 'bg-[#EF5B5B]/15 hover:bg-[#EF5B5B]/25 text-[#EF5B5B] shadow-sm border border-[#EF5B5B]/40',
      emerald: 'bg-[#28B879]/15 hover:bg-[#28B879]/25 text-[#28B879] shadow-md border border-[#28B879]/40',
      sky: 'bg-[#65A8E8]/15 hover:bg-[#65A8E8]/25 text-[#65A8E8] shadow-md border border-[#65A8E8]/40',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          'inline-flex items-center justify-center transition-all duration-200 select-none cursor-pointer',
          'button-tactile glow-focus max-w-full min-w-0 whitespace-nowrap overflow-hidden text-ellipsis',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
          sizeStyles[size],
          variantStyles[variant],
          touchTarget && 'min-h-[44px]',
          fullWidth && 'w-full',
          fullWidthOnMobile && 'w-full sm:w-auto',
          className
        )}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin shrink-0" />
        ) : leftIcon ? (
          <span className="shrink-0">{leftIcon}</span>
        ) : null}

        {children ? <span className="truncate">{children}</span> : null}

        {!isLoading && rightIcon ? (
          <span className="shrink-0">{rightIcon}</span>
        ) : null}
      </button>
    );
  }
);

ResponsiveButton.displayName = 'ResponsiveButton';
