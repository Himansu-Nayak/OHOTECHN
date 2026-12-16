'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { AlertCircle, CheckCircle2, Clock, X, AlertTriangle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { transitions, modalVariants, backdropVariants, drawerVariants, tabIndicatorTransition } from '@/lib/motion-constants';

/* ==========================================================================
   1. ADMIN BADGES
   ========================================================================== */
export type BadgeVariant = 
  | 'success' 
  | 'warning' 
  | 'error' 
  | 'neutral' 
  | 'info' 
  | 'brand'
  | 'primary'
  | 'outline';

interface AdminBadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
}

export function AdminBadge({ variant = 'neutral', children, className, dot = true }: AdminBadgeProps) {
  const variantStyles: Record<BadgeVariant, { bg: string; dot: string }> = {
    success: {
      bg: 'bg-[#28B879]/10 text-[#28B879] border-[#28B879]/25',
      dot: 'bg-[#28B879]',
    },
    warning: {
      bg: 'bg-[#E9A23B]/10 text-[#E9A23B] border-[#E9A23B]/25',
      dot: 'bg-[#E9A23B]',
    },
    error: {
      bg: 'bg-[#EF5B5B]/10 text-[#EF5B5B] border-[#EF5B5B]/25',
      dot: 'bg-[#EF5B5B]',
    },
    info: {
      bg: 'bg-[#65A8E8]/10 text-[#65A8E8] border-[#65A8E8]/25',
      dot: 'bg-[#65A8E8]',
    },
    brand: {
      bg: 'bg-[#FF9B36]/15 text-[#FF9B36] border-[#FF9B36]/30',
      dot: 'bg-[#FF9B36]',
    },
    primary: {
      bg: 'bg-[#FF9B36] text-[#0B0B0B] border-[#FF9B36] font-bold',
      dot: 'bg-[#0B0B0B]',
    },
    outline: {
      bg: 'bg-transparent text-[#C5BDB2] border-[#33302C]',
      dot: 'bg-[#918A80]',
    },
    neutral: {
      bg: 'bg-[#181818] text-[#C5BDB2] border-[#33302C]',
      dot: 'bg-[#918A80]',
    },
  };

  const style = variantStyles[variant] || variantStyles.neutral;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium border transition-colors',
        style.bg,
        className
      )}
    >
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', style.dot)} />}
      <span>{children}</span>
    </span>
  );
}

export function StatusBadge({ status }: { status?: string | null }) {
  if (!status) return <AdminBadge variant="neutral">UNKNOWN</AdminBadge>;

  const s = status.toUpperCase();

  if (['ACTIVE', 'SUCCESSFUL', 'SUCCESS', 'CONFIRMED', 'DELIVERED', 'COMPLETED', 'RESOLVED'].includes(s)) {
    return <AdminBadge variant="success">{s}</AdminBadge>;
  }
  if (['PENDING', 'IN_REVIEW', 'PROCESSING', 'NEW', 'TRIAL', 'SCHEDULED'].includes(s)) {
    return <AdminBadge variant="warning">{s}</AdminBadge>;
  }
  if (['FAILED', 'CANCELLED', 'CANCELED', 'REVOKED', 'DISABLED', 'BLOCKED', 'CLOSED', 'EXPIRED'].includes(s)) {
    return <AdminBadge variant="error">{s}</AdminBadge>;
  }
  if (['ROLE_ADMIN', 'ADMIN', 'ROLE_DEVELOPER', 'DEVELOPER'].includes(s)) {
    return <AdminBadge variant="brand">{s.replace('ROLE_', '')}</AdminBadge>;
  }
  if (['ROLE_CUSTOMER', 'CUSTOMER', 'USER'].includes(s)) {
    return <AdminBadge variant="info">{s.replace('ROLE_', '')}</AdminBadge>;
  }

  return <AdminBadge variant="neutral">{s}</AdminBadge>;
}

