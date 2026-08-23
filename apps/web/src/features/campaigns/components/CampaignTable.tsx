import React from 'react';
import {
  Layers,
  Play,
  Pause,
  ArrowUpRight,
  TrendingUp,
  MoreVertical,
  SlidersHorizontal,
  ChevronRight,
  Eye,
  Edit2,
  Trash2,
  Share2,
  Sparkles,
} from 'lucide-react';
import {
  CampaignDTO,
  CampaignStatus,
  ChannelType,
} from '../types/campaign.types.js';

interface CampaignTableProps {
  campaigns: CampaignDTO[];
  onSelectCampaign: (campaign: CampaignDTO) => void;
  onToggleStatus: (campaign: CampaignDTO) => void;
  onEditCampaign: (campaign: CampaignDTO) => void;
  onDeleteCampaign: (id: string) => void;
}

export const CampaignTable: React.FC<CampaignTableProps> = ({
  campaigns,
  onSelectCampaign,
  onToggleStatus,
  onEditCampaign,
  onDeleteCampaign,
}) => {
  const formatFCFA = (val: number) => {
    if (val >= 1000000) {
      return `${(val / 1000000).toFixed(1).replace('.', ',')} M`;
    }
    return val.toLocaleString('fr-FR');
  };

  const getChannelBadge = (type: ChannelType) => {
    switch (type) {
      case ChannelType.META_ADS:
        return { label: 'Meta Ads', bg: 'bg-blue-600/20 text-blue-400 border-blue-500/30' };
      case ChannelType.GOOGLE_ADS:
        return { label: 'Google Ads', bg: 'bg-amber-600/20 text-amber-400 border-amber-500/30' };
      case ChannelType.LINKEDIN_ADS:
        return { label: 'LinkedIn', bg: 'bg-sky-600/20 text-sky-400 border-sky-500/30' };
      case ChannelType.WHATSAPP:
        return { label: 'WhatsApp', bg: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
      case ChannelType.EMAIL:
        return { label: 'Brevo Email', bg: 'bg-indigo-600/20 text-indigo-400 border-indigo-500/30' };
      case ChannelType.EVENTS:
        return { label: 'Événement', bg: 'bg-purple-600/20 text-purple-400 border-purple-500/30' };
      default:
        return { label: type, bg: 'bg-primary/20 text-primary border-primary/30' };
    }
  };

  if (campaigns.length === 0) {
    return (
      <div className="bg-white border border-[#E8E8EC] rounded-[12px] p-12 text-center">
        <div className="w-12 h-12 rounded-[12px] bg-[#F0F0F2] flex items-center justify-center text-[#6B6B6B] mx-auto mb-3">
          <Layers className="w-6 h-6" />
        </div>
        <h3 className="text-sm font-bold text-[#0A0A0A] mb-1">Aucune campagne trouvée</h3>
        <p className="text-xs text-[#6B6B6B] max-w-md mx-auto">
          Aucune campagne ne correspond aux critères de recherche et filtres actuels. Modifiez vos filtres ou créez une nouvelle campagne.
        </p>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-[12px] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-[#E8E8EC] bg-[#F0F0F2]/30 text-[11px] font-bold uppercase tracking-wider text-[#6B6B6B] font-mono">
              <th className="py-3.5 px-4">Campagne & Canaux</th>
              <th className="py-3.5 px-3">Statut</th>
              <th className="py-3.5 px-3">Budget & Dépenses (FCFA)</th>
              <th className="py-3.5 px-3 text-right">MQL / SQL</th>
              <th className="py-3.5 px-3 text-right">CAC Client</th>
              <th className="py-3.5 px-3 text-right">Revenu Attribué</th>
              <th className="py-3.5 px-3 text-center">ROAS Réel</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E8EC]">
            {campaigns.map((c) => {
              const channelBadge = getChannelBadge(c.channels[0]?.type || ChannelType.DIRECT);
              const isOverPacing = c.pacingPercentage > 85;

              return (
                <tr
                  key={c.id}
                  onClick={() => onSelectCampaign(c)}
                  className="hover:bg-[#fcfaf7] cursor-pointer transition-colors duration-150 group"
                >
                  {/* Campagne & Canaux */}
                  <td className="py-3.5 px-4 max-w-xs">
                    <div className="flex items-start gap-2.5">
                      <div className="mt-0.5">
                        <span
                          className={`text-[9px] font-bold font-mono px-2 py-0.5 rounded border uppercase tracking-wider ${channelBadge.bg}`}
                        >
                          {channelBadge.label}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-[#0A0A0A] text-xs group-hover:text-primary transition-colors truncate">
                          {c.name}
                        </div>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className="text-[10px] text-[#6B6B6B] font-medium">
                            {c.owner}
                          </span>
                          <span className="text-[9px] text-[#6B6B6B]/40">•</span>
                          <span className="text-[10px] text-tertiary font-mono font-semibold">
                            Objectif : {c.objective}
                          </span>
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Statut & Toggle */}
                  <td className="py-3.5 px-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleStatus(c);
                      }}
                      title={c.status === CampaignStatus.ACTIVE ? 'Mettre en pause' : 'Activer'}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold transition-all active:scale-[0.95] ${
                        c.status === CampaignStatus.ACTIVE
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                          : 'bg-amber-500/15 text-amber-600 border border-amber-500/30 hover:bg-amber-500/25'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          c.status === CampaignStatus.ACTIVE ? 'bg-emerald-600' : 'bg-amber-500'
                        }`}
                      />
                      <span>{c.status}</span>
                    </button>
                  </td>

                  {/* Budget & Pacing bar */}
                  <td className="py-3.5 px-3 min-w-[160px]">
                    <div className="flex items-baseline justify-between font-mono text-[11px] mb-1">
                      <span className="font-bold text-[#0A0A0A]">
                        {formatFCFA(c.budgetSpent)} FCFA
                      </span>
                      <span className="text-[#6B6B6B]/70 text-[10px]">
                        / {formatFCFA(c.budget)}
                      </span>
                    </div>

                    <div className="w-full bg-[#F0F0F2] rounded-full h-1.5 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isOverPacing
                            ? 'bg-semantic-warning'
                            : 'bg-gradient-to-r from-primary to-emerald-600'
                        }`}
                        style={{ width: `${Math.min(100, c.pacingPercentage)}%` }}
                      />
                    </div>
                    <div className="text-[9px] text-[#6B6B6B] font-mono mt-0.5 text-right">
                      {c.pacingPercentage}% budget consommé
                    </div>
                  </td>

                  {/* Leads MQL / SQL */}
                  <td className="py-3.5 px-3 text-right font-mono">
                    <div className="font-bold text-[#0A0A0A] text-xs">
                      {c.metrics.leadsMql}{' '}
                      <span className="text-[10px] text-[#6B6B6B] font-normal">MQL</span>
                    </div>
                    <div className="text-[10px] text-blue-500 font-semibold">
                      {c.metrics.leadsSql} SQL ({c.metrics.dealsWon} gagnés)
                    </div>
                  </td>

                  {/* CAC Client */}
                  <td className="py-3.5 px-3 text-right font-mono">
                    <div className="font-bold text-[#0A0A0A] text-xs">
                      {formatFCFA(c.metrics.cac)} FCFA
                    </div>
                    <div className="text-[10px] text-[#6B6B6B]">
                      CPL: {formatFCFA(c.metrics.costPerMql)}
                    </div>
                  </td>

                  {/* Revenu Attribué */}
                  <td className="py-3.5 px-3 text-right font-mono">
                    <div className="font-bold text-emerald-700 text-xs">
                      {formatFCFA(c.metrics.attributedRevenue)} FCFA
                    </div>
                    <div className="text-[10px] text-[#6B6B6B]">
                      Cible: {formatFCFA(c.metrics.targetRevenue)}
                    </div>
                  </td>

                  {/* ROAS Réel */}
                  <td className="py-3.5 px-3 text-center">
                    <span
                      className={`inline-flex items-center gap-0.5 px-2.5 py-1 rounded-lg text-xs font-mono font-black border ${
                        c.metrics.roas >= 10
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200 shadow-sm'
                          : c.metrics.roas >= 5
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}
                    >
                      {c.metrics.roas}x
                    </span>
                  </td>

                  {/* Actions Rapides */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectCampaign(c);
                        }}
                        title="Voir le détail et le tunnel"
                        className="p-1.5 hover:bg-[#F0F0F2] rounded-lg text-[#6B6B6B] hover:text-[#0A0A0A] transition-all active:scale-[0.95]"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onEditCampaign(c);
                        }}
                        title="Modifier la campagne"
                        className="p-1.5 hover:bg-[#F0F0F2] rounded-lg text-[#6B6B6B] hover:text-[#0A0A0A] transition-all active:scale-[0.95]"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm(`Supprimer la campagne « ${c.name} » ?`)) {
                            onDeleteCampaign(c.id);
                          }
                        }}
                        title="Supprimer"
                        className="p-1.5 hover:bg-[#EF4444]/10/30 rounded-lg text-[#6B6B6B] hover:text-semantic-error transition-all active:scale-[0.95]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
