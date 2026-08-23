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

  /* ── Genesis Nav Link classes ── */
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center ${
      isCollapsed ? 'justify-center px-0 py-2.5' : 'justify-between px-3 py-2'
    } rounded-[6px] text-[13px] font-medium transition-all duration-200 ease-genesis ${
      isActive
        ? 'bg-primary/8 text-primary font-semibold border-l-2 border-primary'
        : 'text-[#6B6B6B] hover:bg-[#fcfaf7] hover:text-[#0A0A0A]'
    }`;

  /* ── Section label ── */
  const SectionLabel: React.FC<{ icon?: React.ReactNode; label: string }> = ({ icon, label }) =>
    !isCollapsed ? (
      <div className="px-3 py-1.5 text-overline genesis-overline flex items-center gap-1.5">
        {icon}
        <span>{label}</span>
      </div>
    ) : (
      <div className="h-px bg-[#E8E8EC] my-2 mx-2" />
    );

  return (
    <aside
      className={`${
        isCollapsed ? 'w-[68px]' : 'w-60'
      } bg-white border-r border-[#E8E8EC] flex flex-col h-screen sticky top-0 shrink-0 z-30 transition-all duration-200 ease-genesis select-none`}
    >
      {/* Brand Header & Collapse Toggle */}
      <div
        className={`p-3 border-b border-[#E8E8EC] flex items-center ${
          isCollapsed ? 'justify-center' : 'justify-between'
        } min-h-[56px]`}
      >
        {!isCollapsed && (
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-[6px] bg-primary flex items-center justify-center text-white font-bold text-sm tracking-wider shrink-0">
              Y
            </div>
            <div className="truncate">
              <div className="font-semibold text-sm tracking-tight text-[#0A0A0A] flex items-center gap-1.5 font-display">
                YADEC{' '}
                <span className="text-[10px] font-bold text-primary bg-primary/8 px-1.5 py-0.5 rounded-[4px]">
                  OS
                </span>
              </div>
              <div className="text-[10px] text-[#9C9C9C] font-medium tracking-wide truncate">
                Growth Intelligence
              </div>
            </div>
          </div>
        )}

        <button
          onClick={toggleCollapsed}
          title={isCollapsed ? 'Déplier le menu latéral' : 'Réduire le menu latéral'}
          className={`p-1.5 rounded-[6px] hover:bg-[#fcfaf7] text-[#9C9C9C] hover:text-[#0A0A0A] transition-all duration-200 ${
            isCollapsed ? 'w-full flex items-center justify-center' : 'shrink-0'
          }`}
        >
          {isCollapsed ? (
            <PanelLeftOpen className="w-4 h-4 text-primary" />
          ) : (
            <PanelLeftClose className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-2 py-3 space-y-5">
        {/* Section GOUVERNANCE & ADMIN */}
        {isAdminOrSuper && (
          <div className="space-y-0.5">
            <SectionLabel icon={<Shield className="w-3 h-3" />} label="Gouvernance" />
            <div className="space-y-0.5">
              <NavLink to="/admin" end title={isCollapsed ? 'Cockpit Admin' : undefined} className={navLinkClass}>
                <div className="flex items-center gap-2.5">
                  <LayoutDashboard className="w-4 h-4 shrink-0" />
                  {!isCollapsed && <span>Cockpit Admin</span>}
                </div>
                {!isCollapsed && <ChevronRight className="w-3 h-3 opacity-40" />}
              </NavLink>

              <NavLink to="/admin/users" title={isCollapsed ? 'Gestion Utilisateurs' : undefined} className={navLinkClass}>
                <div className="flex items-center gap-2.5">
                  <UserCheck className="w-4 h-4 shrink-0" />
                  {!isCollapsed && <span>Gestion Utilisateurs</span>}
                </div>
                {!isCollapsed && <ChevronRight className="w-3 h-3 opacity-40" />}
              </NavLink>
            </div>
          </div>
        )}

        {/* Section 1 : PILOTAGE & INTELLIGENCE */}
        <div className="space-y-0.5">
          <SectionLabel label="Pilotage & Intelligence" />
          <div className="space-y-0.5">
            <NavLink to="/command-center" title={isCollapsed ? 'Command Center' : undefined} className={navLinkClass}>
              <div className="flex items-center gap-2.5">
                <BarChart3 className="w-4 h-4 shrink-0" />
                {!isCollapsed && <span>Command Center</span>}
              </div>
              {!isCollapsed && <ChevronRight className="w-3 h-3 opacity-40" />}
            </NavLink>

            <NavLink to="/data-hub" title={isCollapsed ? 'Customer 360' : undefined} className={navLinkClass}>
              <div className="flex items-center gap-2.5">
                <Users className="w-4 h-4 shrink-0" />
                {!isCollapsed && <span>Customer 360</span>}
              </div>
              {!isCollapsed && <ChevronRight className="w-3 h-3 opacity-40" />}
            </NavLink>

            <NavLink to="/attribution" title={isCollapsed ? 'Attribution Engine' : undefined} className={navLinkClass}>
              <div className="flex items-center gap-2.5">
                <TrendingUp className="w-4 h-4 shrink-0" />
                {!isCollapsed && <span>Attribution Engine</span>}
              </div>
              {!isCollapsed && <ChevronRight className="w-3 h-3 opacity-40" />}
            </NavLink>

            <NavLink to="/forecast" title={isCollapsed ? 'Revenue Forecast' : undefined} className={navLinkClass}>
              <div className="flex items-center gap-2.5">
                <Target className="w-4 h-4 shrink-0" />
                {!isCollapsed && <span>Revenue Forecast</span>}
              </div>
              {!isCollapsed && <ChevronRight className="w-3 h-3 opacity-40" />}
            </NavLink>
          </div>
        </div>

        {/* Section 2 : EXÉCUTION & ACTIONS */}
        <div className="space-y-0.5">
          <SectionLabel label="Exécution & Actions" />
          <div className="space-y-0.5">
            <NavLink to="/copilot" title={isCollapsed ? 'AI Growth & Action' : undefined} className={navLinkClass}>
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-primary shrink-0" />
                {!isCollapsed && <span>AI Growth & Action</span>}
              </div>
              {!isCollapsed ? (
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] bg-primary/8 text-primary px-1.5 py-0.5 rounded-[4px] font-mono font-semibold">
                    IA
                  </span>
                  <ChevronRight className="w-3 h-3 opacity-40" />
                </div>
              ) : (
                <span className="absolute top-1 right-1.5 w-1.5 h-1.5 rounded-full bg-primary" />
              )}
            </NavLink>

            <NavLink to="/campaigns" title={isCollapsed ? 'Campaign Manager' : undefined} className={navLinkClass}>
              <div className="flex items-center gap-2.5">
                <Layers className="w-4 h-4 shrink-0" />
                {!isCollapsed && <span>Campaign Manager</span>}
              </div>
              {!isCollapsed && <ChevronRight className="w-3 h-3 opacity-40" />}
            </NavLink>
          </div>
        </div>
      </div>

      {/* Section 3 : PARAMÈTRES & COMPTE — Anchored bottom */}
      <div className="p-2 border-t border-[#E8E8EC] space-y-0.5 bg-white shrink-0">
        {!isCollapsed && (
          <div className="px-3 py-1 genesis-overline">
            Paramètres & Compte
          </div>
        )}

        <NavLink
          to="/admin/profile"
          title={isCollapsed ? `Profil (${user?.firstName} ${user?.lastName})` : undefined}
          className={navLinkClass}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-full bg-primary text-white font-semibold flex items-center justify-center text-[10px] shrink-0">
              {user?.firstName?.[0]}
              {user?.lastName?.[0]}
            </div>
            {!isCollapsed && (
              <div className="truncate text-left">
                <div className="font-semibold text-[#0A0A0A] truncate text-[13px]">
                  {user?.firstName} {user?.lastName}
                </div>
                <div className="text-[10px] text-[#9C9C9C] font-mono truncate">
                  {user?.role}
                </div>
              </div>
            )}
          </div>
          {!isCollapsed && <Settings className="w-3.5 h-3.5 opacity-40 shrink-0" />}
        </NavLink>

        <button
          onClick={logout}
          title={isCollapsed ? 'Déconnexion' : undefined}
          className={`w-full flex items-center ${
            isCollapsed ? 'justify-center px-0 py-2.5' : 'justify-start gap-2.5 px-3 py-2'
          } text-[13px] font-medium text-[#EF4444] hover:bg-[#FEE2E2] rounded-[6px] transition-all duration-200`}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!isCollapsed && <span>Déconnexion</span>}
        </button>
      </div>
    </aside>
  );
};
