import React, { useState, useRef } from 'react';
import Papa from 'papaparse';
import {
  UploadCloud,
  FileSpreadsheet,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Sparkles,
  FileCheck,
  RefreshCw,
  Download,
  Trash2,
} from 'lucide-react';
import { Modal } from '../../../components/ui/Modal.js';
import { Button } from '../../../components/ui/Button.js';
import { apiClient } from '../../../lib/api-client.js';

interface CsvImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const CsvImportModal: React.FC<CsvImportModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isLoading, setIsLoading] = useState(false);
  const [fileName, setFileName] = useState<string>('');
  const [parsedRows, setParsedRows] = useState<any[]>([]);
  const [parseError, setParseError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);

  // Sample data for quick test
  const sampleData = [
    {
      companyName: 'Société Générale Côte d’Ivoire (SGCI)',
      contactName: 'Alain Kouamé',
      email: 'alain.kouame@sgci.ci',
      phone: '+225 07 10 20 30 40',
      sector: 'Banque & Finance',
      country: 'Côte d’Ivoire',
      annualRevenue: 35000000,
    },
    {
      companyName: 'TotalEnergies Marketing Sénégal',
      contactName: 'Mariama Ba',
      email: 'mariama.ba@totalenergies.sn',
      phone: '+221 77 450 11 22',
      sector: 'Énergie & Hydrocarbures',
      country: 'Sénégal',
      annualRevenue: 52000000,
    },
    {
      companyName: 'Brasseries du Cameroun (SABC)',
      contactName: 'Michel Tanko',
      email: 'm.tanko@sabc.cm',
      phone: '+237 677 88 99 00',
      sector: 'Boissons & Agro-industrie',
      country: 'Cameroun',
      annualRevenue: 28000000,
    },
    {
      companyName: 'Sanlam Assurance Abidjan',
      contactName: 'Clémentine Yao',
      email: 'c.yao@sanlam.ci',
      phone: '+225 05 12 34 56 78',
      sector: 'Assurances',
      country: 'Côte d’Ivoire',
      annualRevenue: 19500000,
    },
  ];

  // Process and map raw CSV objects to normalized schema
  const normalizeRecords = (rawData: any[]): any[] => {
    return rawData
      .map((row: any) => {
        // Look for company name across common header variations
        const companyName =
          row['companyName'] ||
          row['company_name'] ||
          row['Entreprise'] ||
          row['entreprise'] ||
          row['Societe'] ||
          row['société'] ||
          row['Company'] ||
          row['Nom Entreprise'] ||
          row['Nom'] ||
          '';

        // Contact name
        const contactName =
          row['contactName'] ||
          row['contact_name'] ||
          row['Contact'] ||
          row['Nom Contact'] ||
          row['Prenom'] ||
          row['Nom'] ||
          '';

        // Email
        const email =
          row['email'] ||
          row['Email'] ||
          row['E-mail'] ||
          row['Courriel'] ||
          row['Mail'] ||
          '';

        // Phone
        const phone =
          row['phone'] ||
          row['Phone'] ||
          row['Telephone'] ||
          row['Téléphone'] ||
          row['Tel'] ||
          row['Mobile'] ||
          '';

        // Sector
        const sector =
          row['sector'] ||
          row['Secteur'] ||
          row['Industrie'] ||
          row['Industry'] ||
          row['Domaine'] ||
          'Général';

        // Country
        const country =
          row['country'] ||
          row['Pays'] ||
          row['Country'] ||
          row['Region'] ||
          row['Région'] ||
          'Côte d’Ivoire';

        // Revenue
        const rawRev =
          row['annualRevenue'] ||
          row['annual_revenue'] ||
          row['CA'] ||
          row['Revenue'] ||
          row['Montant'] ||
          25000000;

        const annualRevenue = Number(String(rawRev).replace(/[^0-9]/g, '')) || 25000000;

        return {
          companyName: String(companyName).trim(),
          contactName: String(contactName).trim(),
          email: String(email).trim(),
          phone: String(phone).trim(),
          sector: String(sector).trim(),
          country: String(country).trim(),
          annualRevenue,
        };
      })
      .filter((r) => r.companyName.length > 0);
  };

  // Handle Real File Upload via PapaParse
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setParseError(null);
    setFileName(file.name);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors.length > 0 && results.data.length === 0) {
          setParseError(`Erreur d'analyse CSV : ${results.errors[0]?.message || 'Fichier invalide'}`);
          return;
        }

        const normalized = normalizeRecords(results.data);
        if (normalized.length === 0) {
          setParseError('Aucune ligne valide trouvée. Vérifiez que votre CSV contient au moins une colonne Nom/Entreprise.');
          return;
        }

        setParsedRows(normalized);
        setStep(2);
      },
      error: (err) => {
        setParseError(`Impossible de lire le fichier : ${err.message}`);
      },
    });
  };

  // Load sample data
  const handleLoadSample = () => {
    setFileName('exemple_entreprises_uemoa.csv');
    setParsedRows(sampleData);
    setParseError(null);
    setStep(2);
  };

  // Ingest to API
  const handleLaunchImport = async () => {
    setIsLoading(true);
    setParseError(null);
    try {
      const response = await apiClient.post('/data-hub/import-csv', {
        records: parsedRows,
      });
      setResult(response.data.data);
      setStep(3);
    } catch (err: any) {
      console.error('Erreur import CSV :', err);
      setParseError(err.response?.data?.message || "Erreur lors de l'enregistrement des données.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleFinish = () => {
    setStep(1);
    setResult(null);
    setParsedRows([]);
    setFileName('');
    onSuccess();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Assistant d'Ingestion & Import CSV"
      description="Intégrez vos fichiers de comptes, prospects ou transactions avec déduplication instantanée"
      maxWidth="lg"
    >
      <div className="space-y-6">
        {/* Hidden native file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv,text/csv,application/vnd.ms-excel"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Step Indicator */}
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2">
            <span
              className={`w-7 h-7 rounded-full text-xs font-bold font-mono flex items-center justify-center ${
                step >= 1 ? 'bg-primary text-white' : 'bg-surface-container text-on-surface-variant'
              }`}
            >
              1
            </span>
            <span className="text-xs font-bold text-on-surface">Sélection Fichier</span>
          </div>

          <div className="w-8 h-0.5 bg-outline-variant" />

          <div className="flex items-center gap-2">
            <span
              className={`w-7 h-7 rounded-full text-xs font-bold font-mono flex items-center justify-center ${
                step >= 2 ? 'bg-primary text-white' : 'bg-surface-container text-on-surface-variant'
              }`}
            >
              2
            </span>
            <span className="text-xs font-bold text-on-surface">Mapping & Déduplication</span>
          </div>

          <div className="w-8 h-0.5 bg-outline-variant" />

          <div className="flex items-center gap-2">
            <span
              className={`w-7 h-7 rounded-full text-xs font-bold font-mono flex items-center justify-center ${
                step === 3 ? 'bg-secondary text-white' : 'bg-surface-container text-on-surface-variant'
              }`}
            >
              3
            </span>
            <span className="text-xs font-bold text-on-surface">Validation</span>
          </div>
        </div>

        {parseError && (
          <div className="p-3.5 rounded-2xl bg-semantic-error-container text-semantic-on-error-container text-xs font-semibold flex items-center gap-2 border border-semantic-error/30 animate-in fade-in">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{parseError}</span>
          </div>
        )}

        {/* STEP 1: Upload / Dropzone */}
        {step === 1 && (
          <div className="space-y-4">
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-outline-variant hover:border-primary/80 rounded-3xl p-8 text-center bg-surface-lowest hover:bg-primary-fixed/10 transition-all cursor-pointer space-y-3 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary-fixed text-primary flex items-center justify-center mx-auto group-hover:scale-105 transition-transform">
                <UploadCloud className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-on-surface">
                  Cliquez pour parcourir ou glissez votre fichier CSV ici
                </h4>
                <p className="text-xs text-on-surface-variant mt-1">
                  Format accepté : <strong>.CSV</strong> (séparateur virgule ou point-virgule)
                </p>
              </div>
              <div className="inline-block px-3 py-1 bg-surface-container rounded-full text-[11px] font-mono text-on-surface-variant">
                Colonnes reconnues : Entreprise, Contact, Email, Téléphone, Secteur, CA
              </div>
            </div>

            {/* Quick Demo Sample Button */}
            <div className="p-4 rounded-2xl bg-surface-container border border-outline-variant/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <FileSpreadsheet className="w-5 h-5 text-secondary shrink-0" />
                <div>
                  <div className="text-xs font-bold text-on-surface">Vous n'avez pas de fichier sous la main ?</div>
                  <div className="text-[11px] text-on-surface-variant font-mono">
                    Chargez un jeu de 4 entreprises de test pré-formaté
                  </div>
                </div>
              </div>
              <Button variant="secondary" size="sm" onClick={handleLoadSample}>
                Charger l'exemple
              </Button>
            </div>
          </div>
        )}

        {/* STEP 2: Mapping & Preview */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="p-3 rounded-xl bg-secondary-container/40 border border-secondary/30 text-xs text-secondary-on-container font-semibold flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-secondary shrink-0" />
                <span>{parsedRows.length} lignes valides détectées depuis « {fileName} ».</span>
              </div>

              <button
                onClick={() => {
                  setStep(1);
                  setParsedRows([]);
                }}
                className="text-xs text-on-surface-variant hover:text-semantic-error flex items-center gap-1 font-mono"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Changer
              </button>
            </div>

            <div className="border border-outline-variant/60 rounded-2xl overflow-hidden bg-surface-lowest text-xs">
              <div className="bg-surface-container px-4 py-2.5 font-mono font-bold text-on-surface-variant border-b border-outline-variant/60 grid grid-cols-3">
                <span>Entreprise</span>
                <span>Contact & Email</span>
                <span>Pays & Secteur</span>
              </div>
              <div className="divide-y divide-surface-container-highest max-h-56 overflow-y-auto">
                {parsedRows.map((row, i) => (
                  <div key={i} className="px-4 py-3 grid grid-cols-3 items-center">
                    <span className="font-bold text-on-surface">{row.companyName}</span>
                    <div>
                      <div className="text-on-surface">{row.contactName || 'Contact Principal'}</div>
                      <div className="text-[11px] text-on-surface-variant font-mono">{row.email || 'Email auto-généré'}</div>
                    </div>
                    <span className="text-on-surface-variant font-mono text-[11px]">
                      {row.country} • {row.sector}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-on-surface-variant font-mono">
              <span className="flex items-center gap-1 text-secondary font-bold">
                <CheckCircle className="w-3.5 h-3.5" /> Déduplication automatique activée
              </span>
              <span>Enregistrement dans PostgreSQL Render</span>
            </div>
          </div>
        )}

        {/* STEP 3: Ingestion Finished */}
        {step === 3 && result && (
          <div className="text-center py-6 space-y-4">
            <div className="w-14 h-14 rounded-full bg-secondary-container text-secondary flex items-center justify-center mx-auto shadow-glow-olive">
              <CheckCircle className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-lg font-extrabold text-on-surface">
                Ingestion Réussie dans le Data Hub !
              </h3>
              <p className="text-xs text-on-surface-variant mt-1 max-w-sm mx-auto">
                {result.message}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto text-xs font-mono">
              <div className="p-3 rounded-xl bg-surface-lowest border border-outline-variant/60">
                <div className="text-[10px] text-on-surface-variant">Profils Ingestés</div>
                <div className="text-base font-bold text-secondary mt-0.5">
                  +{result.importedCount}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-surface-lowest border border-outline-variant/60">
                <div className="text-[10px] text-on-surface-variant">Doublons Nettoyés</div>
                <div className="text-base font-bold text-on-surface mt-0.5">
                  {result.duplicatesCount}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-surface-container-highest">
          {step !== 3 ? (
            <>
              <Button variant="ghost" onClick={onClose} disabled={isLoading}>
                Annuler
              </Button>
              {step === 2 && (
                <Button
                  variant="primary"
                  onClick={handleLaunchImport}
                  isLoading={isLoading}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Confirmer et Ingestionner ({parsedRows.length} comptes)
                </Button>
              )}
            </>
          ) : (
            <Button variant="primary" onClick={handleFinish}>
              Consulter les profils dans le Data Hub
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
};
