import * as React from 'react';
import { cn } from '@/lib/utils';

export type GeneralStatus = 
  | 'PAID'
  | 'CONFIRMED'
  | 'DELIVERED'
  | 'SHIPPED'
  | 'ACTIVE'
  | 'COMPLETED'
  | 'SUCCESSFUL'
  | 'RESOLVED'
  | 'CLOSED'
  | 'TRIAL'
  | 'IN_PROGRESS'
  | 'WAITING_USER'
  | 'PENDING'
  | 'OPEN'
  | 'PAST_DUE'
  | 'CANCELLED'
  | 'FAILED'
  | 'EXPIRED'
  | 'REVOKED'
  | 'SUSPENDED'
  | string;

interface StatusBadgeProps {
  status: GeneralStatus;
  label?: string;
  size?: 'sm' | 'md';
  showDot?: boolean;
  className?: string;
}

export function getStatusStyle(status: string): { bg: string; text: string; border: string; dot: string } {
  const s = (status || '').toUpperCase().trim();

  switch (s) {
    case 'PAID':
    case 'CONFIRMED':
    case 'DELIVERED':
    case 'ACTIVE':
    case 'COMPLETED':
    case 'SUCCESSFUL':
    case 'RESOLVED':
      return {
        bg: 'bg-[#28B879]/15',
        text: 'text-[#28B879]',
        border: 'border-[#28B879]/35',
        dot: 'bg-[#28B879]',
      };
    case 'SHIPPED':
    case 'TRIAL':
    case 'IN_PROGRESS':
      return {
        bg: 'bg-[#65A8E8]/15',
        text: 'text-[#65A8E8]',
        border: 'border-[#65A8E8]/35',
        dot: 'bg-[#65A8E8]',
      };
    case 'WAITING_USER':
    case 'OPEN':
      return {
        bg: 'bg-[#FF9B36]/15',
        text: 'text-[#FF9B36]',
        border: 'border-[#FF9B36]/35',
        dot: 'bg-[#FF9B36]',
      };
    case 'PENDING':
    case 'PAST_DUE':
      return {
        bg: 'bg-[#E9A23B]/15',
        text: 'text-[#E9A23B]',
        border: 'border-[#E9A23B]/35',
        dot: 'bg-[#E9A23B]',
      };
    case 'CANCELLED':
    case 'FAILED':
    case 'EXPIRED':
    case 'REVOKED':
    case 'SUSPENDED':
      return {
        bg: 'bg-[#EF5B5B]/15',
        text: 'text-[#EF5B5B]',
        border: 'border-[#EF5B5B]/35',
        dot: 'bg-[#EF5B5B]',
      };
    case 'CLOSED':
    default:
      return {
        bg: 'bg-[#242424]',
        text: 'text-[#C5BDB2]',
        border: 'border-[#33302C]',
        dot: 'bg-[#918A80]',
      };
  }
}

export function StatusBadge({
  status,
  label,
  size = 'sm',
  showDot = false,
  className,
}: StatusBadgeProps) {
  const styles = getStatusStyle(status);
  const displayLabel = label || status;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-mono font-bold uppercase tracking-wider rounded-full border',
        styles.bg,
        styles.text,
        styles.border,
        size === 'sm' ? 'px-2.5 py-0.5 text-[10px]' : 'px-3.5 py-1 text-xs',
        className
      )}
    >
      {showDot && (
        <span className={cn('w-1.5 h-1.5 rounded-full shrink-0 animate-pulse', styles.dot)} />
      )}
      <span>{displayLabel}</span>
    </span>
  );
}
