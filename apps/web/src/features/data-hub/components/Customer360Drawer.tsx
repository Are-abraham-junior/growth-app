import React from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Building,
  Mail,
  Phone,
  Globe,
  Sparkles,
  AlertTriangle,
  ArrowUpRight,
  TrendingUp,
  Clock,
  MessageSquare,
  FileText,
  DollarSign,
  Layers,
  ChevronRight,
  CheckCircle,
} from 'lucide-react';
import { Button } from '../../../components/ui/Button.js';
import { Badge } from '../../../components/ui/Badge.js';

interface Customer360DrawerProps {
  account: any | null;
  onClose: () => void;
}

export const Customer360Drawer: React.FC<Customer360DrawerProps> = ({
  account,
  onClose,
}) => {
  if (!account) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-inverse-surface/30 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Sliding Drawer Container */}
      <div className="relative z-10 w-full max-w-xl bg-surface-bright h-full shadow-2xl border-l border-outline-variant flex flex-col overflow-y-auto animate-in slide-in-from-right duration-300">
        {/* Drawer Header */}
        <div className="p-6 bg-surface-container border-b border-surface-container-highest flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-primary-container text-white font-extrabold flex items-center justify-center text-lg shadow-sm">
              {account.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-on-surface">{account.name}</h2>
                <Badge variant="terracotta" size="sm">
                  {account.segment || 'GRANDS COMPTES'}
                </Badge>
              </div>
              <p className="text-xs text-on-surface-variant font-medium mt-0.5">
                {account.sector} • {account.country}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-container-highest text-on-surface-variant transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 flex-1">
          {/* Predictive Scores Summary Banner */}
          <div className="grid grid-cols-3 gap-3">
            {/* Revenue Potential */}
            <div className="p-3.5 rounded-2xl bg-surface-lowest border border-outline-variant/60 shadow-sm text-center">
              <div className="text-[10px] font-bold font-mono uppercase text-on-surface-variant">
                Potentiel Revenu
              </div>
              <div className="text-xl font-black text-primary font-mono mt-1">
                {account.revenuePotentialScore}/100
              </div>
              <span className="text-[10px] text-secondary font-bold font-mono">
                Très Fort
              </span>
            </div>

            {/* Churn Risk */}
            <div className="p-3.5 rounded-2xl bg-surface-lowest border border-outline-variant/60 shadow-sm text-center">
              <div className="text-[10px] font-bold font-mono uppercase text-on-surface-variant">
                Risque Churn
              </div>
              <div className="text-xl font-black font-mono mt-1 text-secondary">
                {account.churnRisk === 'LOW' ? 'FAIBLE' : account.churnRisk === 'MEDIUM' ? 'MOYEN' : 'ÉLEVÉ'}
              </div>
              <span className="text-[10px] text-on-surface-variant font-mono">
                IA Monitor
              </span>
            </div>

            {/* Engagement */}
            <div className="p-3.5 rounded-2xl bg-surface-lowest border border-outline-variant/60 shadow-sm text-center">
              <div className="text-[10px] font-bold font-mono uppercase text-on-surface-variant">
                Score Engagement
              </div>
              <div className="text-xl font-black text-tertiary font-mono mt-1">
                {account.engagementScore}%
              </div>
              <span className="text-[10px] text-on-surface-variant font-mono">
                Omnicanal
              </span>
            </div>
          </div>

          {/* Next Best Action Card */}
          <div className="p-4 rounded-2xl bg-secondary-container/40 border border-secondary/30 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-secondary font-mono uppercase">
              <Sparkles className="w-4 h-4 text-secondary" />
              <span>Next Best Action (Recommandation IA)</span>
            </div>
            <p className="text-xs text-on-surface font-semibold leading-relaxed">
              {account.nextBestAction}
            </p>
          </div>

          {/* Contact Principal & Coordonnées */}
          <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/60 space-y-3">
            <div className="text-xs font-bold text-on-surface font-mono uppercase tracking-wider">
              Contact Décisionnaire Principal
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center text-sm">
                {account.primaryContact?.name?.charAt(0) || 'C'}
              </div>
              <div>
                <div className="text-sm font-bold text-on-surface">
                  {account.primaryContact?.name}
                </div>
                <div className="text-xs text-on-surface-variant font-medium">
                  {account.primaryContact?.role}
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-surface-container-highest/60 space-y-2 text-xs font-mono">
              <div className="flex items-center gap-2 text-on-surface">
                <Mail className="w-3.5 h-3.5 text-on-surface-variant" />
                <span>{account.primaryContact?.email}</span>
              </div>
              <div className="flex items-center gap-2 text-on-surface">
                <Phone className="w-3.5 h-3.5 text-on-surface-variant" />
                <span>{account.primaryContact?.phone}</span>
              </div>
            </div>
          </div>

          {/* Financial summary metrics */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-surface-lowest border border-outline-variant/40">
              <div className="text-[10px] text-on-surface-variant font-mono">Chiffre d'Affaires Encaissé (LTV)</div>
              <div className="text-base font-extrabold text-on-surface font-mono mt-1">
                {(account.ltvAmount / 1000000).toFixed(1)} M FCFA
              </div>
            </div>
            <div className="p-3 rounded-xl bg-surface-lowest border border-outline-variant/40">
              <div className="text-[10px] text-on-surface-variant font-mono">Pipeline Actif Commercial</div>
              <div className="text-base font-extrabold text-secondary font-mono mt-1">
                {(account.activePipeline / 1000000).toFixed(1)} M FCFA
              </div>
            </div>
          </div>

          {/* Mini Activity & Sources */}
          <div className="p-3 rounded-xl bg-surface-container text-xs flex items-center justify-between text-on-surface-variant">
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-primary" />
              <span>Dernière activité : {account.lastInteraction}</span>
            </div>
            <span className="font-mono font-bold text-[10px] bg-surface-lowest px-2 py-0.5 rounded border border-outline-variant/40">
              {account.dataSource}
            </span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-surface-container border-t border-surface-container-highest flex items-center justify-between gap-3">
          <Button variant="ghost" size="sm" onClick={onClose}>
            Fermer l'aperçu
          </Button>

          <Link to={`/data-hub/customers/${account.id}`}>
            <Button
              variant="primary"
              size="sm"
              rightIcon={<ArrowUpRight className="w-4 h-4" />}
            >
              Fiche 360° Complète & Timeline
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
