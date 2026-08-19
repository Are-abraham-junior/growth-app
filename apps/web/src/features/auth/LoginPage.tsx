import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '../../components/ui/Button.js';
import { Input } from '../../components/ui/Input.js';
import { Card } from '../../components/ui/Card.js';
import { apiClient } from '../../lib/api-client.js';
import { useAuthStore } from '../../stores/auth.store.js';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const setSession = useAuthStore((state) => state.setSession);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // If already logged in, redirect to admin
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin');
    }
  }, [isAuthenticated, navigate]);

  // Check if platform needs initial setup
  useEffect(() => {
    const checkSetup = async () => {
      try {
        const response = await apiClient.get('/auth/setup-status');
        if (!response.data.data.isSetupComplete) {
          navigate('/setup');
        }
      } catch (err) {
        console.warn('Erreur de vérification du statut setup');
      }
    };
    checkSetup();
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await apiClient.post('/auth/login', {
        email,
        password,
      });

      setSession(response.data.data);
      navigate('/admin');
    } catch (err: any) {
      setError(
        err.response?.data?.error?.message ||
          'Identifiants incorrects ou service indisponible.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full bg-secondary/10 blur-3xl pointer-events-none" />

      {/* Brand Header */}
      <div className="text-center mb-8 relative z-10">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary-container text-white text-2xl font-black shadow-glow-terracotta mb-4">
          Y
        </div>
        <h1 className="text-3xl font-extrabold text-on-surface tracking-tight">
          YADEC Growth OS™
        </h1>
        <p className="text-sm text-on-surface-variant mt-1 font-medium">
          Revenue Marketing Intelligence & Growth Operating System
        </p>
      </div>

      {/* Login Card */}
      <Card variant="glass" padding="xl" className="w-full max-w-md relative z-10 shadow-2xl">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-on-surface">Connexion Sécurisée</h2>
          <p className="text-xs text-on-surface-variant mt-0.5">
            Accédez à votre espace de pilotage de la croissance
          </p>
        </div>

        {error && (
          <div className="mb-5 p-3.5 rounded-xl bg-semantic-error-container text-semantic-on-error-container text-xs font-medium border border-semantic-error/20">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Adresse Email"
            type="email"
            placeholder="nom@entreprise.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            leftIcon={<Mail className="w-4 h-4" />}
          />

          <Input
            label="Mot de passe"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            leftIcon={<Lock className="w-4 h-4" />}
          />

          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              className="w-full"
              isLoading={isLoading}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Se connecter
            </Button>
          </div>
        </form>

        <div className="mt-6 pt-5 border-t border-surface-container-highest/80 flex items-center justify-between text-xs text-on-surface-variant">
          <div className="flex items-center gap-1.5 font-medium">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span>Sécurisé TLS / RBAC</span>
          </div>
          <Link to="/setup" className="text-primary hover:underline font-semibold">
            Assistant Setup
          </Link>
        </div>
      </Card>

      <div className="mt-8 text-xs text-on-surface-variant font-mono">
        Architecte de Croissance™ • YADEC Consulting
      </div>
    </div>
  );
};