/* ==========================================================================
   2. BUTTONS (With Motion Tap/Hover Feedback)
   ========================================================================== */
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface AdminButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  icon?: React.ComponentType<{ className?: string }>;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function AdminButton({
  variant = 'secondary',
  size = 'md',
  isLoading = false,
  icon: Icon,
  leftIcon,
  rightIcon,
  children,
  className,
  disabled,
  ...props
}: AdminButtonProps) {
  const shouldReduceMotion = useReducedMotion();

  const sizeStyles: Record<ButtonSize, string> = {
    sm: 'px-2.5 py-1.5 text-xs gap-1.5 rounded-lg',
    md: 'px-3.5 py-2 text-xs font-medium gap-2 rounded-xl',
    lg: 'px-4 py-2.5 text-sm font-medium gap-2.5 rounded-xl',
  };

  const variantStyles: Record<ButtonVariant, string> = {
    primary: 'bg-[#FF9B36] text-[#0B0B0B] font-bold hover:bg-[#F28A22] shadow-xs border border-[#FF9B36] focus-visible:ring-2 focus-visible:ring-[#FF9B36]',
    secondary: 'bg-[#242424] text-[#F8F6F2] hover:bg-[#2D2D2D] border border-[#33302C] shadow-xs focus-visible:ring-2 focus-visible:ring-[#FF9B36]/40',
    outline: 'bg-transparent text-[#C5BDB2] hover:bg-[#181818] border border-[#33302C]',
    danger: 'bg-[#EF5B5B] text-[#0B0B0B] font-bold hover:bg-[#EF5B5B]/90 border border-[#EF5B5B] shadow-xs focus-visible:ring-2 focus-visible:ring-[#EF5B5B]',
    ghost: 'bg-transparent text-[#918A80] hover:bg-[#181818] hover:text-[#F8F6F2] border-none shadow-none',
  };

  const isInteractive = !disabled && !isLoading;

  return (
    <motion.button
      whileTap={isInteractive && !shouldReduceMotion ? { scale: 0.98 } : undefined}
      whileHover={isInteractive && !shouldReduceMotion ? { y: -0.5 } : undefined}
      transition={{ duration: 0.1, ease: 'easeOut' }}
      disabled={disabled || isLoading}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-colors duration-150 cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
        sizeStyles[size],
        variantStyles[variant],
        className
      )}
      {...(props as any)}
    >
      {isLoading ? (
        <Loader2 className="w-3.5 h-3.5 animate-spin" />
      ) : leftIcon ? (
        <span className="shrink-0">{leftIcon}</span>
      ) : Icon ? (
        <Icon className="w-3.5 h-3.5 shrink-0" />
      ) : null}
      {children ? <span>{children}</span> : null}
      {rightIcon ? <span className="shrink-0">{rightIcon}</span> : null}
    </motion.button>
  );
}

/* ==========================================================================
   3. INPUTS & FORMS
   ========================================================================== */
export interface AdminInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function AdminInput({ label, error, helperText, leftIcon, className, id, ...props }: AdminInputProps) {
  const generatedId = React.useId();
  const inputId = id || generatedId;

  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label htmlFor={inputId} className="block text-xs font-semibold text-slate-300 tracking-tight">
          {label} {props.required && <span className="text-rose-400">*</span>}
        </label>
      )}
      <div className="relative w-full">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#918A80] pointer-events-none">
            {leftIcon}
          </div>
        )}
        <input
          id={inputId}
          className={cn(
            'w-full px-3 py-2 text-xs text-[#F8F6F2] bg-[#0B0B0B] border border-[#33302C] rounded-xl placeholder:text-[#68635D]',
            leftIcon && 'pl-9',
            'focus:outline-none focus:border-[#FF9B36] focus:ring-1 focus:ring-[#FF9B36] transition-colors',
            'disabled:bg-[#181818] disabled:text-[#68635D] disabled:cursor-not-allowed shadow-2xs',
            error && 'border-[#EF5B5B]/80 focus:border-[#EF5B5B] focus:ring-[#EF5B5B]',
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="text-[11px] text-[#EF5B5B] font-medium">{error}</p>}
      {helperText && !error && <p className="text-[11px] text-[#918A80]">{helperText}</p>}
    </div>
  );
}

export interface AdminSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export function AdminSelect({ label, error, options, className, id, ...props }: AdminSelectProps) {
  const generatedId = React.useId();
  const inputId = id || generatedId;

  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label htmlFor={inputId} className="block text-xs font-semibold text-[#C5BDB2] tracking-tight">
          {label} {props.required && <span className="text-[#EF5B5B]">*</span>}
        </label>
      )}
      <select
        id={inputId}
        className={cn(
          'w-full px-3 py-2 text-xs text-[#F8F6F2] bg-[#0B0B0B] border border-[#33302C] rounded-xl',
          'focus:outline-none focus:border-[#FF9B36] focus:ring-1 focus:ring-[#FF9B36] transition-colors shadow-2xs cursor-pointer',
          error && 'border-[#EF5B5B]/80 focus:border-[#EF5B5B] focus:ring-[#EF5B5B]',
          className
        )}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-[#181818] text-[#F8F6F2]">
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-[11px] text-[#EF5B5B] font-medium">{error}</p>}
    </div>
  );
}

