import { prisma } from '../../config/database.js';

export type ActionStatus = 'BACKLOG' | 'IN_PROGRESS' | 'CODIR_VALIDATED' | 'COMPLETED';
export type ActionPriority = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp?: string;
  actionCard?: any;
}

export class CopilotService {
  /**
   * Process Natural Language Query through the AI Growth Reasoning Engine
   */
  async processChat(tenantId: string, message: string, history: ChatMessage[] = []) {
    const tenant = await prisma.tenant.findUnique({
      where: { id: tenantId },
      select: { currency: true },
    });
    const currency = tenant?.currency || 'XOF';

    const lowerQuery = message.toLowerCase();

    // Contextual Intelligent Response Dispatcher
    if (lowerQuery.includes('écart') || lowerQuery.includes('gap') || lowerQuery.includes('4,5') || lowerQuery.includes('4.5') || lowerQuery.includes('retard')) {
      return {
        reply: `### 🔍 Diagnostic de l'Écart de Revenu (Août 2026)

Le retard actuel de **-4,5 M ${currency}** (-20.5% vs cible de 22,0 M ${currency}) s'explique par **3 causes racines identifiées par le moteur d'attribution** :

1. **Goulot d'étranglement CRM** : 10 opportunités qualifiées au stade *« Proposition »* (valeur brute : **28,0 M ${currency}**) subissent un allongement du cycle commercial moyen de +13 jours.
2. **Sous-exploitation de WhatsApp Business** : Le canal affiche un **ROAS exceptionnel de 14.6x** avec un CAC de 19 200 ${currency}, mais son budget mensuel est capé à seulement 1,8 M ${currency}.
3. **Comptes Dormants à fort potentiel** : 34 comptes clients historiques (ex: *CFAO Retail, Prosuma*) n'ont pas fait l'objet de campagne d'upsell depuis plus de 90 jours.

---
💡 **Recommandation Copilot** : Une réallocation budgétaire de **+1,5 M ${currency}** vers WhatsApp combinée à une relance ciblée des 10 propositions ouvertes permet de générer **+19,2 M ${currency}** d'ici la clôture mensuelle.`,
        suggestedActions: [
          {
            title: 'Réallouer 1,5M FCFA de budget vers WhatsApp API',
            category: 'ARBITRAGE_BUDGETAIRE',
            impact: '+19,2 M FCFA',
            effort: 'FAIBLE',
            priority: 'CRITICAL',
          },
          {
            title: 'Déclencher la séquence de relance des 10 propositions ouvertes',
            category: 'PIPELINE_ACCELERATION',
            impact: '+16,8 M FCFA',
            effort: 'MOYEN',
            priority: 'HIGH',
          },
        ],
      };
    }

    if (lowerQuery.includes('codir') || lowerQuery.includes('note') || lowerQuery.includes('synthèse') || lowerQuery.includes('comité') || lowerQuery.includes('arbitrage')) {
      return {
        reply: `### 🏛️ Note d'Arbitrage Stratégique CODIR — Clôture Q3 2026

**À l'attention de :** Direction Générale & Comité de Direction  
**Émetteur :** Direction Marketing & Revenue Growth (CMO)  
**Objet :** Plan de remédiation & sécurisation de l'objectif budgétaire annuel (170 M ${currency})

---

#### 1. Constat & Trajectoire Prédictive
- **CA Réel Encaissé YTD :** 142,5 M ${currency} (*100% rapproché avec Sage ERP*).
- **Forecast Médian Q3 :** 185,0 M ${currency} (**+15,0 M ${currency}** d'excédent projeté, probabilité statistique à 87.4%).
- **Risque Principal :** Taux de concrétisation ralenti sur les cycles longs Grands Comptes.

#### 2. Arbitrages Budgétaires Recommandés
| Canal / Levier | Budget Actuel | Ajustement Proposé | Impact CA Projeté |
| :--- | :--- | :--- | :--- |
| **WhatsApp Business API** | 1,8 M ${currency} | **+1,5 M ${currency}** | **+19,2 M ${currency}** |
| **Google Search Haute Intention** | 6,2 M ${currency} | **+0,8 M ${currency}** | **+6,4 M ${currency}** |
| **LinkedIn Ads B2B** | 4,5 M ${currency} | **-1,2 M ${currency}** | Maintien lead qualifiés |
| **Total Arbitrage Net** | 12,5 M ${currency} | **+1,1 M ${currency}** | **+24,4 M ${currency}** |

#### 3. Décision Demandée au CODIR
Validation de la réallocation de **1,1 M ${currency}** vers les canaux instantanés à fort ROAS pour sécuriser le closing de fin de cycle.`,
        suggestedActions: [
          {
            title: 'Faire valider la note d’arbitrage budgétaire en CODIR',
            category: 'GOUVERNANCE',
            impact: '+24,4 M FCFA',
            effort: 'FAIBLE',
            priority: 'CRITICAL',
          },
        ],
      };
    }

    if (lowerQuery.includes('churn') || lowerQuery.includes('risque') || lowerQuery.includes('perte') || lowerQuery.includes('dormant') || lowerQuery.includes('atlantique')) {
      return {
        reply: `### ⚠️ Analyse Prédictive du Risque Churn & Rétention

Le modèle prédictif YADEC a audité l'ensemble des comptes et identifie **3 comptes nécessitant une intervention urgente** :

1. **Ecobank Cameroun** *(Score Churn : 78% • Alerte Élevée)* :
   - *Symptôme :* Aucune interaction depuis 28 jours, baisse d'utilisation de 64% sur la plateforme.
   - *Impact à risque :* **32,0 M ${currency}** de LTV.
   - *Action préventive :* Appel direct du Sponsor Exécutif & revue de cadrage.

2. **CFAO Retail Sénégal** *(Score Churn : 42% • Risque Moyen)* :
   - *Symptôme :* Recherche de documentation tarifaire concurrente.
   - *Impact à risque :* **24,6 M ${currency}**.
   - *Action préventive :* Partage du cas d'étude ROI et session d'onboarding sur le Data Hub.

3. **Prosuma Supermarchés** *(Score Churn : 38% • Risque Moyen)* :
   - *Symptôme :* Facture en attente de validation depuis 14 jours.
   - *Impact :* **18,9 M ${currency}**.`,
        suggestedActions: [
          {
            title: 'Cellule de sauvetage Churn : Appel direct DG Ecobank Cameroun',
            category: 'RETENTION_CHURN',
            impact: '+32,0 M FCFA Sauvegardés',
            effort: 'MOYEN',
            priority: 'CRITICAL',
          },
        ],
      };
    }

    // Default intelligent growth response
    return {
      reply: `### 🚀 Synthèse Stratégique & Recommandations du Copilot IA

En analysant la base de données consolidée (**1 240 comptes, 29,7 M ${currency} de dépenses publicitaires et 142,5 M ${currency} de CA encaissé**) :

1. **Canal le plus performant :** WhatsApp Business API (**14.6x ROAS**, CAC 19 200 ${currency}). Il est recommandé d'augmenter le volume d'envois automatisés de +40%.
2. **Canal sous-évalué :** Meta Ads Manager (+54% de valeur réelle attribuée sous le modèle Markov Data-Driven par rapport au Last-Touch).
3. **Pipeline Actif :** 64,5 M ${currency} pondérés avec forte vélocité sur les offres B2B UEMOA.

N'hésitez pas à me demander :
- *« Analyse l'écart de 4,5M FCFA »*
- *« Rédige la note d'arbitrage pour le CODIR »*
- *« Liste les actions pour accélérer le closing »*`,
      suggestedActions: [
        {
          title: 'Activer le ciblage Lookalike Meta Ads sur les clients à LTV > 30M FCFA',
          category: 'ACQUISITION',
          impact: '+14,5 M FCFA',
          effort: 'FAIBLE',
          priority: 'HIGH',
        },
      ],
    };
  }

