# DESIGN.MD — YADEC Growth OS™ Complete Ecosystem Design System
**Version :** 3.0 — Revenue Marketing Intelligence & Growth Operating System  
**Design Philosophy :** *Luminous Horizon* (Warm Precision, Airy Minimalism & Strategic Glassmorphism)  
**Concept :** *Architecte de Croissance™* — YADEC Consulting  
**Scope :** Spécifications complètes UI/UX, Design Tokens, Composants Globaux & Vues Métiers Dédiées (Toutes les pages de l'application SaaS)

---

## 1. Design Tokens & Variables Globales

```yaml
---
name: Luminous Horizon (YADEC Growth OS™ Enterprise Edition)
version: "3.0"
platform: "Web SaaS Desktop & Responsive Tablet"
brand:
  name: "YADEC Growth OS™"
  tagline: "Architecte de Croissance™ — Revenue Marketing Intelligence"
  core_loop: "DATA → DIAGNOSTIC → ATTRIBUTION → PRÉVISION → RECOMMANDATION → ACTION → MESURE"

colors:
  # Canvas & Base Surfaces (Anti-clinical warm parchment)
  surface: '#FFF9EE'                  # Fond de page principal (warm parchment)
  surface-dim: '#DFD9CF'              # Arrière-plans atténués / sous-sections
  surface-bright: '#FFFDF9'           # Éléments en surbrillance
  surface-container-lowest: '#FFFFFF' # Fond blanc pur (Cartes KPI, Volets actifs)
  surface-container-low: '#F9F3E8'    # Fond conteneurs neutres / Barres d'outils
  surface-container: '#F3EDE2'        # Éléments structuraux / Barres latérales de navigation
  surface-container-high: '#EDE8DD'   # Modales / Fenêtres flottantes / Drawers
  surface-container-highest: '#E8E2D7'# Bordures épaisses / Puces d'état neutres
  surface-variant: '#E8E2D7'

  # Typography & Contrasts
  on-surface: '#1D1C15'               # Texte principal (noir chaud haute lisibilité)
  on-surface-variant: '#56423C'       # Métadonnées, labels secondaires, sous-titres
  inverse-surface: '#333029'          # Tooltips, bulles d'aide sombres, popovers
  inverse-on-surface: '#F6F0E5'       # Texte blanc cassé sur fond sombre

  # Line Art & Structural Borders
  outline: '#89726B'                  # Bordures actives, séparateurs forts
  outline-variant: '#DDC0B8'          # Bordures translucides discrètes (1px standard)
  surface-tint: '#9F4122'

  # Primary Palette (Warm Terracotta / Growth Engine)
  primary: '#9F4122'                  # CTA principaux, points d'inflexion conversion
  on-primary: '#FFFFFF'
  primary-container: '#FF8A65'        # Accents d'action prioritaire / Focus actif
  on-primary-container: '#752305'
  inverse-primary: '#FFB59E'
  primary-fixed: '#FFDBD0'
  primary-fixed-dim: '#FFB59E'
  on-primary-fixed: '#3A0B00'
  on-primary-fixed-variant: '#7F2A0D'

  # Secondary Palette (Growth Olive / Revenue & ROI)
  secondary: '#556500'                # Croissance positive, pipeline converti, ROI validé
  on-secondary: '#FFFFFF'
  secondary-container: '#D6ED7A'      # Badges d'opportunités à fort impact financier
  on-secondary-container: '#5A6C00'
  secondary-fixed: '#D6ED7A'
  secondary-fixed-dim: '#BBD062'
  on-secondary-fixed: '#181E00'
  on-secondary-fixed-variant: '#3F4C00'

  # Tertiary Palette (Oceanic Teal / AI Copilot & Forecasting)
  tertiary: '#326578'                 # AI Growth Copilot, requêtes NLP, Forecast
  on-tertiary: '#FFFFFF'
  tertiary-container: '#80B1C7'       # Cartes Copilot / Graphiques de scénarios prédictifs
  on-tertiary-container: '#074457'
  tertiary-fixed: '#BBE9FF'
  tertiary-fixed-dim: '#9CCEE4'
  on-tertiary-fixed: '#001F29'
  on-tertiary-fixed-variant: '#154D5F'

  # Semantic States
  error: '#BA1A1A'                    # Churn critique, dérive KPI, objectif non atteint
  on-error: '#FFFFFF'
  error-container: '#FFDAD6'          # Fond d'alerte risque
  on-error-container: '#93000A'
  warning: '#D97706'                  # Risque modéré, friction funnel, sous-performance
  warning-container: '#FEF3C7'
  on-warning-container: '#92400E'
  success: '#2E7D32'                  # Objectif dépassé, action validée avec revenu prouvé
  success-container: '#DCFCE7'
  on-success-container: '#14532D'

typography:
  fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
  codeFont: "'JetBrains Mono', 'Fira Code', monospace"
  scales:
    display-xl:
      fontSize: "56px"
      fontWeight: "800"
      lineHeight: "1.1"
      letterSpacing: "-0.04em"
    headline-lg:
      fontSize: "36px"
      fontWeight: "700"
      lineHeight: "1.2"
      letterSpacing: "-0.02em"
    headline-md:
      fontSize: "24px"
      fontWeight: "600"
      lineHeight: "1.3"
      letterSpacing: "-0.01em"
    headline-sm:
      fontSize: "18px"
      fontWeight: "600"
      lineHeight: "1.4"
      letterSpacing: "-0.005em"
    body-lg:
      fontSize: "16px"
      fontWeight: "400"
      lineHeight: "1.6"
      letterSpacing: "0"
    body-md:
      fontSize: "14px"
      fontWeight: "400"
      lineHeight: "1.5"
      letterSpacing: "0"
    body-sm:
      fontSize: "12px"
      fontWeight: "400"
      lineHeight: "1.4"
      letterSpacing: "0"
    label-caps:
      fontSize: "11px"
      fontWeight: "700"
      lineHeight: "1"
      letterSpacing: "0.1em"
      textTransform: "uppercase"
    code-data:
      fontSize: "13px"
      fontWeight: "500"

radii:
  none: "0px"
  xs: "4px"
  sm: "8px"        # Badges compacts, inputs de tableaux
  DEFAULT: "12px"  # Boutons standards, cartes secondaires
  md: "16px"       # Modales moyennes, popovers
  lg: "24px"       # Conteneurs de graphiques, cartes KPI stratégiques
  xl: "32px"       # Grands panneaux, fenêtres de dialogue majeures
  full: "9999px"   # Pillules (boutons d'action, Copilot prompt, badges de statut)

elevations:
  glass-base: "backdrop-filter: blur(20px); background: rgba(255, 255, 255, 0.85); border: 1px solid #DDC0B8;"
  glass-card: "backdrop-filter: blur(16px); background: rgba(255, 255, 255, 0.90); box-shadow: 0 10px 30px rgba(159, 65, 34, 0.04); border: 1px solid #E8E2D7;"
  glow-terracotta: "box-shadow: 0 12px 32px rgba(159, 65, 34, 0.12);"
  glow-teal: "box-shadow: 0 12px 32px rgba(50, 101, 120, 0.14);"
  glow-olive: "box-shadow: 0 12px 32px rgba(85, 101, 0, 0.12);"
  floating-dock: "backdrop-filter: blur(24px); background: rgba(255, 255, 255, 0.92); box-shadow: 0 20px 48px rgba(29, 28, 21, 0.08); border: 1px solid #DDC0B8;"

grid_layout:
  max_width: "1600px"
  sidebar_width_expanded: "260px"
  sidebar_width_collapsed: "76px"
  topbar_height: "72px"
  gutter: "24px"
  page_padding: "32px 40px"
---
```

---

## 2. Architecture de Mise en Page Globale (App Shell)

L'application YADEC Growth OS™ adopte un **App Shell persistant à 3 zones** :

```
+-----------------------------------------------------------------------------------------------+
| SIDEBAR (260px)       | HEADER GLOBAL & COPILOT DOCK (Top: 72px)                              |
| Brand: YADEC OS       | [Filtres Globaux: Période | Devise: FCFA | Tenant]  [Copilot Launcher]|
|-----------------------+-----------------------------------------------------------------------|
| 1. PILOTAGE           | ZONE DE CONTENU PRINCIPALE (Scrollable)                               |
|   - Command Center    |                                                                       |
|   - Customer 360      |                                                                       |
| 2. INTELLIGENCE       |   [ En-tête de page & Titre + Breadcrumbs + Actions Rapides ]         |
|   - Attribution       |   [ Grille de Cartes KPI / Modèles Visuels / Graphiques ]             |
|   - Forecast          |   [ Tables de Données avec Filtres & Drill-down ]                     |
|   - Opportunity       |                                                                       |
| 3. EXÉCUTION          |                                                                       |
|   - Action Center     |                                                                       |
|   - Campaigns         |                                                                       |
|   - Automations       |                                                                       |
| 4. GOUVERNANCE        |-----------------------------------------------------------------------|
|   - Connecteurs       | TIROIR DE DRILL-DOWN LATÉRAL (Drawer coulissant droit: 480px)        |
|   - Paramètres / RBAC | (S'ouvre au clic sur n'importe quel chiffre pour afficher la source)  |
+-----------------------------------------------------------------------------------------------+
```

---

## 3. Spécifications Écran par Écran (Toutes les Pages de l'Écosystème)

### Page 1 — Growth Command Center™ (Cockpit Stratégique CMO / DG)
* **Objectif UX :** Répondre en moins de 30 secondes à la question : *Où en sommes-nous et quel est l'écart à l'objectif ?*
* **Composants clés :**
  1. **Hero KPI Banner (4 blocs) :**
     - *CA Réel vs Objectif* : Affichage du montant en devise sélectionnée (ex: `142,5 M FCFA / 180 M FCFA`), jauge d'avancement bicolore (Réalisé en Terracotta `#9F4122`, Forecast prédictif en Olive `#556500`).
     - *Gap de Revenu* : Badge d'écart net (ex: `-37,5 M FCFA (-20,8%)`).
     - *Pipeline Total & Poids Marketing* : Affichage du pipeline sourcé et influencé.
     - *ROI Global & CAC Réel* : Coût d'acquisition client unifié et retour sur investissement.
  2. **Double Volet « Top 5 Risques » & « Top 5 Opportunités » :**
     - Cartes en verre dépoli avec puces de criticité (`#BA1A1A` pour sous-performance campagne, `#556500` pour opportunité d'upsell dormante).
     - Bouton interactif direct : `[ Voir dans l'Action Center → ]`.
  3. **Barre de Filtres Dimensionnels Rapides :** Période (Mois, Trimestre, YTD), Canal, Région / Pays, Produit / Offre.
  4. **Bouton Export CODIR :** Génération 1-clic d'un rapport synthétique PDF / Slides.

---

### Page 2 — Data Hub & Customer 360™ (Socle de Données & Profils Unifiés)
* **Objectif UX :** Visualiser l'identité unifiée d'un client/compte et la chronologie complète de ses interactions multi-canales.
* **Composants clés :**
  1. **Barre de Santé des Données (Data Quality Bar) :** Taux de complétude globale, déduplication active, état de synchronisation des connecteurs.
  2. **Tableau des Comptes & Contacts avec Scores Prédictifs :**
     - Colonnes : Nom Entreprise / Contact, Statut CRM, Revenue Potential Score (1-100), Churn Risk Score (Badge Vert/Orange/Rouge), Next Best Action.
  3. **Fiche Client 360 (Vue Détaillée) :**
     - *Carte Identité* : Informations croisées CRM (HubSpot/Salesforce/Zoho) + Facturation.
     - *Interactive Customer Journey Timeline* : Ligne de temps verticale avec icônes distinctes : Clic Pub Meta (`#1877F2`), Email Brevo (`#0B996F`), Échange WhatsApp Business (`#25D366`), Opportunité CRM (`#FF8A65`), Facture Payée (`#556500`).

---

### Page 3 — Revenue Attribution Engine™ (Traçabilité & Modélisation du Revenu)
* **Objectif UX :** Démontrer la contribution exacte de chaque canal, campagne et contenu au chiffre d'affaires.
* **Composants clés :**
  1. **Sélecteur Dynamique de Modèle d'Attribution :**
     - Puces commutatrices : `First Touch`, `Last Touch`, `Linear`, `Time Decay`, `Multi-Touch Pondéré YADEC™`.
  2. **Diagramme de Flux Sankey (Multi-Touch Pipeline Flow) :**
     - Flux fluide partant des régies d'acquisition (`Google Ads`, `Meta Ads`, `LinkedIn Ads`, `Organique`, `WhatsApp`) vers les `Leads`, les `Opportunités Commerciales` et aboutissant au `CA Réalisé`.
  3. **Tableau de Rentabilité par Canal & Campagne :**
     - Métriques : Dépense réelle, Revenu attribué, Pipeline influencé, ROAS, CAC canal.
     - **Critère Non-Négociable de Transparence :** Chaque cellule de revenu attribué est cliquable pour inspecter la formule de calcul et la liste des transactions sources.

---

### Page 4 — Revenue Forecasting™ (Modélisation Prédictive & Trajectoires de CA)
* **Objectif UX :** Anticiper les trajectoires de revenus à 30, 60, 90 et 180 jours avec explicabilité des hypothèses.
* **Composants clés :**
  1. **Graphique de Trajectoire Multi-Scénarios :**
     - Ligne continue : CA historique réalisé.
     - Cônes de prévision en surfaces translucides :
       - *Scénario Optimiste* (Ligne verte `#556500` / Cône d'incertitude teinté)
       - *Scénario Probable* (Ligne bleue teal `#326578` / Référence médiane)
       - *Scénario Prudent* (Ligne ambrée `#D97706`)
     - Ligne d'Objectif Budgétaire (Pointillés Terracotta `#9F4122`).
  2. **Tableau des Facteurs d'Influence (Explainable AI Engine) :**
     - Liste des leviers ayant un impact positif ou négatif sur la prévision (ex: *Baisse de vélocité du pipeline PME : -4,2M FCFA*, *Amélioration du taux de conversion WhatsApp : +6,1M FCFA*).
  3. **Jauge de Précision Historique :** Comparaison continue Forecast vs Réalisé (Backtesting).

---

### Page 5 — Growth Opportunity Scanner™ (Détecteur d'Opportunités & Anomalies)
* **Objectif UX :** Scanner en continu l'ensemble des données pour isoler les poches de croissance inexploitées.
* **Composants clés :**
  1. **Matrice Impact / Effort (Quadrant 2x2 Interactif) :**
     - Axe Y : Impact Financier Estimé (`0` à `+50M FCFA`).
     - Axe X : Effort d'Exécution (`Faible`, `Moyen`, `Élevé`).
     - Les opportunités apparaissent sous forme de bulles interactives flottantes colorées par typologie (*Upsell*, *Réactivation dormants*, *Optimisation Ads*, *Prévention Churn*).
  2. **Liste de Cartes d'Opportunités Détaillées :**
     - Titre de l'opportunité.
     - Données déclenchantes explicables (*« 42 clients du segment B2B n'ont pas commandé depuis 90 jours mais ont ouvert 3 emails »*).
     - Impact potentiel chiffré, probabilité de succès (ex: `74%`), délai d'exécution estimé.
     - CTA : `[ Transférer à l'Action Center ]`.

---

### Page 6 — AI Growth Copilot™ (Interface Conversationnelle & Diagnostic NLP)
* **Objectif UX :** Permettre au décideur d'interroger ses données en langage naturel et de générer des plans d'action immédiats.
* **Composants clés :**
  1. **Zone de Dialogue Inspirante (Atmospheric Chat Layout) :**
     - Messages utilisateur : Bulles pillules fond `#F3EDE2` alignées à droite.
     - Réponses Copilot : Cartes riches translucides (`#FFFFFF` avec bordure `#80B1C7`) intégrant :
       - Réponse synthétique textuelle.
       - Mini-graphique ou tableau de données embarqué.
       - Sources de données vérifiables (*« Source : HubSpot CRM + Factures Sage au 18 Août 2026 »*).
       - Suggestions de questions de rebond en puces cliquables.
  2. **Prompts Préréglés Stratégiques (Quick Starter Prompts) :**
     - *« Pourquoi le taux de closing a baissé ce mois-ci ? »*
     - *« Quelles sont les 3 campagnes les plus rentables sur LinkedIn ? »*
     - *« Génère la synthèse CODIR du trimestre au format exécutif. »*
  3. **Barre de Saisie Flottante Haute Précision :**
     - Champ de saisie agrandi avec sélecteur de portée de données (ex: Toutes données, CRM seul, Ads seul).

---

### Page 7 — Growth Action Center™ (Centre de Décision & Exécution Stratégique)
* **Objectif UX :** Transformer les recommandations et opportunités en décisions exécutées et mesurables (Fermeture de la boucle).
* **Composants clés :**
  1. **Tableau Kanban / Liste des Décisions à 5 États :**
     - `1. À DÉCIDER` : Recommandations IA en attente d'arbitrage par le CMO.
     - `2. APPROUVÉE` : Actions validées, assignées à un responsable avec date cible.
     - `3. EN COURS` : Workflows automatisés ou campagnes actives en production.
     - `4. MESURE` : Phase d'observation de l'impact financier post-action.
     - `5. TERMINÉE` : Action archivée avec bilan d'impact réel vs attendu.
  2. **Fiche Modale de Validation d'Action :**
     - Réglage du budget alloué, choix des canaux de diffusion, attribution au collaborateur.
     - Déclencheur direct : `[ Approuver & Déclencher le Workflow ]` (Connecté au moteur d'automation).

---

### Page 8 — Growth Campaign Manager™ & Automation Engine™ (Orchestration Multi-Canale)
* **Objectif UX :** Piloter les campagnes et séquences d'automatisation (Email, WhatsApp Business API, SMS, Ads) axées sur le revenu.
* **Composants clés :**
  1. **Vue Synthétique des Campagnes :**
     - Suivi budgétaire consolidé, volume de leads générés, pipeline généré et revenu signé par campagne.
  2. **Visual Workflow Builder (Canvas d'Automatisation) :**
     - Grille à motif de points légers (`#E8E2D7`), connecteurs nodaux fluides.
     - Nœuds de déclenchement (Triggers comportementaux, Webhooks n8n, événements CRM).
     - Nœuds d'action : Envoi modèle WhatsApp approuvé, email séquentiel, tâche commerciale CRM.
     - Badges de volume et de taux de conversion en temps réel sur chaque branche.

---

### Page 9 — Data Connectors, Settings & RBAC (Intégrations & Gouvernance)
* **Objectif UX :** Connecter les sources de données en quelques clics et gérer les permissions granulaires.
* **Composants clés :**
  1. **Catalogue de Connecteurs (Connector Grid) :**
     - Cartes connecteurs : HubSpot, Salesforce, Zoho CRM, Meta Ads, Google Ads, LinkedIn Ads, Brevo, WhatsApp Cloud API, GA4, n8n, Import ERP/CSV.
     - Statut de santé du connecteur : `Actif` (Pastille verte), `Erreur de synchronisation` (Pastille rouge avec code d'erreur explicite), `En attente`.
  2. **Gestion des Rôles & Sécurité Multi-Tenant :**
     - Rôles prédéfinis : Directeur Général, CMO / Dir. Marketing, Dir. Commercial, Responsable Digital, Analyste, Administrateur.
     - Matrice des permissions avec bascules (Toggles) claires.

---

## 4. Guide des Composants UI Recommandés

### 4.1 Boutons & Éléments d'Action
* **Bouton Primaire (Primary CTA) :**
  - Forme : Pilule (`rounded-full`).
  - Fond : Dégradé chaud `linear-gradient(135deg, #9F4122 0%, #B84E2B 100%)`.
  - Texte : `#FFFFFF`, 14px, Bold (`fontWeight: 700`).
  - Ombre : `0 4px 14px rgba(159, 65, 34, 0.25)`.
  - Hover : Translation `translateY(-2px)`, élévation d'ombre accrue.
* **Bouton Secondaire (Glass Button) :**
  - Fond : Translucide `rgba(255, 255, 255, 0.6)`.
  - Bordure : `1px solid #DDC0B8`.
  - Texte : `#56423C`, Hover : fond `#F3EDE2`.
* **Bouton Action Validée (Revenue / Success CTA) :**
  - Fond : `#556500`, Texte : `#FFFFFF`.

### 4.2 Cartes & Conteneurs (Glassmorphic Cards)
* **Carte Standard :**
  - Rayon : 24px (`rounded-lg`).
  - Fond : `rgba(255, 255, 255, 0.90)`.
  - Filtre : `backdrop-filter: blur(16px)`.
  - Bordure : `1px solid #E8E2D7`.
  - Padding interne : `24px` à `32px`.

### 4.3 Badges d'État & Puces Sémantiques
* **Puce Opportunité / Gain :** Fond `#D6ED7A`, Texte `#3F4C00`, Rayon `9999px`, Padding `4px 12px`, Font `11px/Bold`.
* **Puce Risque / Alerte :** Fond `#FFDAD6`, Texte `#93000A`, Rayon `9999px`.
* **Puce AI Copilot :** Fond `#BBE9FF`, Texte `#074457`, Icône étincelle intégrée.

---

## 5. Visualisation de Données & Chart Styling

1. **Palette des Graphiques :**
   * *Série Principale (CA Réalisé)* : Terracotta `#9F4122`
   * *Série Prédictive (Forecast)* : Oceanic Teal `#326578`
   * *Pipeline & ROI Positif* : Growth Olive `#556500`
   * *Ligne d'Objectif* : Pointillés gris chaud `#89726B`
2. **Règles Graphiques :**
   * Lignes douces avec courbes de Bézier (`tension: 0.35`).
   * Remplissages en dégradé vertical décroissant (Opacité 25% au sommet, 0% à la base).
   * Tooltips personnalisés sur fond sombre `#333029` avec texte `#F6F0E5`, affichant le détail chiffré et la source de données.
