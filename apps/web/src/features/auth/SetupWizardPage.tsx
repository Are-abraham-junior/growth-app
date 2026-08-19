import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Building2, User, Lock, Mail, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { Button } from '../../components/ui/Button.js';
import { Input } from '../../components/ui/Input.js';
import { Card } from '../../components/ui/Card.js';
import { apiClient } from '../../lib/api-client.js';
import { useAuthStore } from '../../stores/auth.store.js';

export const SetupWizardPage: React.FC = () => {
  const navigate = useNavigate();
  const setSession = useAuthStore((state) => state.setSession);

  const [step, setStep] = useState<1 | 2>(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    organizationName: '',
    currency: 'XOF',
    timezone: 'Africa/Abidjan',
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.organizationName.trim()) {
      setError("Le nom de l'organisation est obligatoire");
      return;
    }
    setError(null);
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (formData.password !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }

    if (formData.password.length < 8) {
      setError('Le mot de passe doit comporter au moins 8 caractères');
      return;
    }

    setIsLoading(true);

    try {
      const response = await apiClient.post('/auth/setup-superadmin', {
        organizationName: formData.organizationName,
        currency: formData.currency,
        timezone: formData.timezone,
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
      });

      setSession(response.data.data);
      navigate('/admin');
    } catch (err: any) {
      setError(
        err.response?.data?.error?.message ||
          'Une erreur est survenue lors de la configuration initiale.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decorative Ambient Blobs */}
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-secondary/10 blur-3xl pointer-events-none" />

      {/* Brand Header */}
      <div className="text-center mb-8 relative z-10">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary-container text-white text-2xl font-black shadow-glow-terracotta mb-4">
          Y
        </div>
        <h1 className="text-3xl font-extrabold text-on-surface tracking-tight">
          YADEC Growth OS™
        </h1>
        <p className="text-sm text-on-surface-variant mt-1 font-medium">
          Assistant de configuration initiale — Création du Super Administrateur
        </p>
      </div>

      {/* Main Wizard Card */}
      <Card variant="glass" padding="xl" className="w-full max-w-xl relative z-10 shadow-2xl">
        {/* Step Indicator */}
        <div className="flex items-center justify-between mb-8 pb-6 border-b border-surface-container-highest">
          <div className="flex items-center gap-3">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                step === 1 ? 'bg-primary text-white' : 'bg-secondary text-white'
              }`}
            >
              {step === 2 ? <CheckCircle2 className="w-4 h-4" /> : '1'}
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-on-surface">
              Organisation & Devise
            </span>
          </div>

          <div className="w-12 h-0.5 bg-outline-variant/50" />

          <div className="flex items-center gap-3">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                step === 2
                  ? 'bg-primary text-white shadow-glow-terracotta'
                  : 'bg-surface-container-highest text-on-surface-variant'
              }`}
            >
              2
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-on-surface">
              Super Administrateur
            </span>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-semantic-error-container text-semantic-on-error-container text-xs font-medium border border-semantic-error/20 flex items-center gap-2">
            <span className="font-bold">Erreur :</span> {error}
          </div>
        )}

        {/* STEP 1: Organisation & Devise */}
        {step === 1 && (
          <form onSubmit={handleNextStep} className="space-y-5">
            <div className="flex items-center gap-2 text-xs font-bold text-primary font-mono uppercase tracking-wider mb-1">
              <Building2 className="w-4 h-4" />
              Étape 1 : Votre Organisation
            </div>

            <Input
              label="Nom de l'organisation / Entreprise"
              name="organizationName"
              placeholder="ex: YADEC Consulting"
              value={formData.organizationName}
              onChange={handleChange}
              required
              leftIcon={<Building2 className="w-4 h-4" />}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5 font-sans">
                  Devise Principale
                </label>
                <select
                  name="currency"
                  value={formData.currency}
                  onChange={handleChange}
                  className="w-full bg-surface-lowest/90 border border-outline-variant/80 text-on-surface text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                >
                  <option value="XOF">FCFA (XOF - Afrique de l'Ouest)</option>
                  <option value="XAF">FCFA (XAF - Afrique Centrale)</option>
                  <option value="EUR">Euro (€)</option>
                  <option value="USD">Dollar ($)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5 font-sans">
                  Fuseau Horaire
                </label>
                <select
                  name="timezone"
                  value={formData.timezone}
                  onChange={handleChange}
                  className="w-full bg-surface-lowest/90 border border-outline-variant/80 text-on-surface text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                >
                  <option value="Africa/Abidjan">Afrique / Abidjan (GMT+0)</option>
                  <option value="Africa/Douala">Afrique / Douala (GMT+1)</option>
                  <option value="Africa/Dakar">Afrique / Dakar (GMT+0)</option>
                  <option value="Africa/Lagos">Afrique / Lagos (GMT+1)</option>
                  <option value="Europe/Paris">Europe / Paris (GMT+1/2)</option>
                </select>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <Button type="submit" variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Continuer vers le compte Super Admin
              </Button>
            </div>
          </form>
        )}

        {/* STEP 2: Super Admin Account */}
        {step === 2 && (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex items-center gap-2 text-xs font-bold text-primary font-mono uppercase tracking-wider mb-1">
              <ShieldCheck className="w-4 h-4" />
              Étape 2 : Identifiants du Super Administrateur
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Prénom"
                name="firstName"
                placeholder="Jean"
                value={formData.firstName}
                onChange={handleChange}
                required
                leftIcon={<User className="w-4 h-4" />}
              />
              <Input
                label="Nom"
                name="lastName"
                placeholder="Kouassi"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>

            <Input
              label="Adresse Email Professionnelle"
              name="email"
              type="email"
              placeholder="admin@yadec.com"
              value={formData.email}
              onChange={handleChange}
              required
              leftIcon={<Mail className="w-4 h-4" />}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Mot de passe (8+ car.)"
                name="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                required
                leftIcon={<Lock className="w-4 h-4" />}
              />
              <Input
                label="Confirmer le mot de passe"
                name="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                leftIcon={<Lock className="w-4 h-4" />}
              />
            </div>

            <div className="pt-4 flex items-center justify-between">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setStep(1)}
                disabled={isLoading}
              >
                ← Retour
              </Button>
              <Button
                type="submit"
                variant="primary"
                isLoading={isLoading}
                rightIcon={<Sparkles className="w-4 h-4" />}
              >
                Initialiser et lancer la plateforme
              </Button>
            </div>
          </form>
        )}
      </Card>

      <div className="mt-8 text-xs text-on-surface-variant font-mono">
        YADEC Consulting • Architecte de Croissance™ • Version 1.0
      </div>
    </div>
  );
};