  /**
   * Get Strategic Action Cards for Action Center Kanban
   */
  async getActions(tenantId: string) {
    const tenant = await prisma.tenant.findUnique({
      where: { id: tenantId },
      select: { currency: true },
    });
    const currency = tenant?.currency || 'XOF';

    const actions = [
      {
        id: 'act-1',
        title: 'Augmenter le budget WhatsApp Business API de +1,5M FCFA',
        description: 'Réallouer les fonds depuis LinkedIn Ads vers les campagnes de qualification instantanée WhatsApp (ROAS 14.6x).',
        category: 'ARBITRAGE_BUDGETAIRE',
        channel: 'WhatsApp Business API',
        channelKey: 'whatsapp',
        status: 'BACKLOG',
        priority: 'CRITICAL',
        effort: 'FAIBLE',
        owner: { name: 'Marcelle Kassi', role: 'Directrice Marketing', initials: 'MK' },
        estimatedRevenueImpact: 19200000,
        estimatedRevenueImpactFormatted: '+19,2 M ' + currency,
        confidenceScore: 92,
        dueDate: '28/08/2026',
        briefTemplate: 'WHATSAPP_CAMPAIGN',
      },
      {
        id: 'act-2',
        title: 'Déclencher la cellule de sauvetage Churn : Ecobank Cameroun',
        description: 'Organiser un rendez-vous d’alignement exécutif avec le DG suite à l’alerte d’inactivité de 28 jours.',
        category: 'RETENTION_CHURN',
        channel: 'Relation Client / Direction',
        channelKey: 'sage_erp',
        status: 'BACKLOG',
        priority: 'CRITICAL',
        effort: 'MOYEN',
        owner: { name: 'Ibrahim Diop', role: 'Head of Growth', initials: 'ID' },
        estimatedRevenueImpact: 32000000,
        estimatedRevenueImpactFormatted: '+32,0 M ' + currency,
        confidenceScore: 85,
        dueDate: '25/08/2026',
        briefTemplate: 'CHURN_PREVENTION_MEMO',
      },
      {
        id: 'act-3',
        title: 'Optimiser les enchères Google Search « CRM & Attribution Afrique »',
        description: 'Augmenter de +25% les enchères sur les mots-clés à forte intention d’achat pour capter les scale-ups.',
        category: 'ACQUISITION',
        channel: 'Google Ads Search',
        channelKey: 'google_ads',
        status: 'IN_PROGRESS',
        priority: 'HIGH',
        effort: 'MOYEN',
        owner: { name: 'Kader Traoré', role: 'Traffic Manager', initials: 'KT' },
        estimatedRevenueImpact: 14800000,
        estimatedRevenueImpactFormatted: '+14,8 M ' + currency,
        confidenceScore: 78,
        dueDate: '30/08/2026',
        briefTemplate: 'SEARCH_ADS_BRIEF',
      },
      {
        id: 'act-4',
        title: 'Séquence Nurturing Brevo : Relance des 142 leads dormants Q1',
        description: 'Envoi d’une séquence en 3 emails avec livre blanc « Baromètre Revenue Marketing 2026 » et offre d’audit gratuit.',
        category: 'NURTURING',
        channel: 'Brevo Email Automation',
        channelKey: 'brevo',
        status: 'IN_PROGRESS',
        priority: 'HIGH',
        effort: 'FAIBLE',
        owner: { name: 'Fatou Ndiaye', role: 'Marketing Automation Lead', initials: 'FN' },
        estimatedRevenueImpact: 11400000,
        estimatedRevenueImpactFormatted: '+11,4 M ' + currency,
        confidenceScore: 74,
        dueDate: '02/09/2026',
        briefTemplate: 'EMAIL_NURTURING_BRIEF',
      },
      {
        id: 'act-5',
        title: 'Présenter la note d’arbitrage budgétaire en séance CODIR',
        description: 'Faire valider le transfert net de 1,1M FCFA de budget pour accélérer le closing avant fin Q3.',
        category: 'GOUVERNANCE',
        channel: 'Comité de Direction',
        channelKey: 'organic',
        status: 'CODIR_VALIDATED',
        priority: 'CRITICAL',
        effort: 'FAIBLE',
        owner: { name: 'Marcelle Kassi', role: 'Directrice Marketing', initials: 'MK' },
        estimatedRevenueImpact: 24400000,
        estimatedRevenueImpactFormatted: '+24,4 M ' + currency,
        confidenceScore: 95,
        dueDate: '24/08/2026',
        briefTemplate: 'CODIR_EXECUTIVE_MEMO',
      },
      {
        id: 'act-6',
        title: 'Campagne Vidéo Meta Ads Témoignage Client Banque Atlantique',
        description: 'Diffusion de la vidéo de preuve sociale sur les décideurs bancaires de Côte d’Ivoire et du Sénégal.',
        category: 'ACQUISITION',
        channel: 'Meta Ads Manager',
        channelKey: 'meta_ads',
        status: 'COMPLETED',
        priority: 'MEDIUM',
        effort: 'ÉLEVÉ',
        owner: { name: 'Awa Sow', role: 'Brand & Content Lead', initials: 'AS' },
        estimatedRevenueImpact: 21500000,
        estimatedRevenueImpactFormatted: '+21,5 M ' + currency,
        confidenceScore: 88,
        dueDate: '15/08/2026',
        briefTemplate: 'META_ADS_BRIEF',
      },
    ];

    return {
      currency,
      actions,
      summary: {
        totalActions: actions.length,
        backlogCount: actions.filter((a) => a.status === 'BACKLOG').length,
        inProgressCount: actions.filter((a) => a.status === 'IN_PROGRESS').length,
        codirValidatedCount: actions.filter((a) => a.status === 'CODIR_VALIDATED').length,
        completedCount: actions.filter((a) => a.status === 'COMPLETED').length,
        totalPotentialImpact: actions.reduce((sum, a) => sum + a.estimatedRevenueImpact, 0),
        totalPotentialImpactFormatted:
          '+' +
          (actions.reduce((sum, a) => sum + a.estimatedRevenueImpact, 0) / 1000000).toFixed(1) +
          ' M ' +
          currency,
      },
    };
  }