/* ==========================================================================
   4. CARDS & CONTAINERS
   ========================================================================== */
export interface AdminCardProps {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  hoverable?: boolean;
}

export function AdminCard({ title, subtitle, actions, children, className, contentClassName, hoverable }: AdminCardProps) {
  const shouldReduceMotion = useReducedMotion();

  const cardContent = (
    <div className={cn('bg-[#181818] border border-[#33302C] rounded-2xl shadow-xs overflow-hidden transition-all', hoverable && 'hover:border-[#FF9B36]/40', className)}>
      {(title || actions) && (
        <div className="px-5 py-4 border-b border-[#33302C] flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#111111]/60">
          <div>
            {title && (
              <h3 className="text-sm font-semibold text-[#F8F6F2] tracking-tight">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-xs text-[#918A80] mt-0.5">
                {subtitle}
              </p>
            )}
          </div>
          {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
        </div>
      )}
      <div className={cn('p-5 text-[#F8F6F2]', contentClassName)}>{children}</div>
    </div>
  );

  if (hoverable && !shouldReduceMotion) {
    return (
      <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.15, ease: 'easeOut' }}>
        {cardContent}
      </motion.div>
    );
  }

  return cardContent;
}

/* ==========================================================================
   5. EMPTY & LOADING STATES
   ========================================================================== */
export interface AdminEmptyStateProps {
  title: string;
  description: string;
  action?: React.ReactNode;
  icon?: React.ComponentType<{ className?: string }> | React.ReactNode;
}

export function AdminEmptyState({ title, description, action, icon }: AdminEmptyStateProps) {
  return (
    <div className="py-12 px-4 text-center rounded-xl bg-[#111111]/40 border border-dashed border-[#33302C] flex flex-col items-center justify-center">
      <div className="w-10 h-10 rounded-full bg-white/5 border border-[#33302C] flex items-center justify-center text-slate-400 mb-3">
        {React.isValidElement(icon) ? (
          icon
        ) : typeof icon === 'function' ? (
          React.createElement(icon as React.ComponentType<{ className?: string }>, { className: 'w-5 h-5' })
        ) : (
          <AlertCircle className="w-5 h-5" />
        )}
      </div>
      <h4 className="text-xs font-semibold text-white">{title}</h4>
      <p className="text-xs text-slate-400 max-w-sm mt-1 mb-4 leading-relaxed">{description}</p>
      {action && <div>{action}</div>}
    </div>
  );
}

export function AdminTableSkeleton({ rows = 5, cols = 5 }: { rows?: number; cols?: number }) {
  return (
    <div className="w-full space-y-3 p-4 animate-pulse">
      <div className="h-8 bg-white/5 rounded-lg w-full mb-4" />
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-4">
          {Array.from({ length: cols }).map((_, j) => (
            <div key={j} className="h-6 bg-white/5 rounded flex-1" />
          ))}
        </div>
      ))}
    </div>
  );
}

/* ==========================================================================
   6. DIALOGS & CONFIRMATIONS (With Motion Transitions)
   ========================================================================== */
export interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'max-w-md' | 'max-w-lg' | 'max-w-2xl' | 'max-w-4xl';
}

