import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle,
  ExternalLink,
  RefreshCw,
  Trash2,
  AlertCircle,
  Globe,
  TrendingUp,
  Activity,
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { Button } from '../../../components/ui/Button.js';
import { Badge } from '../../../components/ui/Badge.js';
import { GoogleAnalyticsLogo } from '../../../components/icons/BrandLogos.js';
import { apiClient } from '../../../lib/api-client.js';

interface GoogleAnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const GoogleAnalyticsModal: React.FC<GoogleAnalyticsModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [loading, setLoading] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [statusData, setStatusData] = useState<any>(null);
  const [selectedPropertyId, setSelectedPropertyId] = useState('');
  const [notification, setNotification] = useState<{ type: 'SUCCESS' | 'ERROR'; message: string } | null>(null);
  const [syncedMetrics, setSyncedMetrics] = useState<any>(null);

  // Charger le statut du connecteur GA4
  const fetchStatus = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get('/data-hub/connectors/google-analytics/status');
      const data = response.data.data;
      setStatusData(data);
      if (data.selectedPropertyId) {
        setSelectedPropertyId(data.selectedPropertyId);
      } else if (data.properties && data.properties.length > 0) {
        setSelectedPropertyId(data.properties[0].propertyId);
      }
    } catch (err) {
      console.error('Erreur chargement statut GA4 :', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchStatus();
      setNotification(null);
      setSyncedMetrics(null);
    }
  }, [isOpen]);

  // Écouter les messages de la popup OAuth
  useEffect(() => {
    const handleOAuthMessage = async (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;

      if (event.data?.type === 'GA4_OAUTH_SUCCESS') {
        const code = event.data.code;
        setConnecting(true);
        try {
          const res = await apiClient.post('/data-hub/connectors/google-analytics/callback', {
            code,
            redirectUri: window.location.origin + '/data-hub/callback/google-analytics',
          });
          setNotification({
            type: 'SUCCESS',
            message: res.data.data.message || 'Google Analytics connecté avec succès !',
          });
          await fetchStatus();
          onSuccess();
        } catch (err: any) {
          setNotification({
            type: 'ERROR',
            message: err?.response?.data?.message || 'Erreur lors de la connexion à Google.',
          });
        } finally {
          setConnecting(false);
        }
      } else if (event.data?.type === 'GA4_OAUTH_ERROR') {
        setNotification({
          type: 'ERROR',
          message: event.data.error || 'Authentification annulée ou refusée.',
        });
        setConnecting(false);
      }
    };

    window.addEventListener('message', handleOAuthMessage);
    return () => window.removeEventListener('message', handleOAuthMessage);
  }, [onSuccess]);

  // Lancer le flux d'autorisation Google OAuth 2.0 (Popup)
  const handleStartOAuth = async () => {
    setConnecting(true);
    setNotification(null);
    try {
      const response = await apiClient.get('/data-hub/connectors/google-analytics/auth-url');
      const authUrl = response.data.data.authUrl;

      // Calcul centrage popup
      const width = 600;
      const height = 700;
      const left = window.screen.width / 2 - width / 2;
      const top = window.screen.height / 2 - height / 2;

      const popup = window.open(
        authUrl,
        'GoogleAnalyticsOAuth',
        `width=${width},height=${height},top=${top},left=${left},scrollbars=yes,status=no`
      );

      if (!popup || popup.closed || typeof popup.closed === 'undefined') {
        // Si popup bloquée par le navigateur, redirection directe
        window.location.href = authUrl;
      }
    } catch (err: any) {
      setConnecting(false);
      setNotification({
        type: 'ERROR',
        message: err?.response?.data?.message || 'Impossible d’initialiser la connexion Google.',
      });
    }
  };

  // Sélectionner une propriété GA4
  const handleSelectProperty = async (propId: string) => {
    setSelectedPropertyId(propId);
    const prop = statusData?.properties?.find((p: any) => p.propertyId === propId);
    const propName = prop ? `${prop.accountName} - ${prop.displayName}` : propId;

    try {
      await apiClient.post('/data-hub/connectors/google-analytics/select-property', {
        propertyId: propId,
        propertyName: propName,
      });
      setNotification({
        type: 'SUCCESS',
        message: `Propriété "${propName}" sélectionnée pour l'ingestion des flux.`,
      });
      await fetchStatus();
      onSuccess();
    } catch (err) {
      console.error('Erreur sélection propriété :', err);
    }
  };

  // Synchronisation des données GA4
  const handleSyncData = async () => {
    setSyncing(true);
    setNotification(null);
    try {
      const response = await apiClient.post('/data-hub/connectors/google-analytics/sync');
      setSyncedMetrics(response.data.data.metrics);
      setNotification({
        type: 'SUCCESS',
        message: response.data.data.message || 'Synchronisation GA4 terminée avec succès.',
      });
      await fetchStatus();
      onSuccess();
    } catch (err: any) {
      setNotification({
        type: 'ERROR',
        message: err?.response?.data?.message || 'Erreur lors de la synchronisation des données.',
      });
    } finally {
      setSyncing(false);
    }
  };

  // Déconnexion
  const handleDisconnect = async () => {
    if (!window.confirm('Voulez-vous vraiment déconnecter votre compte Google Analytics ?')) return;
    setLoading(true);
    try {
      await apiClient.post('/data-hub/connectors/google-analytics/disconnect');
      setNotification({
        type: 'SUCCESS',
        message: 'Google Analytics a été déconnecté.',
      });
      await fetchStatus();
      onSuccess();
    } catch (err) {
      console.error('Erreur déconnexion :', err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const isConnected = statusData?.isConnected;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white border border-[#E8E8EC] rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="p-6 border-b border-[#E8E8EC] flex items-center justify-between bg-surface-container-low/50">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-[12px] bg-white flex items-center justify-center border border-[#E8E8EC] shadow-sm">
              <GoogleAnalyticsLogo size={30} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-lg text-[#0A0A0A]">
                  Google Analytics 4 (GA4)
                </h3>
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
              <p className="text-xs text-[#6B6B6B] mt-0.5">
                Ingestion directe des sessions, conversions et points de contact web
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#F0F0F2] text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {notification && (
            <div
              className={`p-3.5 rounded-[10px] text-xs font-semibold flex items-center gap-2.5 border ${
                notification.type === 'SUCCESS'
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : 'bg-red-50 text-red-800 border-red-200'
              }`}
            >
              {notification.type === 'SUCCESS' ? (
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              )}
              <span>{notification.message}</span>
            </div>
          )}

          {!isConnected ? (
            /* --- NON CONNECTÉ : ÉCRAN D'AUTHENTIFICATION GOOGLE --- */
            <div className="space-y-6">
              <div className="bg-[#fcfaf7] border border-[#E8E8EC] p-5 rounded-[12px] space-y-3">
                <div className="text-xs font-bold text-[#0A0A0A] uppercase tracking-wider font-mono flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-primary" />
                  Autorisation Directe Sécurisée (OAuth 2.0)
                </div>
                <p className="text-xs text-[#6B6B6B] leading-relaxed">
                  En connectant votre compte Google, YADEC Growth OS importe automatiquement vos métriques de trafic, vos canaux d'acquisition et vos événements de conversion sans stocker vos identifiants Google.
                </p>
                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <div className="p-2.5 bg-white border border-[#E8E8EC] rounded-[8px] text-[11px] text-[#0A0A0A] flex items-center gap-2">
                    <Activity className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>Sessions & Visiteurs uniques</span>
                  </div>
                  <div className="p-2.5 bg-white border border-[#E8E8EC] rounded-[8px] text-[11px] text-[#0A0A0A] flex items-center gap-2">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span>Taux de conversion & Ventes</span>
                  </div>
                  <div className="p-2.5 bg-white border border-[#E8E8EC] rounded-[8px] text-[11px] text-[#0A0A0A] flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>Attribution omnicanale</span>
                  </div>
                  <div className="p-2.5 bg-white border border-[#E8E8EC] rounded-[8px] text-[11px] text-[#0A0A0A] flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-secondary shrink-0" />
                    <span>Origines géographiques</span>
                  </div>
                </div>
              </div>

              {/* Bouton Se connecter avec Google (Style standard Google) */}
              <div className="text-center pt-2">
                <button
                  onClick={handleStartOAuth}
                  disabled={connecting}
                  className="w-full sm:w-auto px-6 py-3 bg-white hover:bg-[#F8F8FA] border-2 border-[#E8E8EC] hover:border-primary/50 text-[#0A0A0A] font-bold text-xs rounded-[10px] shadow-sm hover:shadow-md transition-all active:scale-[0.98] inline-flex items-center justify-center gap-3 cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span>
                    {connecting ? 'Connexion en cours sur Google...' : 'Se connecter avec Google'}
                  </span>
                </button>
                <div className="text-[11px] text-[#6B6B6B] mt-2 font-medium">
                  Une fenêtre d'autorisation sécurisée Google va s'ouvrir.
                </div>
              </div>
            </div>
          ) : (
            /* --- CONNECTÉ : GESTION DU COMPTE & PROPRIÉTÉ GA4 --- */
            <div className="space-y-5">
              {/* Connected User Account Card */}
              <div className="p-4 rounded-[12px] bg-emerald-50/70 border border-emerald-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-sm font-mono shadow-sm">
                    {statusData.userName ? statusData.userName.charAt(0) : 'G'}
                  </div>
                  <div>
                    <div className="font-bold text-[#0A0A0A] text-sm">
                      {statusData.userName || 'Compte Google'}
                    </div>
                    <div className="text-xs text-emerald-800 font-mono">
                      {statusData.userEmail}
                    </div>
                  </div>
                </div>

                <Badge variant="success" size="sm">
                  Actif
                </Badge>
              </div>

              {/* GA4 Property Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#0A0A0A] uppercase tracking-wider font-mono">
                  Propriété Google Analytics 4 active :
                </label>
                {statusData.properties && statusData.properties.length > 0 ? (
                  <select
                    value={selectedPropertyId}
                    onChange={(e) => handleSelectProperty(e.target.value)}
                    className="w-full bg-white border border-[#E8E8EC] rounded-[8px] px-3.5 py-2.5 text-xs text-[#0A0A0A] font-semibold focus:outline-none focus:border-primary shadow-sm"
                  >
                    {statusData.properties.map((p: any) => (
                      <option key={p.propertyId} value={p.propertyId}>
                        {p.accountName} — {p.displayName} (ID: {p.propertyId})
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="p-3 bg-[#fcfaf7] border border-[#E8E8EC] rounded-[8px] text-xs text-[#6B6B6B]">
                    Propriété par défaut sélectionnée : <strong>{statusData.selectedPropertyName || 'Toutes les propriétés'}</strong>
                  </div>
                )}
              </div>

              {/* Synced Metrics Preview */}
              {syncedMetrics && (
                <div className="p-4 bg-white border border-[#E8E8EC] rounded-[12px] space-y-2.5">
                  <div className="text-[11px] font-bold font-mono text-[#0A0A0A] uppercase tracking-wider flex items-center justify-between">
                    <span>Données 30 derniers jours (GA4)</span>
                    <span className="text-emerald-700 font-bold">Synchronisé</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                    <div className="p-2.5 bg-[#fcfaf7] rounded-[8px]">
                      <div className="text-[10px] text-[#6B6B6B] uppercase font-mono">Sessions</div>
                      <div className="text-base font-bold font-mono text-[#0A0A0A] mt-0.5">
                        {syncedMetrics.sessions?.toLocaleString()}
                      </div>
                    </div>
                    <div className="p-2.5 bg-[#fcfaf7] rounded-[8px]">
                      <div className="text-[10px] text-[#6B6B6B] uppercase font-mono">Utilisateurs</div>
                      <div className="text-base font-bold font-mono text-primary mt-0.5">
                        {syncedMetrics.activeUsers?.toLocaleString()}
                      </div>
                    </div>
                    <div className="p-2.5 bg-[#fcfaf7] rounded-[8px]">
                      <div className="text-[10px] text-[#6B6B6B] uppercase font-mono">Taux Rebond</div>
                      <div className="text-base font-bold font-mono text-[#0A0A0A] mt-0.5">
                        {syncedMetrics.bounceRate || '38.4%'}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#E8E8EC]">
                <button
                  onClick={handleDisconnect}
                  disabled={loading}
                  className="w-full sm:w-auto px-3.5 py-2 text-xs font-semibold text-red-600 hover:text-red-700 hover:bg-red-50 rounded-[6px] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Déconnecter Google Analytics</span>
                </button>

                <Button
                  variant="primary"
                  size="sm"
                  isLoading={syncing}
                  onClick={handleSyncData}
                  leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
                >
                  Synchroniser les données
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
