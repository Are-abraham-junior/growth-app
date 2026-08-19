import bcrypt from 'bcryptjs';
import { prisma } from '../../config/database.js';
import { ApiError, ErrorCodes } from '../../utils/errors.js';
import {
  UserRole,
  UserStatus,
  CreateUserInput,
  UpdateUserInput,
  UpdateProfileInput,
  ChangePasswordInput,
  UserListFilter,
  PaginatedResult,
  UserSummaryDto,
} from '@yadec/shared';

export class UsersService {
  async listUsers(
    tenantId: string,
    filter: UserListFilter
  ): Promise<PaginatedResult<UserSummaryDto>> {
    const page = Math.max(1, Number(filter.page) || 1);
    const perPage = Math.min(100, Math.max(1, Number(filter.perPage) || 20));
    const skip = (page - 1) * perPage;

    const where: any = {
      tenantId,
    };

    if (filter.role) {
      where.role = filter.role;
    }

    if (filter.status) {
      where.status = filter.status;
    }

    if (filter.search) {
      const search = filter.search.trim();
      where.OR = [
        { firstName: { contains: search, mode: 'insensitive' } },
        { lastName: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [total, users] = await Promise.all([
      prisma.user.count({ where }),
      prisma.user.findMany({
        where,
        skip,
        take: perPage,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          role: true,
          status: true,
          avatar: true,
          tenantId: true,
          lastLoginAt: true,
          createdAt: true,
          updatedAt: true,
        },
      }),
    ]);

    return {
      items: users as UserSummaryDto[],
      total,
      page,
      perPage,
      totalPages: Math.ceil(total / perPage),
    };
  }

  async getUserById(tenantId: string, userId: string): Promise<UserSummaryDto> {
    const user = await prisma.user.findFirst({
      where: { id: userId, tenantId },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        status: true,
        avatar: true,
        tenantId: true,
        lastLoginAt: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      throw new ApiError(404, ErrorCodes.NOT_FOUND, 'Utilisateur introuvable');
    }

    return user as UserSummaryDto;
  }

  async createUser(
    tenantId: string,
    creatorId: string,
    input: CreateUserInput
  ): Promise<UserSummaryDto> {
    const existing = await prisma.user.findFirst({
      where: {
        tenantId,
        email: input.email.toLowerCase().trim(),
      },
    });

    if (existing) {
      throw new ApiError(
        409,
        ErrorCodes.CONFLICT,
        'Un utilisateur avec cet email existe déjà dans cette organisation'
      );
    }

    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(input.password, salt);

    const user = await prisma.user.create({
      data: {
        tenantId,
        email: input.email.toLowerCase().trim(),
        passwordHash,
        firstName: input.firstName.trim(),
        lastName: input.lastName.trim(),
        role: input.role || UserRole.ANALYST,
        status: UserStatus.ACTIVE,
        avatar: input.avatar || null,
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        status: true,
        avatar: true,
        tenantId: true,
        lastLoginAt: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    await prisma.auditLog.create({
      data: {
        tenantId,
        userId: creatorId,
        action: 'CREATE_USER',
        entity: 'User',
        entityId: user.id,
        after: { email: user.email, role: user.role },
      },
    });

    return user as UserSummaryDto;
  }

  async updateUser(
    tenantId: string,
    actorId: string,
    targetUserId: string,
    input: UpdateUserInput
  ): Promise<UserSummaryDto> {
    const targetUser = await prisma.user.findFirst({
      where: { id: targetUserId, tenantId },
    });

    if (!targetUser) {
      throw new ApiError(404, ErrorCodes.NOT_FOUND, 'Utilisateur introuvable');
    }

    // Protect Super Admin role modifications
    if (targetUser.role === UserRole.SUPER_ADMIN && input.role && input.role !== UserRole.SUPER_ADMIN) {
      const superAdminCount = await prisma.user.count({
        where: { tenantId, role: UserRole.SUPER_ADMIN },
      });
      if (superAdminCount <= 1) {
        throw new ApiError(
          400,
          ErrorCodes.VALIDATION_ERROR,
          'Impossible de rétrograder le dernier Super Administrateur de la plateforme'
        );
      }
    }

    const updated = await prisma.user.update({
      where: { id: targetUserId },
      data: {
        firstName: input.firstName?.trim(),
        lastName: input.lastName?.trim(),
        email: input.email ? input.email.toLowerCase().trim() : undefined,
        role: input.role,
        status: input.status,
        avatar: input.avatar,
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        status: true,
        avatar: true,
        tenantId: true,
        lastLoginAt: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    await prisma.auditLog.create({
      data: {
        tenantId,
        userId: actorId,
        action: 'UPDATE_USER',
        entity: 'User',
        entityId: targetUserId,
        before: { role: targetUser.role, status: targetUser.status },
        after: { role: updated.role, status: updated.status },
      },
    });

    return updated as UserSummaryDto;
  }

  async toggleUserStatus(
    tenantId: string,
    actorId: string,
    targetUserId: string
  ): Promise<UserSummaryDto> {
    const targetUser = await prisma.user.findFirst({
      where: { id: targetUserId, tenantId },
    });

    if (!targetUser) {
      throw new ApiError(404, ErrorCodes.NOT_FOUND, 'Utilisateur introuvable');
    }

    if (targetUser.id === actorId) {
      throw new ApiError(
        400,
        ErrorCodes.VALIDATION_ERROR,
        'Vous ne pouvez pas désactiver votre propre compte'
      );
    }

    const newStatus =
      targetUser.status === UserStatus.ACTIVE ? UserStatus.DISABLED : UserStatus.ACTIVE;

    const updated = await prisma.user.update({
      where: { id: targetUserId },
      data: { status: newStatus },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        status: true,
        avatar: true,
        tenantId: true,
        lastLoginAt: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    await prisma.auditLog.create({
      data: {
        tenantId,
        userId: actorId,
        action: newStatus === UserStatus.ACTIVE ? 'ENABLE_USER' : 'DISABLE_USER',
        entity: 'User',
        entityId: targetUserId,
        after: { status: newStatus },
      },
    });

    return updated as UserSummaryDto;
  }

  async updateProfile(userId: string, input: UpdateProfileInput): Promise<UserSummaryDto> {
    const updated = await prisma.user.update({
      where: { id: userId },
      data: {
        firstName: input.firstName.trim(),
        lastName: input.lastName.trim(),
        avatar: input.avatar,
        preferences: input.preferences ? (input.preferences as any) : undefined,
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        status: true,
        avatar: true,
        tenantId: true,
        lastLoginAt: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return updated as UserSummaryDto;
  }

  async changePassword(userId: string, input: ChangePasswordInput): Promise<void> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new ApiError(404, ErrorCodes.NOT_FOUND, 'Utilisateur introuvable');
    }

    const isCurrentValid = await bcrypt.compare(input.currentPassword, user.passwordHash);
    if (!isCurrentValid) {
      throw new ApiError(400, ErrorCodes.VALIDATION_ERROR, 'Mot de passe actuel incorrect');
    }

    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(input.newPassword, salt);

    await prisma.user.update({
      where: { id: userId },
      data: { passwordHash },
    });

    // Invalidate refresh tokens to force re-login on other devices
    await prisma.refreshToken.updateMany({
      where: { userId },
      data: { revokedAt: new Date() },
    });
  }
}
