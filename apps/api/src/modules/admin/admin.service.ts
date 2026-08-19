import { prisma } from '../../config/database.js';
import { UserRole, UserStatus, AdminDashboardMetrics } from '@yadec/shared';

export class AdminService {
  async getDashboardMetrics(tenantId: string): Promise<AdminDashboardMetrics> {
    const [totalUsers, activeUsers, roleGroups, totalTenants, recentAuditLogs] = await Promise.all([
      prisma.user.count({ where: { tenantId } }),
      prisma.user.count({ where: { tenantId, status: UserStatus.ACTIVE } }),
      prisma.user.groupBy({
        by: ['role'],
        where: { tenantId },
        _count: { _all: true },
      }),
      prisma.tenant.count(),
      prisma.auditLog.findMany({
        where: { tenantId },
        take: 10,
        orderBy: { createdAt: 'desc' },
        include: {
          user: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
              role: true,
            },
          },
        },
      }),
    ]);

    const usersByRole = Object.values(UserRole).reduce((acc, role) => {
      acc[role] = 0;
      return acc;
    }, {} as Record<UserRole, number>);

    roleGroups.forEach((group) => {
      usersByRole[group.role as UserRole] = group._count._all;
    });

    const recentActivity = recentAuditLogs.map((log) => ({
      id: log.id,
      action: log.action,
      entity: log.entity,
      entityId: log.entityId,
      createdAt: log.createdAt,
      user: log.user
        ? {
            id: log.user.id,
            name: `${log.user.firstName} ${log.user.lastName}`,
            email: log.user.email,
            role: log.user.role as UserRole,
          }
        : null,
    }));

    return {
      totalUsers,
      activeUsers,
      usersByRole,
      totalTenants,
      recentActivity,
    };
  }

  async getAuditLogs(tenantId: string, page = 1, perPage = 20) {
    const skip = (page - 1) * perPage;
    const [total, logs] = await Promise.all([
      prisma.auditLog.count({ where: { tenantId } }),
      prisma.auditLog.findMany({
        where: { tenantId },
        skip,
        take: perPage,
        orderBy: { createdAt: 'desc' },
        include: {
          user: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
              role: true,
            },
          },
        },
      }),
    ]);

    return {
      items: logs,
      total,
      page,
      perPage,
      totalPages: Math.ceil(total / perPage),
    };
  }
}
