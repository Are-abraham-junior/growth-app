import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { apiClient } from '../../lib/api-client.js';

export const GoogleAnalyticsCallbackPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<'LOADING' | 'SUCCESS' | 'ERROR'>('LOADING');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const code = searchParams.get('code');
    const state = searchParams.get('state');
    const error = searchParams.get('error');

    if (error) {
      setStatus('ERROR');
      setErrorMessage(error);
      if (window.opener) {
        window.opener.postMessage({ type: 'GA4_OAUTH_ERROR', error }, window.location.origin);
        setTimeout(() => window.close(), 2000);
      }
      return;
    }

    if (!code) {
      setStatus('ERROR');
      setErrorMessage('Code d’autorisation manquant');
      return;
    }

    // 1. Si ouvert dans une popup, envoie le code à la fenêtre principale
    if (window.opener) {
      window.opener.postMessage(
        { type: 'GA4_OAUTH_SUCCESS', code, state },
        window.location.origin
      );
      setStatus('SUCCESS');
      setTimeout(() => {
        window.close();
      }, 1000);
      return;
    }

    // 2. Si redirection complète classique, appelle directement l'API
    const processCallback = async () => {
      try {
        await apiClient.post('/data-hub/connectors/google-analytics/callback', {
          code,
          redirectUri: window.location.origin + '/data-hub/callback/google-analytics',
        });
        setStatus('SUCCESS');
        setTimeout(() => {
          navigate('/data-hub');
        }, 1500);
      } catch (err: any) {
        setStatus('ERROR');
        setErrorMessage(err?.response?.data?.message || 'Erreur lors de la finalisation');
      }
    };

    processCallback();
  }, [searchParams, navigate]);

  return (
    <div className="min-h-screen bg-[#fcfaf7] flex items-center justify-center p-6">
      <div className="bg-white border border-[#E8E8EC] rounded-[12px] p-8 max-w-md w-full text-center shadow-lg space-y-4">
        {status === 'LOADING' && (
          <>
            <Loader2 className="w-10 h-10 text-primary animate-spin mx-auto" />
            <h2 className="text-base font-bold text-[#0A0A0A]">
              Connexion à Google Analytics en cours...
            </h2>
            <p className="text-xs text-[#6B6B6B]">
              Échange sécurisé des jetons d'autorisation. Veuillez patienter...
            </p>
          </>
        )}

        {status === 'SUCCESS' && (
          <>
            <CheckCircle className="w-10 h-10 text-[#10B981] mx-auto animate-bounce" />
            <h2 className="text-base font-bold text-[#0A0A0A]">
              Google Analytics connecté avec succès !
            </h2>
            <p className="text-xs text-[#6B6B6B]">
              Cette fenêtre va se fermer automatiquement...
            </p>
          </>
        )}

        {status === 'ERROR' && (
          <>
            <AlertCircle className="w-10 h-10 text-[#EF4444] mx-auto" />
            <h2 className="text-base font-bold text-[#0A0A0A]">
              Erreur d'authentification
            </h2>
            <p className="text-xs text-[#EF4444] font-mono">
              {errorMessage}
            </p>
            <button
              onClick={() => window.close()}
              className="mt-4 px-4 py-2 bg-primary text-white rounded-[6px] text-xs font-semibold"
            >
              Fermer la fenêtre
            </button>
          </>
        )}
      </div>
    </div>
  );
};
