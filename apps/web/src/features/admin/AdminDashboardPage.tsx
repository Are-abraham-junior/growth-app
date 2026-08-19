import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  ShieldCheck,
  Activity,
  UserPlus,
  ArrowUpRight,
  Sparkles,
  Server,
  Layers,
  Clock,
} from 'lucide-react';
import { Card } from '../../components/ui/Card.js';
import { Button } from '../../components/ui/Button.js';
import { RoleBadge } from '../../components/ui/Badge.js';
import { apiClient } from '../../lib/api-client.js';
import { useAuthStore } from '../../stores/auth.store.js';
import { AdminDashboardMetrics, UserRole } from '@yadec/shared';

export const AdminDashboardPage: React.FC = () => {
  const user = useAuthStore((state) => state.user);
  const [metrics, setMetrics] = useState<AdminDashboardMetrics | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const response = await apiClient.get('/admin/metrics');
        setMetrics(response.data.data);
      } catch (err: any) {
        setError(err.response?.data?.error?.message || 'Erreur de chargement des métriques');
      } finally {
        setIsLoading(false);
      }
    };
    fetchMetrics();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-surface-container via-surface-container-low to-primary-fixed/30 border border-outline-variant p-8 shadow-sm">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-primary text-xs font-bold uppercase tracking-wider mb-3 font-mono">
              <ShieldCheck className="w-3.5 h-3.5" />
              Cockpit d'Administration Générale
            </div>
            <h1 className="text-3xl font-extrabold text-on-surface tracking-tight">
              Bienvenue, {user?.firstName} {user?.lastName}
            </h1>
            <p className="text-sm text-on-surface-variant mt-1.5 max-w-2xl">
              Pilotez les utilisateurs, les rôles stratégiques (<span className="font-semibold text-primary">Super Admin</span>, <span className="font-semibold text-primary">Admin</span>, <span className="font-semibold text-secondary">CMO</span>) et supervisez la gouvernance multi-tenant de YADEC Growth OS™.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/admin/users">
              <Button variant="primary" leftIcon={<UserPlus className="w-4 h-4" />}>
                Gérer les utilisateurs
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-semantic-error-container text-semantic-on-error-container text-sm font-medium">
          {error}
        </div>
      )}

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Users */}
        <Card variant="glass" padding="lg" className="relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant font-mono">
              Total Utilisateurs
            </span>
            <div className="w-9 h-9 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-black text-on-surface font-mono">
              {isLoading ? '...' : metrics?.totalUsers || 0}
            </div>
            <div className="text-xs text-on-surface-variant mt-1 flex items-center gap-1.5">
              <span className="text-secondary font-bold">
                {metrics?.activeUsers || 0} actifs
              </span>
              <span>sur la plateforme</span>
            </div>
          </div>
        </Card>

        {/* Super Admins & Admins */}
        <Card variant="glass" padding="lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant font-mono">
              Administrateurs
            </span>
            <div className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center shadow-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-black text-on-surface font-mono">
              {isLoading
                ? '...'
                : (metrics?.usersByRole?.[UserRole.SUPER_ADMIN] || 0) +
                  (metrics?.usersByRole?.[UserRole.ADMIN] || 0)}
            </div>
            <div className="text-xs text-on-surface-variant mt-1">
              {(metrics?.usersByRole?.[UserRole.SUPER_ADMIN] || 0)} Super Admin •{' '}
              {(metrics?.usersByRole?.[UserRole.ADMIN] || 0)} Admin
            </div>
          </div>
        </Card>

        {/* CMO / Directions Marketing */}
        <Card variant="glass" padding="lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant font-mono">
              Direction Marketing / CMO
            </span>
            <div className="w-9 h-9 rounded-xl bg-secondary-container text-secondary flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-black text-on-surface font-mono">
              {isLoading ? '...' : metrics?.usersByRole?.[UserRole.CMO] || 0}
            </div>
            <div className="text-xs text-secondary font-semibold mt-1">
              Centre de décision pilotage
            </div>
          </div>
        </Card>

        {/* System Health */}
        <Card variant="glass" padding="lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant font-mono">
              État du Système
            </span>
            <div className="w-9 h-9 rounded-xl bg-tertiary-fixed text-tertiary flex items-center justify-center">
              <Server className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-xl font-bold text-on-surface flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-semantic-success animate-pulse" />
              Opérationnel
            </div>
            <div className="text-xs text-on-surface-variant mt-1 font-mono">
              PostgreSQL • Multi-tenant RLS
            </div>
          </div>
        </Card>
      </div>

      {/* Main Sections: Role Breakdown & Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Roles Distribution */}
        <Card variant="glass" padding="lg" className="lg:col-span-1 space-y-4">
          <div className="flex items-center justify-between border-b border-surface-container-highest pb-3">
            <div className="flex items-center gap-2 font-bold text-base text-on-surface">
              <Layers className="w-4 h-4 text-primary" />
              <span>Répartition par Rôles</span>
            </div>
          </div>

          <div className="space-y-3">
            {Object.values(UserRole).map((role) => {
              const count = metrics?.usersByRole?.[role] || 0;
              return (
                <div
                  key={role}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-surface-container/60 hover:bg-surface-container transition-colors"
                >
                  <RoleBadge role={role} />
                  <span className="font-mono text-sm font-bold text-on-surface">
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Recent Activity Audit Stream */}
        <Card variant="glass" padding="lg" className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between border-b border-surface-container-highest pb-3">
            <div className="flex items-center gap-2 font-bold text-base text-on-surface">
              <Activity className="w-4 h-4 text-primary" />
              <span>Journal d'Activité & Audit</span>
            </div>
            <span className="text-xs text-on-surface-variant font-mono">
              Traçabilité en direct
            </span>
          </div>

          <div className="space-y-3">
            {isLoading ? (
              <div className="text-center py-8 text-xs text-on-surface-variant">
                Chargement des logs d'audit...
              </div>
            ) : metrics?.recentActivity && metrics.recentActivity.length > 0 ? (
              metrics.recentActivity.map((log) => (
                <div
                  key={log.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-surface-lowest/80 border border-outline-variant/40 text-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-on-surface font-bold text-[10px] font-mono">
                      LOG
                    </div>
                    <div>
                      <div className="font-bold text-on-surface">
                        {log.action} • <span className="font-normal text-on-surface-variant">{log.entity}</span>
                      </div>
                      <div className="text-[11px] text-on-surface-variant/80">
                        {log.user ? `${log.user.name} (${log.user.email})` : 'Système'}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-on-surface-variant font-mono text-[11px]">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(log.createdAt).toLocaleTimeString('fr-FR')}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-xs text-on-surface-variant">
                Aucune activité enregistrée pour le moment.
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};