export function AdminModal({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 'md',
}: AdminModalProps) {
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const maxWidthStyles: Record<string, string> = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-2xl',
    'max-w-md': 'max-w-md',
    'max-w-lg': 'max-w-lg',
    'max-w-2xl': 'max-w-2xl',
    'max-w-4xl': 'max-w-4xl',
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div
            role="dialog"
            aria-modal="true"
            variants={shouldReduceMotion ? undefined : modalVariants}
            initial={shouldReduceMotion ? { opacity: 0 } : 'hidden'}
            animate={shouldReduceMotion ? { opacity: 1 } : 'visible'}
            exit={shouldReduceMotion ? { opacity: 0 } : 'exit'}
            className={cn(
              'relative w-full bg-[#181818] text-white rounded-2xl shadow-xl border border-[#33302C] overflow-hidden z-10',
              maxWidthStyles[maxWidth] || 'max-w-md'
            )}
          >
            <div className="px-6 py-4 border-b border-[#33302C] flex items-center justify-between bg-[#111111]/60">
              <div>
                <h3 className="text-sm font-semibold text-white">{title}</h3>
                {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 max-h-[80vh] overflow-y-auto">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export interface AdminConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'primary';
  isLoading?: boolean;
}

export function AdminConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Confirm Action',
  cancelLabel = 'Cancel',
  variant = 'danger',
  isLoading = false,
}: AdminConfirmDialogProps) {
  return (
    <AdminModal isOpen={isOpen} onClose={onClose} title={title} maxWidth="sm">
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <div className={cn(
            'p-2 rounded-full shrink-0',
            variant === 'danger' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
          )}>
            <AlertTriangle className="w-5 h-5" />
          </div>
          <p className="text-xs text-slate-300 leading-relaxed pt-0.5">{description}</p>
        </div>
        <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#33302C]">
          <AdminButton variant="outline" size="sm" onClick={onClose} disabled={isLoading}>
            {cancelLabel}
          </AdminButton>
          <AdminButton
            variant={variant === 'danger' ? 'danger' : 'primary'}
            size="sm"
            onClick={onConfirm}
            isLoading={isLoading}
          >
            {confirmLabel}
          </AdminButton>
        </div>
      </div>
    </AdminModal>
  );
}

/* ==========================================================================
   7. SLIDE-IN DRAWERS (With Spring Motion)
   ========================================================================== */
export interface AdminDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  width?: 'sm' | 'md' | 'lg' | 'xl';
  footer?: React.ReactNode;
}

export function AdminDrawer({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  width = 'md',
  footer,
}: AdminDrawerProps) {
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const widthStyles: Record<string, string> = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 bg-black/80 backdrop-blur-xs"
            onClick={onClose}
          />

          {/* Drawer Sheet */}
          <motion.div
            role="dialog"
            aria-modal="true"
            variants={shouldReduceMotion ? undefined : drawerVariants}
            initial={shouldReduceMotion ? { opacity: 0 } : 'hidden'}
            animate={shouldReduceMotion ? { opacity: 1 } : 'visible'}
            exit={shouldReduceMotion ? { opacity: 0 } : 'exit'}
            className={cn(
              'relative w-full h-full bg-[#181818] text-white shadow-2xl border-l border-[#33302C] z-10 flex flex-col',
              widthStyles[width] || 'max-w-md'
            )}
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-[#33302C] flex items-center justify-between bg-[#111111]/60 shrink-0">
              <div>
                <h3 className="text-sm font-semibold text-white">{title}</h3>
                {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto flex-1">{children}</div>

            {/* Optional Footer */}
            {footer && (
              <div className="px-6 py-3.5 border-t border-[#33302C] bg-[#111111]/60 shrink-0 flex items-center justify-end gap-2">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ==========================================================================
   8. ANIMATED TABS (With Sliding Spring Pill)
   ========================================================================== */
export interface AdminTabItem<T extends string = string> {
  id: T;
  label: string;
  badge?: number | string;
  icon?: React.ComponentType<{ className?: string }>;
}

export interface AdminTabsProps<T extends string = string> {
  tabs: AdminTabItem<T>[];
  activeTab: T;
  onChange: (tabId: T) => void;
  className?: string;
  layoutId?: string;
}

export function AdminTabs<T extends string = string>({
  tabs,
  activeTab,
  onChange,
  className,
  layoutId = 'admin-active-tab-indicator',
}: AdminTabsProps<T>) {
  return (
    <div className={cn('flex items-center gap-1 p-1 bg-[#111111] rounded-xl border border-[#33302C] select-none overflow-x-auto', className)}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const Icon = tab.icon;

        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={cn(
              'relative px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap z-0',
              isActive ? 'text-white font-semibold' : 'text-slate-400 hover:text-white'
            )}
          >
            {isActive && (
              <motion.div
                layoutId={layoutId}
                className="absolute inset-0 bg-white/10 rounded-lg shadow-xs border border-[#33302C] -z-10"
                transition={tabIndicatorTransition}
              />
            )}
            {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
            <span>{tab.label}</span>
            {tab.badge !== undefined && (
              <span className={cn(
                'px-1.5 py-0.5 rounded-full text-[10px] font-bold shrink-0',
                isActive ? 'bg-emerald-500 text-slate-950 font-mono' : 'bg-white/10 text-slate-300 font-mono'
              )}>
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

