import { UserRole, UserStatus } from '../enums.js';

export interface UserSummaryDto {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  status: UserStatus;
  avatar?: string | null;
  tenantId: string;
  lastLoginAt?: Date | string | null;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface UserListFilter {
  search?: string;
  role?: UserRole;
  status?: UserStatus;
  page?: number;
  perPage?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
}

export interface AdminDashboardMetrics {
  totalUsers: number;
  activeUsers: number;
  usersByRole: Record<UserRole, number>;
  totalTenants: number;
  recentActivity: Array<{
    id: string;
    action: string;
    entity: string;
    entityId?: string | null;
    createdAt: Date | string;
    user?: {
      id: string;
      name: string;
      email: string;
      role: UserRole;
    } | null;
  }>;
}
