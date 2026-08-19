import React from 'react';
import { Bell, Sparkles, Building, Globe } from 'lucide-react';
import { useAuthStore } from '../../stores/auth.store.js';
import { RoleBadge } from '../ui/Badge.js';

export const Topbar: React.FC = () => {
  const user = useAuthStore((state) => state.user);

  return (
    <header className="h-16 bg-surface/85 backdrop-blur-md border-b border-outline-variant/50 fixed top-0 right-0 left-64 z-20 px-8 flex items-center justify-between">
      {/* Left: Organization context & Badges */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container border border-outline-variant/60 text-xs font-semibold text-on-surface">
          <Building className="w-3.5 h-3.5 text-primary" />
          <span>{user?.tenant?.name || 'YADEC Consulting'}</span>
        </div>

        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-container text-secondary-on-container text-[11px] font-bold">
          <Globe className="w-3 h-3" />
          <span>{user?.tenant?.currency || 'XOF'} (FCFA)</span>
        </div>

        {user && <RoleBadge role={user.role} />}
      </div>

      {/* Right: Quick actions, notifications, AI status */}
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-tertiary-fixed text-tertiary-on-container text-xs font-bold shadow-sm">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Growth Engine Actif</span>
        </div>

        <button className="w-9 h-9 rounded-full bg-surface-container hover:bg-surface-container-highest flex items-center justify-center text-on-surface-variant transition-colors relative">
          <Bell className="w-4 h-4" />
          <span className="w-2 h-2 rounded-full bg-primary absolute top-2 right-2 ring-2 ring-surface" />
        </button>

        <div className="flex items-center gap-2 pl-3 border-l border-outline-variant/50">
          <div className="w-8 h-8 rounded-full bg-primary text-white font-bold text-xs flex items-center justify-center shadow-sm">
            {user?.firstName?.[0]}
            {user?.lastName?.[0]}
          </div>
          <div className="hidden md:block text-left">
            <div className="text-xs font-bold text-on-surface leading-tight">
              {user?.firstName} {user?.lastName}
            </div>
            <div className="text-[10px] text-on-surface-variant leading-tight font-mono">
              {user?.email}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
