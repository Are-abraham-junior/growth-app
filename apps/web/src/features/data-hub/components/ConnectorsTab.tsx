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
  Settings,
  Link as LinkIcon,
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
import { GoogleAnalyticsModal } from './GoogleAnalyticsModal.js';

const DEFAULT_CONNECTORS = [
  {
    id: 'google_analytics',
    name: 'Google Analytics (GA4)',
    category: 'Trafic Web & Parcours Clients',
    status: 'DISCONNECTED',
    lastSync: 'Jamais',
    recordCount: 'Non connecté',
    description: 'Analyse des points de contact web, attribution multi-touch et suivi des conversions de formulaires via Google Analytics 4.',
    authType: 'OAUTH2',
  },
  {
    id: 'hubspot',
    name: 'HubSpot CRM',
    category: 'CRM & Pipeline Commercial',
    status: 'CONNECTED',
    lastSync: 'Il y a 4 min',
    recordCount: '1 420 contacts & deals',
    description: 'Synchronisation bidirectionnelle des contacts, opportunités et étapes du pipeline commercial.',
    authType: 'API_KEY',
  },
  {
    id: 'meta_ads',
    name: 'Meta Ads API',
    category: 'Régie Publicitaire & Lead Gen',
    status: 'CONNECTED',
    lastSync: 'Il y a 12 min',
    recordCount: '8 540 impressions & leads',
    description: 'Ingestion automatique des dépenses publicitaires, clics, impressions et formulaires Instant Forms.',
    authType: 'OAUTH2',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp Business API',
    category: 'Messagerie & Conversion Instantanée',
    status: 'CONNECTED',
    lastSync: 'Il y a 2 min',
    recordCount: '3 890 messages & sessions',
    description: 'Capture des conversations de qualification, relances de devis et alertes en direct.',
    authType: 'TOKEN',
  },
  {
    id: 'sage_erp',
    name: 'Sage ERP / Facturation',
    category: 'ERP & Comptabilité Entreprise',
    status: 'CONNECTED',
    lastSync: 'Il y a 1 heure',
    recordCount: '618 factures & paiements',
    description: 'Réconciliation des factures émises, chiffre d’affaires réellement encaissé et détection d’impayés.',
    authType: 'DIRECT_DB',
  },
  {
    id: 'brevo',
    name: 'Brevo',
    category: 'Emailing & Marketing Automation',
    status: 'CONNECTED',
    lastSync: 'Il y a 15 min',
    recordCount: '12 450 contacts & ouvertures',
    description: 'Synchronisation des campagnes d’emailing, taux d’ouverture, clics et scores d’engagement des décideurs.',
    authType: 'API_KEY',
  },
];

export const ConnectorsTab: React.FC = () => {
  const [connectors, setConnectors] = useState<any[]>(DEFAULT_CONNECTORS);
  const [isLoading, setIsLoading] = useState(false);
  const [syncingId, setSyncingId] = useState<string | null>(null);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const [isGa4ModalOpen, setIsGa4ModalOpen] = useState(false);

  const fetchConnectors = async () => {
    setIsLoading(true);
    try {
      const response = await apiClient.get('/data-hub/connectors');
      if (response.data && response.data.data && Array.isArray(response.data.data)) {
        setConnectors(response.data.data);
      }
    } catch (err) {
      console.warn('Erreur récupération connecteurs API, utilisation connecteurs locaux :', err);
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

  const handleConnectClick = (connectorId: string) => {
    if (connectorId === 'google_analytics' || connectorId === 'ga4') {
      setIsGa4ModalOpen(true);
    } else {
      handleSync(connectorId);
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
      <div className="p-5 rounded-3xl bg-white border border-[#E8E8EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-bold text-base text-[#0A0A0A]">
            <Database className="w-4 h-4 text-primary" />
            <span>Hub des Connecteurs Natifs & Intégrations API</span>
          </div>
          <p className="text-xs text-[#6B6B6B] mt-1">
            Connexion directe et synchronisation des flux CRM, analytics web, publicitaires et conversations clients.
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
        <div className="p-3.5 rounded-[12px] bg-emerald-50 text-emerald-800 text-xs font-semibold flex items-center gap-2 border border-emerald-200 animate-in fade-in">
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{syncMessage}</span>
        </div>
      )}

      {/* Connectors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {connectors.map((c) => {
          const isConnected = c.status === 'CONNECTED';
          const isGa4 = c.id === 'google_analytics' || c.id === 'ga4';

          return (
            <Card
              key={c.id}
              variant="glass"
              padding="lg"
              className={`space-y-4 transition-all bg-white/95 shadow-sm ${
                isConnected ? 'hover:border-primary/40' : 'border-dashed hover:border-[#6366F1]/50'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-[12px] bg-[#fcfaf7] flex items-center justify-center border border-[#E8E8EC] shadow-sm shrink-0">
                    {renderLogo(c.id)}
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-[#0A0A0A]">{c.name}</h4>
                    <span className="text-[11px] text-[#6B6B6B] font-mono">
                      {c.category}
                    </span>
                  </div>
                </div>

                {isConnected ? (
                  <Badge variant="success" size="sm">
                    Connecté
                  </Badge>
                ) : (
                  <Badge variant="neutral" size="sm">
                    Non connecté
                  </Badge>
                )}
              </div>

              <p className="text-xs text-[#6B6B6B] leading-relaxed">
                {c.description}
              </p>

              <div className="pt-3 border-t border-[#E8E8EC] flex items-center justify-between text-xs">
                <div className="text-[11px] font-mono text-[#6B6B6B]">
                  <span>Dernière synchro : <strong>{c.lastSync}</strong></span>
                  <div className="text-[10px] text-[#9C9C9C] mt-0.5 truncate max-w-[200px]">
                    {c.recordCount}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {isConnected ? (
                    <>
                      {isGa4 && (
                        <button
                          onClick={() => setIsGa4ModalOpen(true)}
                          className="p-2 rounded-[6px] border border-[#E8E8EC] bg-white hover:bg-[#F0F0F2] text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors"
                          title="Paramètres du compte GA4"
                        >
                          <Settings className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <Button
                        variant="secondary"
                        size="sm"
                        isLoading={syncingId === c.id}
                        onClick={() => handleSync(c.id)}
                        leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
                      >
                        Synchroniser
                      </Button>
                    </>
                  ) : (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleConnectClick(c.id)}
                      leftIcon={<LinkIcon className="w-3.5 h-3.5" />}
                    >
                      Connecter
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Google Analytics GA4 OAuth & Management Modal */}
      <GoogleAnalyticsModal
        isOpen={isGa4ModalOpen}
        onClose={() => setIsGa4ModalOpen(false)}
        onSuccess={() => {
          fetchConnectors();
        }}
      />
    </div>
  );
};
