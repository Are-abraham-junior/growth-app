import React from 'react';
import {
  DollarSign,
  TrendingUp,
  Target,
  Users,
  Activity,
  Layers,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';
import { CampaignKpisDTO } from '../types/campaign.types.js';

interface CampaignKpiCardsProps {
  kpis: CampaignKpisDTO;
  selectedChannel: string;
  onSelectChannel: (channel: string) => void;
}

export const CampaignKpiCards: React.FC<CampaignKpiCardsProps> = ({
  kpis,
  selectedChannel,
  onSelectChannel,
}) => {
  const formatFCFA = (val: number) => {
    if (val >= 1000000) {
      return `${(val / 1000000).toFixed(1).replace('.', ',')} M FCFA`;
    }
    return `${val.toLocaleString('fr-FR')} FCFA`;
  };

  return (
    <div className="space-y-4">
      {/* 4 Executive KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Card 1: Budget Total & Dépensé */}
        <div className="glass-card rounded-[12px] p-6 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:shadow-glow-primary/10 hover:-translate-y-1 relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-[#6B6B6B] flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-primary" />
              Budget Alloué vs Dépensé
            </span>
            <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
              {kpis.overallPacingPercentage}% consommé
            </span>
          </div>

          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-2xl font-bold text-[#0A0A0A] tracking-tight font-mono">
              {formatFCFA(kpis.totalSpent)}
            </span>
            <span className="text-xs text-[#9C9C9C] font-mono">
              / {formatFCFA(kpis.totalBudget)}
            </span>
          </div>

          {/* Micro Pacing Bar */}
          <div className="w-full bg-[#F0F0F2] rounded-full h-2 mt-3 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ease-out ${
                kpis.overallPacingPercentage > 90
                  ? 'bg-semantic-warning'
                  : 'bg-gradient-to-r from-primary to-emerald-600'
              }`}
              style={{ width: `${Math.min(100, kpis.overallPacingPercentage)}%` }}
            />
          </div>

          <div className="flex items-center justify-between mt-2 text-[11px] text-[#6B6B6B]">
            <span>Pacing Budgétaire Global</span>
            <span className="font-semibold text-emerald-700 flex items-center gap-0.5">
              <ShieldCheck className="w-3 h-3 text-emerald-700" /> Rythme Optimal
            </span>
          </div>
        </div>

        {/* Card 2: ROAS Global */}
        <div className="glass-card rounded-[12px] p-6 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:shadow-glow-primary/10 hover:-translate-y-1 relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-[#6B6B6B] flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-700" />
              ROAS Global Réel (Multi-Touch)
            </span>
            <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-0.5">
              <ArrowUpRight className="w-2.5 h-2.5" /> +1.4x vs cible
            </span>
          </div>

          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-3xl font-black text-emerald-700 tracking-tight font-mono">
              {kpis.overallRoas}x
            </span>
            <span className="text-xs text-[#6B6B6B]">
              (1 FCFA investi = {kpis.overallRoas} FCFA)
            </span>
          </div>

          <div className="mt-3 pt-2.5 border-t border-[#E8E8EC] flex items-center justify-between text-[11px] text-[#6B6B6B]">
            <span>Revenu brut / dépense</span>
            <span className="font-mono font-bold text-[#0A0A0A]">Cible CODIR : 5.0x</span>
          </div>
        </div>

        {/* Card 3: Revenu Attribué */}
        <div className="glass-card rounded-[12px] p-6 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:shadow-glow-primary/10 hover:-translate-y-1 relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-[#6B6B6B] flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-tertiary" />
              Chiffre d’Affaires Attribué
            </span>
            <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-tertiary/10 text-tertiary border border-tertiary/20">
              {kpis.activeCampaignsCount} actives
            </span>
          </div>

          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-2xl font-bold text-[#0A0A0A] tracking-tight font-mono text-tertiary">
              {formatFCFA(kpis.totalAttributedRevenue)}
            </span>
          </div>

          <div className="mt-3 pt-2.5 border-t border-[#E8E8EC] flex items-center justify-between text-[11px] text-[#6B6B6B]">
            <span>Contribution Marketing</span>
            <span className="font-mono font-semibold text-emerald-700">82.4% du Pipeline Gagné</span>
          </div>
        </div>

        {/* Card 4: CAC & Volume de Leads */}
        <div className="glass-card rounded-[12px] p-6 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:shadow-glow-primary/10 hover:-translate-y-1 relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-[#6B6B6B] flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-blue-400" />
              CAC Moyen & Volume de Leads
            </span>
            <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
              {kpis.totalMql} MQLs
            </span>
          </div>

          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-2xl font-bold text-[#0A0A0A] tracking-tight font-mono">
              {formatFCFA(kpis.averageCac)}
            </span>
            <span className="text-xs text-[#6B6B6B]">/ client acquis</span>
          </div>

          <div className="mt-3 pt-2.5 border-t border-[#E8E8EC] flex items-center justify-between text-[11px] text-[#6B6B6B]">
            <span>Pipeline qualifié</span>
            <span className="font-mono font-semibold text-[#0A0A0A]">
              {kpis.totalSql} SQLs • 79 Contrats signés
            </span>
          </div>
        </div>
      </div>

      {/* Channel Quick Filter Pills — Sleek Horizontal Genesis Ribbon */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar scroll-smooth">
        <button
          onClick={() => onSelectChannel('ALL')}
          className={`px-3 py-1.5 rounded-[6px] text-xs font-medium whitespace-nowrap shrink-0 flex items-center gap-1.5 border transition-all duration-150 active:scale-[0.98] ${
            selectedChannel === 'ALL'
              ? 'bg-primary border-primary text-white font-semibold shadow-sm'
              : 'bg-white border-[#E8E8EC] text-[#6B6B6B] hover:bg-[#F0F0F2] hover:text-[#0A0A0A]'
          }`}
        >
          <Layers className="w-3.5 h-3.5 shrink-0" />
          <span>Tous les Canaux</span>
          <span
            className={`text-[10px] px-1.5 py-0.5 rounded-[4px] font-mono font-semibold ${
              selectedChannel === 'ALL'
                ? 'bg-white/20 text-white'
                : 'bg-[#F0F0F2] text-[#6B6B6B]'
            }`}
          >
            {kpis.channelBreakdown.reduce((acc, c) => acc + c.campaignsCount, 0)}
          </span>
        </button>

        {kpis.channelBreakdown.map((ch) => {
          const isSelected = selectedChannel.toLowerCase() === ch.channelType.toLowerCase();
          return (
            <button
              key={ch.channelType}
              onClick={() => onSelectChannel(isSelected ? 'ALL' : ch.channelType)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] text-xs font-medium whitespace-nowrap shrink-0 border transition-all duration-150 active:scale-[0.98] cursor-pointer ${
                isSelected
                  ? 'bg-primary border-primary text-white font-semibold shadow-sm'
                  : 'bg-white border-[#E8E8EC] text-[#6B6B6B] hover:bg-[#F0F0F2] hover:text-[#0A0A0A]'
              }`}
            >
              <span>{ch.channelName}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-[4px] font-mono font-semibold ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-[#F0F0F2] text-[#0A0A0A]'
                }`}
              >
                {ch.roas}x ROAS
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
