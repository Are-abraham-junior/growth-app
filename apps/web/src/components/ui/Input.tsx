import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, leftIcon, rightIcon, className, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5 font-sans">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leftIcon && (
            <div className="absolute left-3.5 flex items-center pointer-events-none text-on-surface-variant/70">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            className={twMerge(
              clsx(
                'w-full bg-surface-lowest/90 border border-outline-variant/80 text-on-surface text-sm rounded-xl px-4 py-2.5 transition-all duration-150 placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 disabled:bg-surface-dim/40 disabled:cursor-not-allowed',
                leftIcon && 'pl-10',
                rightIcon && 'pr-10',
                error && 'border-semantic-error focus:border-semantic-error focus:ring-semantic-error/20',
                className
              )
            )}
            {...props}
          />
          {rightIcon && (
            <div className="absolute right-3.5 flex items-center text-on-surface-variant/70">
              {rightIcon}
            </div>
          )}
        </div>
        {error && <p className="mt-1 text-xs text-semantic-error font-medium">{error}</p>}
        {!error && helperText && (
          <p className="mt-1 text-xs text-on-surface-variant/80">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
