import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { UserRole, UserStatus } from '@yadec/shared';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'terracotta' | 'olive' | 'teal' | 'success' | 'warning' | 'error' | 'neutral';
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
    terracotta: 'bg-primary-fixed text-primary-on-container border border-primary/20',
    olive: 'bg-secondary-container text-secondary-on-container font-semibold',
    teal: 'bg-tertiary-fixed text-tertiary-on-container font-semibold',
    success: 'bg-semantic-success-container text-semantic-on-success-container',
    warning: 'bg-semantic-warning-container text-semantic-on-warning-container',
    error: 'bg-semantic-error-container text-semantic-on-error-container',
    neutral: 'bg-surface-container-highest text-on-surface-variant border border-outline-variant/50',
  };

  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider',
    md: 'text-xs px-2.5 py-1 rounded-full font-medium',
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
        <Badge variant="terracotta" size="sm" className="bg-[#9F4122] text-white border-0">
          Super Admin
        </Badge>
      );
    case UserRole.ADMIN:
      return (
        <Badge variant="terracotta" size="sm">
          Admin
        </Badge>
      );
    case UserRole.CMO:
      return (
        <Badge variant="olive" size="sm">
          CMO
        </Badge>
      );
    case UserRole.DG:
      return (
        <Badge variant="teal" size="sm">
          DG
        </Badge>
      );
    case UserRole.COMMERCIAL_DIR:
      return (
        <Badge variant="olive" size="sm">
          Dir. Commercial
        </Badge>
      );
    case UserRole.DIGITAL_MANAGER:
      return (
        <Badge variant="teal" size="sm">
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
          <span className="w-1.5 h-1.5 rounded-full bg-semantic-success animate-pulse" />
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
