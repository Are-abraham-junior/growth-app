import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'glass' | 'white' | 'subtle';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'glass',
  padding = 'lg',
  className,
  ...props
}) => {
  const variantClasses = {
    glass: 'glass-card rounded-2xl',
    white: 'bg-surface-lowest border border-surface-container-highest shadow-sm rounded-2xl',
    subtle: 'bg-surface-low border border-outline-variant/50 rounded-2xl',
  };

  const paddingClasses = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10',
  };

  return (
    <div
      className={twMerge(clsx(variantClasses[variant], paddingClasses[padding], className))}
      {...props}
    >
      {children}
    </div>
  );
};
