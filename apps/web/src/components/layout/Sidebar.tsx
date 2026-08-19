import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Shield,
  BarChart3,
  TrendingUp,
  Target,
  Sparkles,
  Zap,
  Layers,
  Settings,
  UserCheck,
  ChevronRight,
  LogOut,
} from 'lucide-react';
import { useAuthStore } from '../../stores/auth.store.js';
import { UserRole } from '@yadec/shared';

export const Sidebar: React.FC = () => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const isAdminOrSuper =
    user?.role === UserRole.SUPER_ADMIN || user?.role === UserRole.ADMIN;

  return (
    <aside className="w-64 bg-surface-container/95 border-r border-outline-variant/60 flex flex-col h-screen sticky top-0 shrink-0 z-30 transition-all duration-300 backdrop-blur-md">
      {/* Brand Header */}
      <div className="p-5 border-b border-surface-container-highest/60 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-white shadow-glow-terracotta font-bold text-lg tracking-wider">
            Y
          </div>
          <div>
            <div className="font-extrabold text-base tracking-tight text-on-surface flex items-center gap-1.5">
              YADEC <span className="text-xs font-bold text-primary bg-primary-fixed px-1.5 py-0.5 rounded-full">OS™</span>
            </div>
            <div className="text-[10px] text-on-surface-variant font-medium tracking-wide">
              Architecte de Croissance™
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {/* Section GOUVERNANCE & ADMIN (mise en avant pour la Phase 1) */}
        {isAdminOrSuper && (
          <div>
            <div className="px-3 mb-2 text-[10px] font-extrabold uppercase tracking-widest text-primary font-mono flex items-center gap-1.5">
              <Shield className="w-3 h-3" />
              Gouvernance & Admin
            </div>
            <div className="space-y-1">
              <NavLink
                to="/admin"
                end
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-primary text-white font-bold shadow-sm'
                      : 'text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface'
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Cockpit Admin</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              </NavLink>

              <NavLink
                to="/admin/users"
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-primary text-white font-bold shadow-sm'
                      : 'text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface'
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  <UserCheck className="w-4 h-4" />
                  <span>Gestion Utilisateurs</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              </NavLink>
            </div>
          </div>
        )}

        {/* Section 1 : PILOTAGE STRATÉGIQUE */}
        <div>
          <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/80 font-mono">
            1. Pilotage Stratégique
          </div>
          <div className="space-y-1">
            <NavLink
              to="/command-center"
              className={({ isActive }) =>
                `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-primary text-white font-bold shadow-sm'
                    : 'text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <BarChart3 className="w-4 h-4" />
                <span>Command Center™</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </NavLink>

            <NavLink
              to="/data-hub"
              className={({ isActive }) =>
                `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-primary text-white font-bold shadow-sm'
                    : 'text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <Users className="w-4 h-4" />
                <span>Customer 360™</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </NavLink>
          </div>
        </div>

        {/* Section 2 : REVENUE INTELLIGENCE */}
        <div>
          <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/80 font-mono">
            2. Revenue Intelligence
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-between px-3.5 py-2 rounded-xl text-sm text-on-surface-variant/70 cursor-not-allowed hover:bg-surface-container-highest/30">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-4 h-4 text-tertiary" />
                <span>Attribution Engine™</span>
              </div>
              <span className="text-[9px] bg-surface-container-highest px-1.5 py-0.5 rounded text-on-surface-variant font-mono">P0</span>
            </div>

            <div className="flex items-center justify-between px-3.5 py-2 rounded-xl text-sm text-on-surface-variant/70 cursor-not-allowed hover:bg-surface-container-highest/30">
              <div className="flex items-center gap-3">
                <Target className="w-4 h-4 text-tertiary" />
                <span>Revenue Forecast™</span>
              </div>
              <span className="text-[9px] bg-surface-container-highest px-1.5 py-0.5 rounded text-on-surface-variant font-mono">P0</span>
            </div>

            <div className="flex items-center justify-between px-3.5 py-2 rounded-xl text-sm text-on-surface-variant/70 cursor-not-allowed hover:bg-surface-container-highest/30">
              <div className="flex items-center gap-3">
                <Sparkles className="w-4 h-4 text-tertiary" />
                <span>AI Growth Copilot™</span>
              </div>
              <span className="text-[9px] bg-tertiary-fixed text-tertiary-on-container px-1.5 py-0.5 rounded font-mono font-bold">IA</span>
            </div>
          </div>
        </div>

        {/* Section 3 : EXÉCUTION & ACTIONS */}
        <div>
          <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/80 font-mono">
            3. Exécution & Actions
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-between px-3.5 py-2 rounded-xl text-sm text-on-surface-variant/70 cursor-not-allowed hover:bg-surface-container-highest/30">
              <div className="flex items-center gap-3">
                <Zap className="w-4 h-4 text-primary" />
                <span>Action Center™</span>
              </div>
              <span className="text-[9px] bg-surface-container-highest px-1.5 py-0.5 rounded text-on-surface-variant font-mono">P0</span>
            </div>

            <div className="flex items-center justify-between px-3.5 py-2 rounded-xl text-sm text-on-surface-variant/70 cursor-not-allowed hover:bg-surface-container-highest/30">
              <div className="flex items-center gap-3">
                <Layers className="w-4 h-4 text-on-surface-variant" />
                <span>Campaign Manager™</span>
              </div>
              <span className="text-[9px] bg-surface-container-highest px-1.5 py-0.5 rounded text-on-surface-variant font-mono">P1</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer User Info */}
      <div className="p-3 border-t border-surface-container-highest/60 bg-surface-container-low/40">
        <NavLink
          to="/admin/profile"
          className="flex items-center justify-between p-2 rounded-xl hover:bg-surface-container-highest transition-colors mb-2"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center text-xs">
              {user?.firstName?.[0]}
              {user?.lastName?.[0]}
            </div>
            <div className="truncate">
              <div className="text-xs font-bold text-on-surface truncate">
                {user?.firstName} {user?.lastName}
              </div>
              <div className="text-[10px] text-on-surface-variant truncate font-mono">
                {user?.role}
              </div>
            </div>
          </div>
          <Settings className="w-4 h-4 text-on-surface-variant shrink-0" />
        </NavLink>

        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-semantic-error hover:bg-semantic-error-container/40 rounded-xl transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Déconnexion</span>
        </button>
      </div>
    </aside>
  );
};
