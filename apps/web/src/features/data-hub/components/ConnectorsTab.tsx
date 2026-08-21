import React, { useState, useEffect } from 'react';
import {
  Database,
  RefreshCw,
  CheckCircle,
  ExternalLink,
  Zap,
  Layers,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { Card } from '../../../components/ui/Card.js';
import { Button } from '../../../components/ui/Button.js';
import { Badge } from '../../../components/ui/Badge.js';
import { apiClient } from '../../../lib/api-client.js';
import {
  HubSpotLogo,
  MetaLogo,
  WhatsAppLogo,
  SageLogo,
  BrevoLogo,
  GoogleAnalyticsLogo,
} from '../../../components/icons/BrandLogos.js';

export const ConnectorsTab: React.FC = () => {
  const [connectors, setConnectors] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [syncingId, setSyncingId] = useState<string | null>(null);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);

  const fetchConnectors = async () => {
    setIsLoading(true);
    try {
      const response = await apiClient.get('/data-hub/connectors');
      setConnectors(response.data.data);
    } catch (err) {
      console.error('Erreur connecteurs :', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchConnectors();
  }, []);

  const handleSync = async (connectorId: string) => {
    setSyncingId(connectorId);
    setSyncMessage(null);
    try {
      const response = await apiClient.post(`/data-hub/connectors/${connectorId}/sync`);
      setSyncMessage(response.data.data.message);
      await fetchConnectors();
    } catch (err) {
      console.error('Erreur synchronisation :', err);
    } finally {
      setSyncingId(null);
    }
  };

  const renderLogo = (id: string) => {
    switch (id) {
      case 'hubspot':
        return <HubSpotLogo size={28} />;
      case 'meta_ads':
        return <MetaLogo size={28} />;
      case 'whatsapp':
        return <WhatsAppLogo size={28} />;
      case 'sage_erp':
        return <SageLogo size={28} />;
      case 'brevo':
        return <BrevoLogo size={28} />;
      case 'google_analytics':
        return <GoogleAnalyticsLogo size={28} />;
      default:
        return <Database className="w-7 h-7 text-primary" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Overview Banner */}
      <div className="p-5 rounded-3xl bg-surface-container border border-outline-variant/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-bold text-base text-on-surface">
            <Database className="w-4 h-4 text-primary" />
            <span>Hub des Connecteurs Natifs & Intégrations API</span>
          </div>
          <p className="text-xs text-on-surface-variant mt-1">
            Synchronisation continue des flux CRM, publicitaires, comptables et conversations clients.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
            onClick={() => fetchConnectors()}
            isLoading={isLoading}
          >
            Actualiser les flux
          </Button>
        </div>
      </div>

      {syncMessage && (
        <div className="p-3.5 rounded-2xl bg-secondary-container text-secondary-on-container text-xs font-semibold flex items-center gap-2 border border-secondary/30 animate-in fade-in">
          <CheckCircle className="w-4 h-4" />
          <span>{syncMessage}</span>
        </div>
      )}

      {/* Connectors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {connectors.map((c) => (
          <Card
            key={c.id}
            variant="glass"
            padding="lg"
            className="space-y-4 hover:border-primary/40 transition-all bg-white/95 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-surface-container-high/80 flex items-center justify-center border border-outline-variant/60 shadow-sm shrink-0">
                  {renderLogo(c.id)}
                </div>
                <div>
                  <h4 className="font-bold text-base text-on-surface">{c.name}</h4>
                  <span className="text-[11px] text-on-surface-variant font-mono">
                    {c.category}
                  </span>
                </div>
              </div>

              <Badge variant="success" size="sm">
                Connecté
              </Badge>
            </div>

            <p className="text-xs text-on-surface-variant leading-relaxed">
              {c.description}
            </p>

            <div className="pt-3 border-t border-surface-container-highest/60 flex items-center justify-between text-xs">
              <div className="text-[11px] font-mono text-on-surface-variant">
                <span>Dernière synchro : <strong>{c.lastSync}</strong></span>
                <div className="text-[10px] text-on-surface-variant/80 mt-0.5">
                  {c.recordCount}
                </div>
              </div>

              <Button
                variant="secondary"
                size="sm"
                isLoading={syncingId === c.id}
                onClick={() => handleSync(c.id)}
                leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
              >
                Synchroniser
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
