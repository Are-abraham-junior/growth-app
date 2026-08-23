import React from 'react';
import { Bell, Sparkles, Building, Globe } from 'lucide-react';
import { useAuthStore } from '../../stores/auth.store.js';
import { RoleBadge } from '../ui/Badge.js';

export const Topbar: React.FC = () => {
  const user = useAuthStore((state) => state.user);

  return (
    <header className="h-14 bg-white/90 backdrop-blur-md border-b border-[#E8E8EC] sticky top-0 w-full z-20 px-6 flex items-center justify-between">
      {/* Left: Organization context & Badges */}
      <div className="flex items-center gap-2.5">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-[6px] bg-[#fcfaf7] border border-[#E8E8EC] text-[13px] font-medium text-[#0A0A0A]">
          <Building className="w-3.5 h-3.5 text-primary" />
          <span>{user?.tenant?.name || 'YADEC Consulting'}</span>
        </div>

        <div className="genesis-chip">
          <Globe className="w-3 h-3" />
          <span>{user?.tenant?.currency || 'XOF'} (FCFA)</span>
        </div>

        {user && <RoleBadge role={user.role} />}
      </div>

      {/* Right: Quick actions, notifications, AI status */}
      <div className="flex items-center gap-2.5">
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] bg-primary/8 text-primary text-[12px] font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Growth Engine Actif</span>
        </div>

        <button className="w-8 h-8 rounded-[6px] bg-[#fcfaf7] hover:bg-[#F0F0F2] flex items-center justify-center text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors duration-200 relative">
          <Bell className="w-4 h-4" />
          <span className="w-1.5 h-1.5 rounded-full bg-primary absolute top-1.5 right-1.5 ring-2 ring-white" />
        </button>

        <div className="flex items-center gap-2 pl-3 border-l border-[#E8E8EC]">
          <div className="w-8 h-8 rounded-full bg-primary text-white font-semibold text-[11px] flex items-center justify-center">
            {user?.firstName?.[0]}
            {user?.lastName?.[0]}
          </div>
          <div className="hidden md:block text-left">
            <div className="text-[13px] font-medium text-[#0A0A0A] leading-tight">
              {user?.firstName} {user?.lastName}
            </div>
            <div className="text-[11px] text-[#9C9C9C] leading-tight font-mono">
              {user?.email}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
