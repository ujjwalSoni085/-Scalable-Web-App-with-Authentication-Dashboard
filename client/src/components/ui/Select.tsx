import { forwardRef } from 'react';
import type { ReactNode, SelectHTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  error?: string;
  children?: ReactNode;
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, className, children, ...props }, ref) => (
    <label className="space-y-1 text-sm font-medium text-slate-200">
      {label && <span>{label}</span>}
      <select
        ref={ref}
        className={twMerge(
          'w-full rounded-lg border border-slate-700 bg-slate-900/60 px-3 py-2 text-slate-100 focus:border-brand focus:outline-none',
          error && 'border-red-500 focus:border-red-500',
          className,
        )}
        {...props}
      >
        {children}
      </select>
      {error && <p className="text-xs font-normal text-red-400">{error}</p>}
    </label>
  ),
);

Select.displayName = 'Select';

