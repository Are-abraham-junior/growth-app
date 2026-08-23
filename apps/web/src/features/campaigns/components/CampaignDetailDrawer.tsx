import React from 'react';
import {
  X,
  TrendingUp,
  Target,
  DollarSign,
  Users,
  Layers,
  Sparkles,
  Calendar,
  Building2,
  ExternalLink,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import { CampaignDetailDTO, CampaignStatus, ChannelType } from '../types/campaign.types.js';
import { Link } from 'react-router-dom';

interface CampaignDetailDrawerProps {
  campaign: CampaignDetailDTO | null;
  isOpen: boolean;
  onClose: () => void;
  onToggleStatus: (campaign: CampaignDetailDTO) => void;
}

export const CampaignDetailDrawer: React.FC<CampaignDetailDrawerProps> = ({
  campaign,
  isOpen,
  onClose,
  onToggleStatus,
}) => {
  if (!isOpen || !campaign) return null;

  const formatFCFA = (val: number) => {
    if (val >= 1000000) {
      return `${(val / 1000000).toFixed(1).replace('.', ',')} M FCFA`;
    }
    return `${val.toLocaleString('fr-FR')} FCFA`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-2xl bg-white border-l border-[#E8E8EC] shadow-2xl flex flex-col h-full z-10 animate-in slide-in-from-right duration-300">
        {/* Drawer Header */}
        <div className="p-5 border-b border-[#E8E8EC] flex items-start justify-between bg-white-high/50">
          <div className="min-w-0 pr-4">
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded bg-primary/20 text-primary border border-primary/30 uppercase">
                {campaign.channels[0]?.name || campaign.type}
              </span>
              <button
                onClick={() => onToggleStatus(campaign)}
                className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold flex items-center gap-1 transition-all active:scale-[0.95] ${
                  campaign.status === CampaignStatus.ACTIVE
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    campaign.status === CampaignStatus.ACTIVE ? 'bg-emerald-600' : 'bg-amber-400'
                  }`}
                />
                <span>{campaign.status}</span>
              </button>
              <span className="text-[10px] text-tertiary font-mono font-bold bg-tertiary/10 px-2 py-0.5 rounded border border-tertiary/20">
                Objectif : {campaign.objective}
              </span>
            </div>

            <h2 className="text-base font-bold text-[#0A0A0A] leading-snug">
              {campaign.name}
            </h2>

            <div className="flex items-center gap-3 mt-2 text-xs text-[#6B6B6B] font-mono">
              <span>Responsable : <strong className="text-[#0A0A0A]">{campaign.owner}</strong></span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3 text-primary" />
                {new Date(campaign.startDate || '').toLocaleDateString('fr-FR')} →{' '}
                {campaign.endDate ? new Date(campaign.endDate).toLocaleDateString('fr-FR') : 'En cours'}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 hover:bg-[#F0F0F2] rounded-[8px] text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors active:scale-[0.95]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Top Metric Strip */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white border border-[#E8E8EC] rounded-[8px] p-3 text-center">
              <div className="text-[10px] font-mono text-[#6B6B6B] uppercase">Dépenses Réelles</div>
              <div className="text-sm font-bold text-[#0A0A0A] font-mono mt-0.5">
                {formatFCFA(campaign.budgetSpent)}
              </div>
              <div className="text-[9px] text-[#6B6B6B] font-mono mt-0.5">
                sur {formatFCFA(campaign.budget)} ({campaign.pacingPercentage}%)
              </div>
            </div>

            <div className="bg-white border border-[#E8E8EC] rounded-[8px] p-3 text-center">
              <div className="text-[10px] font-mono text-[#6B6B6B] uppercase">Revenu Attribué</div>
              <div className="text-sm font-bold text-emerald-700 font-mono mt-0.5">
                {formatFCFA(campaign.metrics.attributedRevenue)}
              </div>
              <div className="text-[9px] text-emerald-700/80 font-mono mt-0.5">
                {campaign.metrics.revenueAttainment}% de la cible
              </div>
            </div>

            <div className="bg-white border border-[#E8E8EC] rounded-[8px] p-3 text-center">
              <div className="text-[10px] font-mono text-[#6B6B6B] uppercase">ROAS Multi-Touch</div>
              <div className="text-lg font-black text-emerald-700 font-mono">
                {campaign.metrics.roas}x
              </div>
              <div className="text-[9px] text-[#6B6B6B] font-mono">
                CAC: {formatFCFA(campaign.metrics.cac)}
              </div>
            </div>
          </div>

          {/* AI Recommendation Box */}
          {campaign.recommendation && (
            <div className="bg-primary/10 border border-primary/30 rounded-[8px] p-3.5 flex items-start gap-3">
              <div className="w-7 h-7 rounded-lg bg-primary/20 text-primary flex items-center justify-center shrink-0 mt-0.5">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-primary font-mono uppercase tracking-wider mb-0.5">
                  Prescription Optimisation IA
                </div>
                <div className="text-xs text-[#0A0A0A] leading-relaxed">
                  {campaign.recommendation}
                </div>
              </div>
            </div>
          )}

          {/* Conversion Funnel Breakdown */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B6B6B] font-mono flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-primary" />
                Tunnel de Conversion Complet
              </h3>
              <span className="text-[10px] text-[#6B6B6B] font-mono">
                Taux de conversion d’étape en étape
              </span>
            </div>

            <div className="space-y-2">
              {campaign.funnel.map((step, idx) => (
                <div
                  key={step.stage}
                  className="bg-white-high/40 border border-[#E8E8EC] rounded-[8px] p-3 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-lg bg-[#F0F0F2] text-primary font-mono font-bold text-xs flex items-center justify-center">
                      {idx + 1}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#0A0A0A]">{step.stage}</div>
                      {step.costPerUnit !== undefined && (
                        <div className="text-[10px] text-[#6B6B6B] font-mono">
                          Coût unitaire : {formatFCFA(step.costPerUnit)}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="text-right font-mono">
                    <div className="text-xs font-bold text-[#0A0A0A]">
                      {step.count.toLocaleString('fr-FR')}
                    </div>
                    <div className="text-[10px] font-semibold text-emerald-700">
                      {step.conversionRate}% conv.
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Timeline Graph */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B6B6B] font-mono flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-700" />
                Évolution Dépenses vs Revenu Attribué
              </h3>
              <span className="text-[10px] text-[#6B6B6B] font-mono">Hebdomadaire</span>
            </div>

            <div className="bg-white border border-[#E8E8EC] rounded-[8px] p-3 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={campaign.trend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#059669" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E8E8EC" />
                  <XAxis dataKey="date" stroke="#888" fontSize={10} />
                  <YAxis stroke="#888" fontSize={10} tickFormatter={(v) => `${v / 1000000}M`} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#ffffff', borderColor: '#E8E8EC', borderRadius: '8px', fontSize: '11px', color: '#0A0A0A' }}
                    formatter={(val: any, name: any) => [
                      formatFCFA(Number(val)),
                      name === 'revenue' ? 'Revenu' : 'Dépense',
                    ]}
                  />
                  <Area type="monotone" dataKey="spend" stroke="#ef4444" fillOpacity={1} fill="url(#colorSpend)" name="Dépenses" />
                  <Area type="monotone" dataKey="revenue" stroke="#059669" fillOpacity={1} fill="url(#colorRev)" name="Revenu" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Associated Accounts & Deals (Data Hub Integration) */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B6B6B] font-mono flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-blue-400" />
                Comptes CRM & Contrats Gagnés Associés ({campaign.associatedAccounts.length})
              </h3>
              <Link
                to="/data-hub"
                className="text-[10px] text-primary hover:underline font-mono flex items-center gap-1"
              >
                <span>Ouvrir Customer 360</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>

            <div className="space-y-2">
              {campaign.associatedAccounts.map((acc) => (
                <div
                  key={acc.id}
                  className="bg-white border border-[#E8E8EC] rounded-[8px] p-3 flex items-center justify-between hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-xs border border-emerald-200">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#0A0A0A]">{acc.name}</div>
                      <div className="text-[10px] text-[#6B6B6B] font-mono">
                        Signé le {new Date(acc.closedAt).toLocaleDateString('fr-FR')} • Étape : {acc.stage}
                      </div>
                    </div>
                  </div>

                  <div className="text-right font-mono">
                    <div className="text-xs font-bold text-emerald-700">
                      {formatFCFA(acc.dealAmount)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
