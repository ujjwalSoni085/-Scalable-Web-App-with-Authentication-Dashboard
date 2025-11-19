import type { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

type EmptyStateProps = {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
};

export const EmptyState = ({ title, description, action, className }: EmptyStateProps) => (
  <div
    className={twMerge(
      'flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 px-6 py-12 text-center',
      className,
    )}
  >
    <h4 className="text-lg font-semibold text-white">{title}</h4>
    {description && <p className="mt-2 text-sm text-slate-400">{description}</p>}
    {action && <div className="mt-6">{action}</div>}
  </div>
);

