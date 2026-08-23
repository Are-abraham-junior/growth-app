import React, { useState } from 'react';
import { Sparkles, AlertTriangle, ArrowRight, CheckCircle2, ChevronRight, X } from 'lucide-react';
import { CampaignAlertDTO } from '../types/campaign.types.js';

interface CampaignAlertsBannerProps {
  alerts: CampaignAlertDTO[];
  onApplyAction: (alert: CampaignAlertDTO) => void;
}

export const CampaignAlertsBanner: React.FC<CampaignAlertsBannerProps> = ({
  alerts,
  onApplyAction,
}) => {
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);
  const visibleAlerts = alerts.filter((a) => !dismissedIds.includes(a.id));

  if (visibleAlerts.length === 0) return null;

  return (
    <div className="bg-gradient-to-r from-surface-container via-surface-container-high to-surface-container border border-primary/30 rounded-[12px] p-4 shadow-sm relative overflow-hidden">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-[#0A0A0A] uppercase tracking-wider flex items-center gap-2">
              <span>Arbitrage & Alertes IA en Temps Réel</span>
              <span className="text-[10px] bg-primary text-white px-2 py-0.5 rounded-full font-mono font-bold">
                {visibleAlerts.length} suggestions
              </span>
            </h3>
            <p className="text-[11px] text-[#6B6B6B]">
              Recommandations automatiques générées par l’Attribution Engine & le Copilot
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {visibleAlerts.map((alert) => (
          <div
            key={alert.id}
            className="bg-[#F0F0F2]/60 hover:bg-[#F0F0F2] border border-[#E8E8EC]/50 rounded-[8px] p-3.5 flex flex-col justify-between transition-all duration-200 group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded font-mono uppercase tracking-wider ${
                    alert.severity === 'CRITICAL'
                      ? 'bg-semantic-error/20 text-semantic-error border border-semantic-error/30'
                      : alert.severity === 'WARNING'
                      ? 'bg-semantic-warning/20 text-semantic-warning border border-semantic-warning/30'
                      : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  }`}
                >
                  {alert.severity === 'CRITICAL'
                    ? 'Alerte Dérive'
                    : alert.severity === 'WARNING'
                    ? 'Arbitrage Recommandé'
                    : 'Opportunité de Croissance'}
                </span>

                <button
                  onClick={() => setDismissedIds((prev) => [...prev, alert.id])}
                  className="text-[#6B6B6B]/40 hover:text-[#0A0A0A] p-1 rounded transition-colors"
                  title="Ignorer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>

              <h4 className="text-xs font-bold text-[#0A0A0A] mb-1 group-hover:text-primary transition-colors">
                {alert.title}
              </h4>
              <p className="text-[11px] text-[#6B6B6B]/90 mb-2 leading-relaxed">
                {alert.description}
              </p>
            </div>

            <div className="pt-2 border-t border-[#E8E8EC] mt-1 flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold text-emerald-700">
                {alert.impactPotential}
              </span>

              <button
                onClick={() => onApplyAction(alert)}
                className="px-2.5 py-1 bg-primary/20 hover:bg-primary text-primary hover:text-white rounded-lg text-[11px] font-bold transition-all duration-150 active:scale-[0.97] flex items-center gap-1"
              >
                <span>Appliquer</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
