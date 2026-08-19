import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../../config/database.js';
import { env } from '../../config/env.js';
import { ApiError, ErrorCodes } from '../../utils/errors.js';
import {
  UserRole,
  UserStatus,
  PlanType,
  TenantStatus,
  SetupSuperAdminInput,
  LoginInput,
  AuthSessionResponse,
  JwtUserPayload,
  SetupStatusResponse,
} from '@yadec/shared';

export class AuthService {
  async getSetupStatus(): Promise<SetupStatusResponse> {
    const userCount = await prisma.user.count();
    const tenantCount = await prisma.tenant.count();

    return {
      isSetupComplete: userCount > 0 && tenantCount > 0,
      userCount,
      tenantCount,
    };
  }

  async setupSuperAdmin(input: SetupSuperAdminInput): Promise<AuthSessionResponse> {
    const status = await this.getSetupStatus();
    if (status.isSetupComplete) {
      throw new ApiError(
        400,
        ErrorCodes.SETUP_ALREADY_COMPLETED,
        'L’initialisation de la plateforme a déjà été effectuée.'
      );
    }

    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(input.password, salt);

    const slug = input.organizationName
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'yadec-org';

    // Create Tenant and Super Admin in a transaction
    const result = await prisma.$transaction(async (tx) => {
      const tenant = await tx.tenant.create({
        data: {
          name: input.organizationName,
          slug: `${slug}-${Math.random().toString(36).substring(2, 6)}`,
          currency: input.currency || 'XOF',
          timezone: input.timezone || 'Africa/Abidjan',
          plan: PlanType.ENTERPRISE,
          status: TenantStatus.ACTIVE,
          onboardingCompleted: true,
        },
      });

      const user = await tx.user.create({
        data: {
          tenantId: tenant.id,
          email: input.email.toLowerCase().trim(),
          passwordHash,
          firstName: input.firstName.trim(),
          lastName: input.lastName.trim(),
          role: UserRole.SUPER_ADMIN,
          status: UserStatus.ACTIVE,
          lastLoginAt: new Date(),
        },
      });

      await tx.auditLog.create({
        data: {
          tenantId: tenant.id,
          userId: user.id,
          action: 'SETUP_SUPER_ADMIN',
          entity: 'Tenant',
          entityId: tenant.id,
          after: { tenantName: tenant.name, superAdminEmail: user.email },
        },
      });

      return { tenant, user };
    });

    const tokens = await this.generateTokens(result.user);

    return {
      user: {
        id: result.user.id,
        email: result.user.email,
        firstName: result.user.firstName,
        lastName: result.user.lastName,
        role: result.user.role as UserRole,
        status: result.user.status as UserStatus,
        avatar: result.user.avatar,
        tenantId: result.user.tenantId,
        tenant: {
          id: result.tenant.id,
          name: result.tenant.name,
          slug: result.tenant.slug,
          plan: result.tenant.plan as PlanType,
          currency: result.tenant.currency,
        },
      },
      tokens,
    };
  }

  async login(input: LoginInput, clientMeta?: { ip?: string; userAgent?: string }): Promise<AuthSessionResponse> {
    const user = await prisma.user.findFirst({
      where: { email: input.email.toLowerCase().trim() },
      include: { tenant: true },
    });

    if (!user) {
      throw new ApiError(401, ErrorCodes.UNAUTHORIZED, 'Email ou mot de passe incorrect');
    }

    if (user.status === UserStatus.DISABLED) {
      throw new ApiError(403, ErrorCodes.FORBIDDEN, 'Votre compte a été désactivé. Contactez votre administrateur.');
    }

    const isPasswordValid = await bcrypt.compare(input.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new ApiError(401, ErrorCodes.UNAUTHORIZED, 'Email ou mot de passe incorrect');
    }

    // Update last login
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    // Record audit log
    await prisma.auditLog.create({
      data: {
        tenantId: user.tenantId,
        userId: user.id,
        action: 'LOGIN',
        entity: 'User',
        entityId: user.id,
        ipAddress: clientMeta?.ip,
        userAgent: clientMeta?.userAgent,
      },
    });

    const tokens = await this.generateTokens(user);

    return {
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role as UserRole,
        status: user.status as UserStatus,
        avatar: user.avatar,
        tenantId: user.tenantId,
        tenant: {
          id: user.tenant.id,
          name: user.tenant.name,
          slug: user.tenant.slug,
          plan: user.tenant.plan as PlanType,
          currency: user.tenant.currency,
        },
      },
      tokens,
    };
  }

  async refreshToken(tokenStr: string): Promise<{ accessToken: string; expiresIn: number }> {
    const refreshTokenRecord = await prisma.refreshToken.findUnique({
      where: { token: tokenStr },
      include: { user: true },
    });

    if (!refreshTokenRecord || refreshTokenRecord.revokedAt || refreshTokenRecord.expiresAt < new Date()) {
      throw new ApiError(401, ErrorCodes.UNAUTHORIZED, 'Jeton de rafraîchissement invalide ou expiré');
    }

    const payload: JwtUserPayload = {
      sub: refreshTokenRecord.user.id,
      tenantId: refreshTokenRecord.user.tenantId,
      email: refreshTokenRecord.user.email,
      role: refreshTokenRecord.user.role as UserRole,
      firstName: refreshTokenRecord.user.firstName,
      lastName: refreshTokenRecord.user.lastName,
    };

    const accessToken = jwt.sign(payload, env.JWT_ACCESS_SECRET, {
      expiresIn: env.JWT_ACCESS_EXPIRY as any,
    });

    return {
      accessToken,
      expiresIn: 15 * 60, // 15 minutes
    };
  }

  async logout(tokenStr: string): Promise<void> {
    await prisma.refreshToken.updateMany({
      where: { token: tokenStr },
      data: { revokedAt: new Date() },
    });
  }

  async getMe(userId: string): Promise<AuthSessionResponse['user']> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { tenant: true },
    });

    if (!user) {
      throw new ApiError(404, ErrorCodes.NOT_FOUND, 'Utilisateur introuvable');
    }

    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role as UserRole,
      status: user.status as UserStatus,
      avatar: user.avatar,
      tenantId: user.tenantId,
      tenant: {
        id: user.tenant.id,
        name: user.tenant.name,
        slug: user.tenant.slug,
        plan: user.tenant.plan as PlanType,
        currency: user.tenant.currency,
      },
    };
  }

  private async generateTokens(user: { id: string; tenantId: string; email: string; role: string; firstName: string; lastName: string }) {
    const payload: JwtUserPayload = {
      sub: user.id,
      tenantId: user.tenantId,
      email: user.email,
      role: user.role as UserRole,
      firstName: user.firstName,
      lastName: user.lastName,
    };

    const accessToken = jwt.sign(payload, env.JWT_ACCESS_SECRET, {
      expiresIn: env.JWT_ACCESS_EXPIRY as any,
    });

    const refreshTokenString = 'rt_' + Math.random().toString(36).substring(2) + Date.now().toString(36);
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 days

    await prisma.refreshToken.create({
      data: {
        userId: user.id,
        token: refreshTokenString,
        expiresAt,
      },
    });

    return {
      accessToken,
      refreshToken: refreshTokenString,
      expiresIn: 15 * 60, // 15 minutes
    };
  }
}
