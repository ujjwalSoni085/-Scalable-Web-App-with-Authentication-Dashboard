import type { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

type CardProps = {
  title?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
};

export const Card = ({ title, actions, children, className }: CardProps) => (
  <div className={twMerge('rounded-2xl border border-slate-800 bg-card/80 p-6 shadow-soft', className)}>
    {(title || actions) && (
      <header className="mb-6 flex items-center justify-between">
        {title && <h3 className="text-lg font-semibold text-white">{title}</h3>}
        {actions}
      </header>
    )}
    {children}
  </div>
);

