import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { UserRole, UserStatus } from '@yadec/shared';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'green' | 'amber' | 'success' | 'warning' | 'error' | 'neutral';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'md',
  className,
  ...props
}) => {
  const variantClasses = {
    primary: 'bg-primary/8 text-primary font-semibold',
    green: 'bg-[#20970B]/10 text-[#20970B] font-semibold',
    amber: 'bg-[#F59E0B]/10 text-[#F59E0B] font-semibold',
    success: 'bg-[#10B981]/10 text-[#10B981]',
    warning: 'bg-[#F59E0B]/10 text-[#F59E0B]',
    error: 'bg-[#EF4444]/10 text-[#EF4444]',
    neutral: 'bg-[#F0F0F2] text-[#6B6B6B]',
  };

  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider',
    md: 'text-[12px] px-2.5 py-1 rounded-full font-medium',
  };

  return (
    <span
      className={twMerge(
        clsx(
          'inline-flex items-center gap-1 font-sans justify-center',
          sizeClasses[size],
          variantClasses[variant],
          className
        )
      )}
      {...props}
    >
      {children}
    </span>
  );
};

export const RoleBadge: React.FC<{ role: UserRole }> = ({ role }) => {
  switch (role) {
    case UserRole.SUPER_ADMIN:
      return (
        <Badge variant="primary" size="sm" className="bg-primary text-white">
          Super Admin
        </Badge>
      );
    case UserRole.ADMIN:
      return (
        <Badge variant="primary" size="sm">
          Admin
        </Badge>
      );
    case UserRole.CMO:
      return (
        <Badge variant="green" size="sm">
          CMO
        </Badge>
      );
    case UserRole.DG:
      return (
        <Badge variant="amber" size="sm">
          DG
        </Badge>
      );
    case UserRole.COMMERCIAL_DIR:
      return (
        <Badge variant="green" size="sm">
          Dir. Commercial
        </Badge>
      );
    case UserRole.DIGITAL_MANAGER:
      return (
        <Badge variant="primary" size="sm">
          Resp. Digital
        </Badge>
      );
    case UserRole.ANALYST:
      return (
        <Badge variant="neutral" size="sm">
          Analyste
        </Badge>
      );
    default:
      return (
        <Badge variant="neutral" size="sm">
          {role}
        </Badge>
      );
  }
};

export const StatusBadge: React.FC<{ status: UserStatus }> = ({ status }) => {
  switch (status) {
    case UserStatus.ACTIVE:
      return (
        <Badge variant="success" size="sm">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
          Actif
        </Badge>
      );
    case UserStatus.INVITED:
      return (
        <Badge variant="warning" size="sm">
          Invité
        </Badge>
      );
    case UserStatus.DISABLED:
      return (
        <Badge variant="error" size="sm">
          Désactivé
        </Badge>
      );
  }
};
