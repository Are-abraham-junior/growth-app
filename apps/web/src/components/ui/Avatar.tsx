import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface AvatarProps {
  name: string;
  src?: string | null;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({ name, src, size = 'md', className }) => {
  const getInitials = (fullName: string) => {
    const parts = fullName.trim().split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return fullName.substring(0, 2).toUpperCase();
  };

  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-lg',
  };

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={twMerge(
          clsx('rounded-full object-cover border border-outline-variant/60 shadow-sm', sizeClasses[size], className)
        )}
      />
    );
  }

  return (
    <div
      className={twMerge(
        clsx(
          'rounded-full bg-gradient-to-tr from-primary to-primary-container text-white font-bold flex items-center justify-center border border-white/50 shadow-sm font-sans',
          sizeClasses[size],
          className
        )
      )}
    >
      {getInitials(name || 'User')}
    </div>
  );
};
