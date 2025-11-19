import { forwardRef } from 'react';
import type { TextareaHTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, ...props }, ref) => (
    <label className="space-y-1 text-sm font-medium text-slate-200">
      {label && <span>{label}</span>}
      <textarea
        ref={ref}
        className={twMerge(
          'w-full rounded-lg border border-slate-700 bg-slate-900/60 px-3 py-2 text-slate-100 placeholder:text-slate-500 focus:border-brand focus:outline-none',
          error && 'border-red-500 focus:border-red-500',
          className,
        )}
        {...props}
      />
      {error && <p className="text-xs font-normal text-red-400">{error}</p>}
    </label>
  ),
);

Textarea.displayName = 'Textarea';

