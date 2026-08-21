import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Shield,
  BarChart3,
  TrendingUp,
  Target,
  Sparkles,
  Layers,
  Settings,
  UserCheck,
  ChevronRight,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { useAuthStore } from '../../stores/auth.store.js';
import { UserRole } from '@yadec/shared';

export const Sidebar: React.FC = () => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const [isCollapsed, setIsCollapsed] = useState(() => {
    return localStorage.getItem('yadec_sidebar_collapsed') === 'true';
  });

  const toggleCollapsed = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem('yadec_sidebar_collapsed', String(next));
      return next;
    });
  };

  const isAdminOrSuper =
    user?.role === UserRole.SUPER_ADMIN || user?.role === UserRole.ADMIN;

  return (
    <aside
      className={`${
        isCollapsed ? 'w-[72px]' : 'w-64'
      } bg-surface-container/95 border-r border-outline-variant/60 flex flex-col h-screen sticky top-0 shrink-0 z-30 transition-all duration-300 ease-out backdrop-blur-md select-none`}
    >
      {/* Brand Header & Collapse Toggle */}
      <div
        className={`p-3.5 border-b border-surface-container-highest/60 flex items-center ${
          isCollapsed ? 'justify-center' : 'justify-between'
        } min-h-[64px]`}
      >
        {/* Logo & Brand title (ONLY visible when expanded) */}
        {!isCollapsed && (
          <div className="flex items-center gap-3 overflow-hidden animate-in fade-in duration-200">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-white shadow-glow-terracotta font-bold text-base tracking-wider shrink-0">
              Y
            </div>
            <div className="truncate">
              <div className="font-extrabold text-sm tracking-tight text-on-surface flex items-center gap-1.5">
                YADEC{' '}
                <span className="text-[10px] font-bold text-primary bg-primary-fixed px-1.5 py-0.5 rounded-full">
                  OS
                </span>
              </div>
              <div className="text-[9px] text-on-surface-variant font-medium tracking-wide truncate">
                Architecte de Croissance
              </div>
            </div>
          </div>
        )}

        {/* Collapse Button */}
        <button
          onClick={toggleCollapsed}
          title={isCollapsed ? 'Déplier le menu latéral' : 'Réduire le menu latéral'}
          className={`p-2 rounded-xl hover:bg-surface-container-highest text-on-surface-variant hover:text-on-surface transition-all active:scale-95 ${
            isCollapsed ? 'w-full flex items-center justify-center' : 'shrink-0'
          }`}
        >
          {isCollapsed ? (
            <PanelLeftOpen className="w-5 h-5 text-primary hover:scale-110 transition-transform" />
          ) : (
            <PanelLeftClose className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Navigation Links & User Profile in Compact Flow */}
      <div className="flex-1 overflow-y-auto px-2.5 py-3 space-y-4">
        {/* Section GOUVERNANCE & ADMIN */}
        {isAdminOrSuper && (
          <div className="space-y-1">
            {!isCollapsed ? (
              <div className="px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-primary font-mono flex items-center gap-1.5">
                <Shield className="w-3 h-3" />
                <span>Gouvernance</span>
              </div>
            ) : (
              <div className="h-px bg-outline-variant/40 my-1 mx-1.5" />
            )}

            <div className="space-y-0.5">
              <NavLink
                to="/admin"
                end
                title={isCollapsed ? 'Cockpit Admin' : undefined}
                className={({ isActive }) =>
                  `flex items-center ${
                    isCollapsed ? 'justify-center px-0 py-2.5' : 'justify-between px-3 py-2'
                  } rounded-xl text-xs font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-primary text-white font-bold shadow-sm'
                      : 'text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface'
                  }`
                }
              >
                <div className="flex items-center gap-2.5">
                  <LayoutDashboard className="w-4 h-4 shrink-0" />
                  {!isCollapsed && <span>Cockpit Admin</span>}
                </div>
                {!isCollapsed && <ChevronRight className="w-3.5 h-3.5 opacity-60" />}
              </NavLink>

              <NavLink
                to="/admin/users"
                title={isCollapsed ? 'Gestion Utilisateurs' : undefined}
                className={({ isActive }) =>
                  `flex items-center ${
                    isCollapsed ? 'justify-center px-0 py-2.5' : 'justify-between px-3 py-2'
                  } rounded-xl text-xs font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-primary text-white font-bold shadow-sm'
                      : 'text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface'
                  }`
                }
              >
                <div className="flex items-center gap-2.5">
                  <UserCheck className="w-4 h-4 shrink-0" />
                  {!isCollapsed && <span>Gestion Utilisateurs</span>}
                </div>
                {!isCollapsed && <ChevronRight className="w-3.5 h-3.5 opacity-60" />}
              </NavLink>
            </div>
          </div>
        )}

        {/* Section 1 : PILOTAGE & INTELLIGENCE */}
        <div className="space-y-1">
          {!isCollapsed ? (
            <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/80 font-mono">
              Pilotage & Intelligence
            </div>
          ) : (
            <div className="h-px bg-outline-variant/40 my-1 mx-1.5" />
          )}

          <div className="space-y-0.5">
            <NavLink
              to="/command-center"
              title={isCollapsed ? 'Command Center' : undefined}
              className={({ isActive }) =>
                `flex items-center ${
                  isCollapsed ? 'justify-center px-0 py-2.5' : 'justify-between px-3 py-2'
                } rounded-xl text-xs font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-primary text-white font-bold shadow-sm'
                    : 'text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface'
                }`
              }
            >
              <div className="flex items-center gap-2.5">
                <BarChart3 className="w-4 h-4 shrink-0" />
                {!isCollapsed && <span>Command Center</span>}
              </div>
              {!isCollapsed && <ChevronRight className="w-3.5 h-3.5 opacity-60" />}
            </NavLink>

            <NavLink
              to="/data-hub"
              title={isCollapsed ? 'Customer 360' : undefined}
              className={({ isActive }) =>
                `flex items-center ${
                  isCollapsed ? 'justify-center px-0 py-2.5' : 'justify-between px-3 py-2'
                } rounded-xl text-xs font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-primary text-white font-bold shadow-sm'
                    : 'text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface'
                }`
              }
            >
              <div className="flex items-center gap-2.5">
                <Users className="w-4 h-4 shrink-0" />
                {!isCollapsed && <span>Customer 360</span>}
              </div>
              {!isCollapsed && <ChevronRight className="w-3.5 h-3.5 opacity-60" />}
            </NavLink>

            <NavLink
              to="/attribution"
              title={isCollapsed ? 'Attribution Engine' : undefined}
              className={({ isActive }) =>
                `flex items-center ${
                  isCollapsed ? 'justify-center px-0 py-2.5' : 'justify-between px-3 py-2'
                } rounded-xl text-xs font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-primary text-white font-bold shadow-sm'
                    : 'text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface'
                }`
              }
            >
              <div className="flex items-center gap-2.5">
                <TrendingUp className="w-4 h-4 shrink-0" />
                {!isCollapsed && <span>Attribution Engine</span>}
              </div>
              {!isCollapsed && <ChevronRight className="w-3.5 h-3.5 opacity-60" />}
            </NavLink>

            <NavLink
              to="/forecast"
              title={isCollapsed ? 'Revenue Forecast' : undefined}
              className={({ isActive }) =>
                `flex items-center ${
                  isCollapsed ? 'justify-center px-0 py-2.5' : 'justify-between px-3 py-2'
                } rounded-xl text-xs font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-primary text-white font-bold shadow-sm'
                    : 'text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface'
                }`
              }
            >
              <div className="flex items-center gap-2.5">
                <Target className="w-4 h-4 shrink-0" />
                {!isCollapsed && <span>Revenue Forecast</span>}
              </div>
              {!isCollapsed && <ChevronRight className="w-3.5 h-3.5 opacity-60" />}
            </NavLink>
          </div>
        </div>

        {/* Section 2 : EXÉCUTION & ACTIONS */}
        <div className="space-y-1">
          {!isCollapsed ? (
            <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/80 font-mono">
              Exécution & Actions
            </div>
          ) : (
            <div className="h-px bg-outline-variant/40 my-1 mx-1.5" />
          )}

          <div className="space-y-0.5">
            <NavLink
              to="/copilot"
              title={isCollapsed ? 'AI Growth & Action' : undefined}
              className={({ isActive }) =>
                `flex items-center ${
                  isCollapsed ? 'justify-center px-0 py-2.5 relative' : 'justify-between px-3 py-2'
                } rounded-xl text-xs font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-primary text-white font-bold shadow-sm'
                    : 'text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface'
                }`
              }
            >
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-tertiary shrink-0" />
                {!isCollapsed && <span>AI Growth & Action</span>}
              </div>
              {!isCollapsed ? (
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] bg-tertiary-fixed text-tertiary-on-container px-1.5 py-0.5 rounded font-mono font-bold">
                    IA
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                </div>
              ) : (
                <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-tertiary shadow-sm" />
              )}
            </NavLink>

            <div
              title={isCollapsed ? 'Campaign Manager (P1)' : undefined}
              className={`flex items-center ${
                isCollapsed ? 'justify-center px-0 py-2.5' : 'justify-between px-3 py-1.5'
              } rounded-xl text-xs text-on-surface-variant/60 cursor-not-allowed hover:bg-surface-container-highest/30`}
            >
              <div className="flex items-center gap-2.5">
                <Layers className="w-4 h-4 text-on-surface-variant/70 shrink-0" />
                {!isCollapsed && <span>Campaign Manager</span>}
              </div>
              {!isCollapsed && (
                <span className="text-[9px] bg-surface-container-highest px-1.5 py-0.5 rounded text-on-surface-variant font-mono">
                  P1
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Section 3 : PARAMÈTRES & COMPTE (Groupé directement sous les menus) */}
        <div className="pt-2 border-t border-outline-variant/60 space-y-1">
          {!isCollapsed ? (
            <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/80 font-mono">
              Paramètres & Compte
            </div>
          ) : (
            <div className="h-px bg-outline-variant/40 my-1 mx-1.5" />
          )}

          <div className="space-y-0.5">
            <NavLink
              to="/admin/profile"
              title={isCollapsed ? `Profil (${user?.firstName} ${user?.lastName})` : undefined}
              className={({ isActive }) =>
                `flex items-center ${
                  isCollapsed ? 'justify-center px-0 py-2.5' : 'justify-between px-3 py-2'
                } rounded-xl text-xs font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-primary text-white font-bold shadow-sm'
                    : 'text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface'
                }`
              }
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-6 h-6 rounded-lg bg-primary/20 text-primary font-bold flex items-center justify-center text-[10px] shrink-0">
                  {user?.firstName?.[0]}
                  {user?.lastName?.[0]}
                </div>
                {!isCollapsed && (
                  <div className="truncate text-left">
                    <div className="font-bold text-on-surface truncate text-xs">
                      {user?.firstName} {user?.lastName}
                    </div>
                    <div className="text-[9px] text-on-surface-variant font-mono truncate">
                      {user?.role}
                    </div>
                  </div>
                )}
              </div>
              {!isCollapsed && <Settings className="w-3.5 h-3.5 opacity-60 shrink-0" />}
            </NavLink>

            <button
              onClick={logout}
              title={isCollapsed ? 'Déconnexion' : undefined}
              className={`w-full flex items-center ${
                isCollapsed ? 'justify-center px-0 py-2.5' : 'justify-start gap-2.5 px-3 py-2'
              } text-xs font-semibold text-semantic-error hover:bg-semantic-error-container/30 rounded-xl transition-colors active:scale-95`}
            >
              <LogOut className="w-4 h-4 shrink-0" />
              {!isCollapsed && <span>Déconnexion</span>}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};
