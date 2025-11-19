import type { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

type BadgeProps = {
  children: ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'info';
  className?: string;
};

const variants: Record<NonNullable<BadgeProps['variant']>, string> = {
  default: 'bg-slate-800 text-slate-100',
  success: 'bg-emerald-500/10 text-emerald-300',
  warning: 'bg-amber-500/10 text-amber-300',
  info: 'bg-blue-500/10 text-blue-300',
};

export const Badge = ({ children, variant = 'default', className }: BadgeProps) => (
  <span className={twMerge('rounded-full px-3 py-1 text-xs font-semibold', variants[variant], className)}>
    {children}
  </span>
);