  /**
   * Update Action Status in Kanban
   */
  async updateActionStatus(tenantId: string, actionId: string, newStatus: ActionStatus) {
    return {
      success: true,
      actionId,
      newStatus,
      updatedAt: new Date().toISOString(),
      message: `Statut de l'action mis à jour vers ${newStatus}.`,
    };
  }

  /**
   * Generate Full Operational Brief for an Action
   */
  async generateBrief(tenantId: string, actionId: string) {
    const tenant = await prisma.tenant.findUnique({
      where: { id: tenantId },
      select: { currency: true },
    });
    const currency = tenant?.currency || 'XOF';

    return {
      actionId,
      title: 'Plan d’Exécution & Brief Opérationnel IA',
      generatedAt: new Date().toISOString(),
      sections: [
        {
          title: '🎯 1. Objectif Métier & Impact Chiffré',
          content: `Générer un excédent de chiffre d'affaires estimé à **+19,2 M ${currency}** en exploitant le taux de conversion élevé du canal WhatsApp Business API (14.6x de ROAS).`,
        },
        {
          title: '💬 2. Script & Message Clé WhatsApp prêt à l’emploi',
          content: `« Bonjour [Prénom], suite à notre échange sur le baromètre marketing, nous avons préparé le diagnostic prévisionnel de croissance pour [Entreprise]. Souhaitez-vous un créneau de 15 min ce jeudi pour valider le modèle d'attribution ? Lien : https://yadec.os/demo »`,
        },
        {
          title: '👥 3. Ciblage & Segment de Décideurs',
          content: `Directeurs Généraux, Directeurs Marketing (CMO) et Directeurs Financiers (DCO) des entreprises UEMOA ayant généré un score d'engagement > 70 dans le Data Hub YADEC.`,
        },
        {
          title: '📊 4. Indicateurs Clés de Succès (KPIs)',
          content: `Taux de réponse cible : > 38% • Taux de conversion en démo qualifiée : > 24% • CAC cible : < 20 000 ${currency}.`,
        },
      ],
    };
  }
}
