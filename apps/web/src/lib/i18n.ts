export type AppLocale = "en" | "de" | "fr";

export interface LocalizedPlan {
  tier: "free" | "solo" | "business" | "agency";
  name: string;
  price: string;
  period: string;
  badge?: string;
  desc: string;
  features: string[];
  cta: string;
  highlighted: boolean;
}

export interface UiStrings {
  badgeEu: string;
  navValidator: string;
  navCreate: string;
  navBatch: string;
  navDashboard: string;
  navSettings: string;
  navDocs: string;
  navErrors: string;
  navSignIn: string;
  heroTag: string;
  heroTitle: string;
  heroSubtitle: string;
  ctaCreate: string;
  ctaDashboard: string;
  ctaQuiz: string;
  dropzoneTitle: string;
  dropzoneHint: string;
  privacyNote: string;
  sampleLabel: string;
  validBanner: string;
  invalidBanner: string;
  scorePdfLabel: string;
  scoreXmlLabel: string;
  scoreRulesLabel: string;
  tabVisual: string;
  tabDiagnostics: string;
  tabXml: string;
  mandateHeading: string;
  mandates: Array<{ country: string; status: string; deadline: string; formats: string }>;
  featuresHeading: string;
  featuresSubtitle: string;
  features: Array<{ title: string; text: string }>;
  pricingHeading: string;
  pricingSubtitle: string;
  plans: LocalizedPlan[];
}

export const UI_STRINGS: Record<AppLocale, UiStrings> = {
  en: {
    badgeEu: "Hosted 100% in Germany (EU-Central) · Zero-Retention Public Validator",
    navValidator: "Validator",
    navCreate: "Create",
    navBatch: "Batch CSV",
    navDashboard: "Dashboard",
    navSettings: "Settings",
    navDocs: "API Docs",
    navErrors: "Error Guide",
    navSignIn: "Sign In",
    heroTag: "Germany Jan 2027 · France Sept 2026/2027 · Belgium Peppol Live",
    heroTitle: "EU E-Invoicing Made Effortless for Stripe, WooCommerce & Finance Teams",
    heroSubtitle:
      "Validate and inspect ZUGFeRD 2.3, Factur-X 1.07, and XRechnung 3.0.2 invoices instantly — with zero file storage. Or automate compliant PDF/A-3 + XML billing, VIES VAT checks, GoBD archiving, and DATEV/FEC exports.",
    ctaCreate: "Create an E-Invoice Free",
    ctaDashboard: "Explore Stripe & Woo Bridge",
    ctaQuiz: "Which Format Do I Need?",
    dropzoneTitle: "Drop a ZUGFeRD / Factur-X PDF or XRechnung XML to validate",
    dropzoneHint: "Up to 10 MB · Supports CII, UBL 2.1, and PDF/A-3b · Processed strictly in memory",
    privacyNote: "GDPR Zero-Retention Pledge: Uploaded invoices are wiped from memory immediately after inspection.",
    sampleLabel: "Try an instant compliance test:",
    validBanner: "Compliant EN 16931 E-Invoice",
    invalidBanner: "Compliance Issues Found",
    scorePdfLabel: "PDF/A-3b Archive Layer",
    scoreXmlLabel: "XML Syntax & Security",
    scoreRulesLabel: "EN 16931 & National Rules",
    tabVisual: "Readable Invoice",
    tabDiagnostics: "Compliance Checks",
    tabXml: "Structured XML",
    mandateHeading: "Active European B2B E-Invoicing Mandates",
    mandates: [
      { country: "Germany", status: "Issuing Jan 2027", deadline: "Receiving live since Jan 2025 · B2B issuing starts Jan 2027", formats: "ZUGFeRD 2.3 & XRechnung 3.0.2" },
      { country: "France", status: "Receiving Live", deadline: "Receiving mandatory Sept 2026 · SME issuing Sept 2027", formats: "Factur-X 1.07 (EN 16931)" },
      { country: "Belgium", status: "Mandatory Now", deadline: "Full B2B Peppol mandate live since Jan 1, 2026", formats: "Peppol BIS Billing 3.0 (UBL)" },
      { country: "Cross-Border EU", status: "EN 16931 Standard", deadline: "Unified VAT Reverse Charge & ViDA readiness", formats: "VIES Verified AE / Exempt § 19" },
    ],
    featuresHeading: "Engineered for Real European Tax Audits — Not Fragile PDF Hacks",
    featuresSubtitle:
      "Default Stripe and WooCommerce PDFs lack structured EN 16931 XML and fail 2026–2027 B2B mandates. NormInvoice turns your existing checkout into an audit-proof compliance pipeline.",
    features: [
      {
        title: "Automatic Stripe & WooCommerce Bridge",
        text: "Captures finalized invoices, credit notes, and completed B2B orders automatically — reconciling cent-level Stripe rounding via BT-114 so validators never reject a document.",
      },
      {
        title: "Self-Validated Before Reaching Customers",
        text: "Every outgoing invoice is verified against EN 16931 math, XRechnung rules, and PDF/A-3b structure first. If a buyer forgot their Leitweg-ID, delivery pauses safely for 1-click repair.",
      },
      {
        title: "Resilient EU VIES VAT Verification",
        text: "Checks cross-border EU VAT numbers with 7-day audit caching and per-country circuit breakers so government VIES downtime never blocks your billing.",
      },
      {
        title: "GoBD (8-Yr) & French (10-Yr) Immutable Archive",
        text: "Hosted exclusively in Germany with S3 Object Lock and SHA-256 hash-chained audit logs, plus an auto-generated GoBD Verfahrensdokumentation for tax inspectors.",
      },
      {
        title: "1-Click DATEV (DE) & FEC (FR) Bookkeeping Exports",
        text: "Hand your accountant clean DATEV EXTF v700 files (SKR03/SKR04) or French DGFiP FEC ledgers — or batch-convert monthly CSV exports into a ready-to-file ZIP.",
      },
      {
        title: "One Canonical Model, Every EU Standard",
        text: "Output ZUGFeRD 2.3, Factur-X 1.07, XRechnung 3.0.2 (CII & UBL), and Peppol BIS 3.0 from a single clean schema, REST API, or zero-dependency TypeScript SDK.",
      },
    ],
    pricingHeading: "Simple, Predictable Pricing for European Teams",
    pricingSubtitle: "No per-invoice surprises. Global EU VAT and invoices handled cleanly via Paddle.",
    plans: [
      {
        tier: "free",
        name: "Free Validator",
        price: "€0",
        period: "/ forever",
        desc: "Ideal for checking incoming supplier e-invoices and occasional manual exports.",
        features: [
          "Unlimited zero-retention dual validator & viewer",
          "3 manual ZUGFeRD / Factur-X / XRechnung files per month",
          "Plain-language EN, DE & FR error explanations",
          "Instant EPC SEPA GiroCode QR preview",
        ],
        cta: "Start Creating Free",
        highlighted: false,
      },
      {
        tier: "solo",
        name: "Solo Bridge",
        price: "€19",
        period: "/ month",
        desc: "Built for German & French freelancers, consultants, and solo SaaS founders.",
        features: [
          "100 automated e-invoices per month",
          "Stripe auto-bridge (invoices + credit notes)",
          "Bulk CSV converter -> PDF/A-3 + XML ZIP",
          "Cached VIES VAT checks & Kleinunternehmer § 19",
          "1-click DATEV (DE) & FEC (FR) exports",
        ],
        cta: "Start Solo (€19/mo)",
        highlighted: false,
      },
      {
        tier: "business",
        name: "Business GoBD",
        price: "€49",
        period: "/ month",
        badge: "Most Popular",
        desc: "Complete Stripe & WooCommerce automation with immutable EU archival.",
        features: [
          "500 automated e-invoices per month",
          "Stripe + WordPress/WooCommerce plugin + API",
          "Action-Required queue with 1-click Leitweg-ID fix",
          "8-yr (BEG IV) / 10-yr (FR) immutable EU archive",
          "Auto GoBD audit dossier + accountant auto-CC",
        ],
        cta: "Launch Business (€49/mo)",
        highlighted: true,
      },
      {
        tier: "agency",
        name: "Agency & API",
        price: "€129",
        period: "/ month",
        desc: "Designed for multi-client agencies, tax advisors, ERPs, and SaaS platforms.",
        features: [
          "2,500 automated e-invoices per month",
          "Multiple seller entities & official TypeScript SDK",
          "High-throughput REST validation API (300 req/min)",
          "Archived KoSIT & veraPDF compliance reports",
          "Priority EU compliance support + GDPR DPA",
        ],
        cta: "Launch Agency (€129/mo)",
        highlighted: false,
      },
    ],
  },
  de: {
    badgeEu: "100 % Hosting in Deutschland (EU-Central) · Zero-Retention-Prüfer",
    navValidator: "Prüfer",
    navCreate: "Erstellen",
    navBatch: "CSV-Stapel",
    navDashboard: "Dashboard",
    navSettings: "Einstellungen",
    navDocs: "API-Doku",
    navErrors: "Fehler-Hilfe",
    navSignIn: "Anmelden",
    heroTag: "E-Rechnungspflicht DE 2025–2027 · Frankreich Factur-X · Belgien Peppol",
    heroTitle: "EU-E-Rechnungen ohne Aufwand — für Stripe, WooCommerce & Buchhaltung",
    heroSubtitle:
      "Prüfen und lesen Sie ZUGFeRD-2.3-, Factur-X-1.07- und XRechnung-3.0.2-Dateien sofort ohne Datenspeicherung. Oder automatisieren Sie GoBD-konforme PDF/A-3- + XML-Rechnungen, VIES-USt-Prüfungen und DATEV-Exporte.",
    ctaCreate: "Kostenlos E-Rechnung erstellen",
    ctaDashboard: "Stripe- & Woo-Bridge testen",
    ctaQuiz: "Welches Format brauche ich?",
    dropzoneTitle: "ZUGFeRD-/Factur-X-PDF oder XRechnung-XML zum Prüfen hier ablegen",
    dropzoneHint: "Bis 10 MB · Unterstützt CII, UBL 2.1 und PDF/A-3b · Verarbeitung ausschließlich im RAM",
    privacyNote: "DSGVO-Zero-Retention-Garantie: Hochgeladene Belege werden nach der Prüfung sofort verworfen.",
    sampleLabel: "Sofort mit einer Musterrechnung testen:",
    validBanner: "Konforme EN-16931-E-Rechnung",
    invalidBanner: "Konformitätsfehler gefunden",
    scorePdfLabel: "PDF/A-3b-Archivcontainer",
    scoreXmlLabel: "XML-Struktur & Sicherheit",
    scoreRulesLabel: "EN 16931 & XRechnung-Regeln",
    tabVisual: "Lesbare Rechnung",
    tabDiagnostics: "Prüfprotokoll",
    tabXml: "XML-Strukturdaten",
    mandateHeading: "Aktuelle europäische B2B-E-Rechnungspflichten",
    mandates: [
      { country: "Deutschland", status: "Versand ab Jan. 2027", deadline: "Empfang seit Jan. 2025 Pflicht · Versand startet Jan. 2027", formats: "ZUGFeRD 2.3 & XRechnung 3.0.2" },
      { country: "Frankreich", status: "Empfang aktiv", deadline: "Empfang ab Sept. 2026 Pflicht · KMU-Versand Sept. 2027", formats: "Factur-X 1.07 (EN 16931)" },
      { country: "Belgien", status: "Jetzt Pflicht", deadline: "Vollständige Peppol-B2B-Pflicht seit 1. Jan. 2026", formats: "Peppol BIS Billing 3.0 (UBL)" },
      { country: "EU-Grenzüberschreitend", status: "EN-16931-Standard", deadline: "Reverse Charge (AE) & ViDA-vorbereitet", formats: "VIES-geprüft · § 19 UStG" },
    ],
    featuresHeading: "Entwickelt für echte Betriebsprüfungen — statt fehleranfälliger PDF-Hacks",
    featuresSubtitle:
      "Standard-PDFs aus Stripe oder WooCommerce enthalten keine strukturierte EN-16931-XML und erfüllen die E-Rechnungspflicht nicht. NormInvoice macht Ihren Checkout automatisch prüfungssicher.",
    features: [
      {
        title: "Automatische Stripe- & WooCommerce-Bridge",
        text: "Verarbeitet abgeschlossene Rechnungen, Gutschriften (Typ 381) und B2B-Bestellungen automatisch — inklusive Cent-genauer BT-114-Rundungskorrektur.",
      },
      {
        title: "Selbstprüfung vor dem Versand an Kunden",
        text: "Jede Rechnung durchläuft vor dem Versand EN-16931-, XRechnung- und PDF/A-3b-Prüfungen. Fehlt z. B. eine Leitweg-ID (BT-10), stoppt der Versand sicher zur 1-Klick-Korrektur.",
      },
      {
        title: "Ausfallsichere EU-VIES-USt-IdNr.-Prüfung",
        text: "Prüft europäische USt-IdNr. mit 7-Tage-Cache, Nachweis-ID und Länder-Circuit-Breaker, damit VIES-Ausfälle Ihre Rechnungsstellung nie blockieren.",
      },
      {
        title: "Revisionssicheres GoBD-Archiv (8 / 10 Jahre)",
        text: "Hosting ausschließlich in Deutschland mit S3 Object Lock, SHA-256-Hash-Kette und automatisch generierter GoBD-Verfahrensdokumentation.",
      },
      {
        title: "1-Klick DATEV-EXTF- & Frankreich-FEC-Export",
        text: "Exportieren Sie fertige DATEV-Buchungsstapel (SKR03/SKR04) für Ihren Steuerberater — oder wandeln Sie monatliche CSV-Listen als ZIP-Paket um.",
      },
      {
        title: "Ein Datenmodell für alle EU-Standards",
        text: "Erzeugen Sie ZUGFeRD 2.3, Factur-X 1.07, XRechnung 3.0.2 (CII & UBL) und Peppol BIS 3.0 über UI, REST-API oder offizielles TypeScript-SDK.",
      },
    ],
    pricingHeading: "Transparente Preise — ohne versteckte Beleggebühren",
    pricingSubtitle: "Abrechnung & weltweite Umsatzsteuer rechtssicher über unseren Merchant of Record Paddle.",
    plans: [
      {
        tier: "free",
        name: "Kostenloser Prüfer",
        price: "0 €",
        period: "/ dauerhaft",
        desc: "Ideal zum Prüfen eingehender E-Rechnungen und für gelegentliche Einzelbelege.",
        features: [
          "Unbegrenzter Zero-Retention-Prüfer & Viewer",
          "3 manuelle ZUGFeRD- / XRechnung-Exporte pro Monat",
          "Verständliche DE-, EN- & FR-Fehlererklärungen",
          "Direkte EPC-SEPA-GiroCode-QR-Vorschau",
        ],
        cta: "Kostenlos starten",
        highlighted: false,
      },
      {
        tier: "solo",
        name: "Solo Bridge",
        price: "19 €",
        period: "/ Monat",
        desc: "Für Selbstständige, Freelancer und Solo-SaaS-Gründer im DACH- & EU-Raum.",
        features: [
          "100 automatische E-Rechnungen / Monat",
          "Stripe-Auto-Bridge (Rechnungen & Stornos)",
          "CSV-Stapelkonverter -> PDF/A-3 + XML ZIP",
          "VIES-USt-Prüfung & Kleinunternehmer § 19 UStG",
          "1-Klick DATEV-EXTF- & FEC-Export",
        ],
        cta: "Solo starten (19 €/Mon.)",
        highlighted: false,
      },
      {
        tier: "business",
        name: "Business GoBD",
        price: "49 €",
        period: "/ Monat",
        badge: "Beliebteste Wahl",
        desc: "Vollautomatische Stripe- & WooCommerce-Anbindung mit GoBD-Archiv.",
        features: [
          "500 automatische E-Rechnungen / Monat",
          "Stripe + WooCommerce-Plugin + REST-API",
          "Reparatur-Warteschlange mit 1-Klick Leitweg-ID-Fix",
          "8 Jahre (BEG IV) / 10 Jahre unveränderbares EU-Archiv",
          "Auto-GoBD-Verfahrensdokumentation + Steuerberater-CC",
        ],
        cta: "Business starten (49 €/Mon.)",
        highlighted: true,
      },
      {
        tier: "agency",
        name: "Agentur & API",
        price: "129 €",
        period: "/ Monat",
        desc: "Für Agenturen, Kanzleien, ERP-Integratoren und wachsende SaaS-Teams.",
        features: [
          "2.500 automatische E-Rechnungen / Monat",
          "Mehrere Firmenprofile & offizielles TypeScript-SDK",
          "High-Throughput-Prüf-API (300 Anfragen/Min.)",
          "Archivierte KoSIT- & veraPDF-Prüfberichte",
          "Priorisierter EU-Compliance-Support + AVV",
        ],
        cta: "Agentur starten (129 €/Mon.)",
        highlighted: false,
      },
    ],
  },
  fr: {
    badgeEu: "Hébergé 100 % en Allemagne (UE) · Validateur public sans conservation",
    navValidator: "Validateur",
    navCreate: "Créer",
    navBatch: "Lot CSV",
    navDashboard: "Tableau de bord",
    navSettings: "Paramètres",
    navDocs: "Docs API",
    navErrors: "Guide Erreurs",
    navSignIn: "Connexion",
    heroTag: "France Réception Sept. 2026 / Émission 2027 · Allemagne ZUGFeRD · Belgique Peppol",
    heroTitle: "La facturation électronique UE simplifiée pour Stripe, WooCommerce et vos équipes",
    heroSubtitle:
      "Validez et visualisez vos factures Factur-X 1.07, ZUGFeRD 2.3 et XRechnung 3.0.2 instantanément sans aucun stockage. Ou automatisez vos PDF/A-3 + XML, contrôles TVA VIES, archivage légal et exports FEC/DATEV.",
    ctaCreate: "Créer une Factur-X gratuite",
    ctaDashboard: "Tester Stripe & Woo Bridge",
    ctaQuiz: "Quel format choisir ?",
    dropzoneTitle: "Déposez un PDF Factur-X / ZUGFeRD ou un XML XRechnung à contrôler",
    dropzoneHint: "Max 10 Mo · CII, UBL 2.1 et PDF/A-3b · Traitement exclusivement en mémoire vive",
    privacyNote: "Engagement RGPD Zéro-Rétention : vos factures sont effacées immédiatement après analyse.",
    sampleLabel: "Tester instantanément avec une facture modèle :",
    validBanner: "Facture électronique EN 16931 conforme",
    invalidBanner: "Anomalies de conformité détectées",
    scorePdfLabel: "Conteneur PDF/A-3b",
    scoreXmlLabel: "Syntaxe XML & Sécurité",
    scoreRulesLabel: "Règles EN 16931 & Nationales",
    tabVisual: "Facture lisible",
    tabDiagnostics: "Rapport de conformité",
    tabXml: "XML structuré",
    mandateHeading: "Calendrier des obligations B2B européennes",
    mandates: [
      { country: "France", status: "Réception active", deadline: "Réception obligatoire sept. 2026 · Émission PME sept. 2027", formats: "Factur-X 1.07 (EN 16931)" },
      { country: "Allemagne", status: "Émission janv. 2027", deadline: "Réception active janv. 2025 · Émission B2B janv. 2027", formats: "ZUGFeRD 2.3 & XRechnung 3.0.2" },
      { country: "Belgique", status: "Obligatoire", deadline: "Mandat Peppol B2B en vigueur depuis le 1er janv. 2026", formats: "Peppol BIS Billing 3.0 (UBL)" },
      { country: "Intra-UE", status: "Norme EN 16931", deadline: "Autoliquidation TVA (AE) & préparation ViDA", formats: "VIES vérifié · SIREN BT-30" },
    ],
    featuresHeading: "Conçu pour les vrais contrôles fiscaux européens — pas de simples PDF",
    featuresSubtitle:
      "Les PDF natifs de Stripe et WooCommerce ne contiennent pas de XML EN 16931 structuré. NormInvoice transforme votre facturation en un flux auditable et conforme.",
    features: [
      {
        title: "Passerelle automatique Stripe & WooCommerce",
        text: "Convertit chaque facture finalisée, avoir (code 381) et commande B2B en Factur-X / ZUGFeRD avec réconciliation automatique des arrondis au centime (BT-114).",
      },
      {
        title: "Double auto-validation avant envoi client",
        text: "Chaque facture est contrôlée selon EN 16931, XRechnung et PDF/A-3b avant l'envoi. Toute donnée manquante met le document en attente pour correction en 1 clic.",
      },
      {
        title: "Contrôle TVA VIES résilient",
        text: "Vérifie les numéros de TVA intracommunautaires avec cache 7 jours et coupe-circuit par pays pour ne jamais bloquer vos encaissements.",
      },
      {
        title: "Archivage immuable 10 ans (FR) / 8 ans (DE)",
        text: "Hébergement exclusif en Allemagne avec verrouillage S3 WORM, journal d'audit chaîné SHA-256 et piste d'audit documentée.",
      },
      {
        title: "Exports comptables FEC (FR) & DATEV (DE) en 1 clic",
        text: "Téléchargez un fichier FEC conforme DGFiP (PCG 411/706/44571) ou un lot DATEV EXTF — et convertissez vos CSV mensuels en archive ZIP.",
      },
      {
        title: "Un modèle canonique, tous les formats UE",
        text: "Générez Factur-X 1.07, ZUGFeRD 2.3, XRechnung 3.0.2 et Peppol BIS 3.0 depuis une seule interface, API REST ou SDK TypeScript.",
      },
    ],
    pricingHeading: "Tarifs clairs, sans frais cachés par facture",
    pricingSubtitle: "TVA européenne et facturation gérées automatiquement par notre partenaire Paddle.",
    plans: [
      {
        tier: "free",
        name: "Validateur Gratuit",
        price: "0 €",
        period: "/ à vie",
        desc: "Pour contrôler vos factures fournisseurs et créer vos premières Factur-X.",
        features: [
          "Validateur & lecteur zéro-rétention illimité",
          "3 factures Factur-X / ZUGFeRD / XRechnung par mois",
          "Explications d'erreurs claires en FR, DE et EN",
          "Aperçu QR SEPA EPC instantané",
        ],
        cta: "Créer gratuitement",
        highlighted: false,
      },
      {
        tier: "solo",
        name: "Solo Bridge",
        price: "19 €",
        period: "/ mois",
        desc: "Idéal pour freelances, consultants et fondateurs SaaS indépendants.",
        features: [
          "100 factures électroniques automatisées / mois",
          "Passerelle Stripe (factures + avoirs 381)",
          "Convertisseur CSV en lot -> ZIP PDF/A-3 + XML",
          "Contrôle TVA VIES & autoliquidation (AE)",
          "Exports FEC (FR) & DATEV (DE) en 1 clic",
        ],
        cta: "Choisir Solo (19 €/mois)",
        highlighted: false,
      },
      {
        tier: "business",
        name: "Business Archive",
        price: "49 €",
        period: "/ mois",
        badge: "Le plus populaire",
        desc: "Automatisation complète Stripe + WooCommerce avec archivage légal UE.",
        features: [
          "500 factures électroniques automatisées / mois",
          "Stripe + Plugin WooCommerce + API REST",
          "File de correction 1-clic avant envoi client",
          "Archivage immuable 10 ans (FR) / 8 ans (DE)",
          "Copie automatique expert-comptable + dossier audit",
        ],
        cta: "Lancer Business (49 €/mois)",
        highlighted: true,
      },
      {
        tier: "agency",
        name: "Agence & API",
        price: "129 €",
        period: "/ mois",
        desc: "Pour cabinets comptables, agences multi-clients, ERP et éditeurs SaaS.",
        features: [
          "2 500 factures électroniques automatisées / mois",
          "Profils vendeurs multiples & SDK TypeScript officiel",
          "API de validation haut débit (300 req/min)",
          "Archivage des rapports KoSIT & veraPDF",
          "Support conformité prioritaire + DPA RGPD",
        ],
        cta: "Lancer Agence (129 €/mois)",
        highlighted: false,
      },
    ],
  },
};

// ── Per-area UI translations (scalable: one map per surface, wired in its component). ──
export interface NavItemT {
  label: string;
  desc: string;
}
export interface NavStrings {
  product: string;
  solutions: string;
  countries: string;
  integrations: string;
  pricing: string;
  about: string;
  contact: string;
  login: string;
  signupFree: string;
  openDashboard: string;
  signOut: string;
  trust: string;
  productItems: NavItemT[];
  solutionItems: NavItemT[];
  countryItems: NavItemT[];
}

export const NAV_STRINGS: Record<AppLocale, NavStrings> = {
  en: {
    product: "Product",
    solutions: "Solutions",
    countries: "Countries",
    integrations: "Integrations",
    pricing: "Pricing",
    about: "About",
    contact: "Contact",
    login: "Log in",
    signupFree: "Sign Up Free",
    openDashboard: "Open Dashboard",
    signOut: "Sign out",
    trust: "Free plan available · 15-day free trial · Zero-retention public validator",
    productItems: [
      { label: "Features Overview", desc: "End-to-end e-invoicing workspace" },
      { label: "Free Dual Validator", desc: "Zero-retention ZUGFeRD, Factur-X & XRechnung check" },
      { label: "Format Finder", desc: "Find the right EU format for any customer" },
      { label: "Security & Trust", desc: "Encryption, audit chain & privacy controls" },
      { label: "API Documentation", desc: "REST API, webhooks & TypeScript SDK" },
      { label: "EN 16931 Error Reference", desc: "45+ plain-language validation rule guides" },
    ],
    solutionItems: [
      { label: "Small Businesses", desc: "Simple daily invoicing & EU readiness" },
      { label: "Finance Teams", desc: "Approvals, AR/AP, and audit visibility" },
      { label: "Accountants & Advisors", desc: "Clean DATEV/FEC handoffs & delegated access" },
      { label: "Partners & Developers", desc: "ERP, Peppol & compliance connectivity" },
    ],
    countryItems: [
      { label: "Germany", desc: "XRechnung 3.0.2 & ZUGFeRD 2.3" },
      { label: "Belgium", desc: "Peppol BIS Billing 3.0 (B2B Live)" },
      { label: "France", desc: "Factur-X 1.07 & Approved Platforms" },
      { label: "Poland", desc: "KSeF FA(3) & UPO Tracking" },
      { label: "All 13 European Markets →", desc: "Full compliance scope & status matrix" },
    ],
  },
  de: {
    product: "Produkt",
    solutions: "Lösungen",
    countries: "Länder",
    integrations: "Integrationen",
    pricing: "Preise",
    about: "Über uns",
    contact: "Kontakt",
    login: "Anmelden",
    signupFree: "Kostenlos starten",
    openDashboard: "Dashboard öffnen",
    signOut: "Abmelden",
    trust: "Kostenloser Tarif verfügbar · 15 Tage kostenlos testen · Validator ohne Datenspeicherung",
    productItems: [
      { label: "Funktionsübersicht", desc: "Durchgängiger E-Rechnungs-Workspace" },
      { label: "Kostenloser Dual-Validator", desc: "ZUGFeRD, Factur-X & XRechnung ohne Speicherung prüfen" },
      { label: "Format-Finder", desc: "Das richtige EU-Format für jeden Kunden" },
      { label: "Sicherheit & Vertrauen", desc: "Verschlüsselung, Audit-Kette & Datenschutz" },
      { label: "API-Dokumentation", desc: "REST-API, Webhooks & TypeScript-SDK" },
      { label: "EN-16931-Fehlerreferenz", desc: "45+ verständliche Validierungsregeln" },
    ],
    solutionItems: [
      { label: "Kleinunternehmen", desc: "Einfache tägliche Rechnungsstellung & EU-Bereitschaft" },
      { label: "Finanzteams", desc: "Freigaben, Debitoren/Kreditoren & Audit-Transparenz" },
      { label: "Steuerberater & Berater", desc: "Saubere DATEV/FEC-Übergaben & delegierter Zugriff" },
      { label: "Partner & Entwickler", desc: "ERP-, Peppol- & Compliance-Anbindung" },
    ],
    countryItems: [
      { label: "Deutschland", desc: "XRechnung 3.0.2 & ZUGFeRD 2.3" },
      { label: "Belgien", desc: "Peppol BIS Billing 3.0 (B2B live)" },
      { label: "Frankreich", desc: "Factur-X 1.07 & zugelassene Plattformen" },
      { label: "Polen", desc: "KSeF FA(3) & UPO-Verfolgung" },
      { label: "Alle 13 europäischen Märkte →", desc: "Vollständiger Compliance-Umfang & Statusmatrix" },
    ],
  },
  fr: {
    product: "Produit",
    solutions: "Solutions",
    countries: "Pays",
    integrations: "Intégrations",
    pricing: "Tarifs",
    about: "À propos",
    contact: "Contact",
    login: "Connexion",
    signupFree: "Inscription gratuite",
    openDashboard: "Ouvrir le tableau de bord",
    signOut: "Déconnexion",
    trust: "Offre gratuite disponible · Essai gratuit de 15 jours · Validateur public sans conservation",
    productItems: [
      { label: "Aperçu des fonctionnalités", desc: "Espace de facturation électronique de bout en bout" },
      { label: "Validateur double gratuit", desc: "Vérifiez ZUGFeRD, Factur-X & XRechnung sans conservation" },
      { label: "Recherche de format", desc: "Trouvez le bon format UE pour chaque client" },
      { label: "Sécurité & confiance", desc: "Chiffrement, chaîne d'audit & confidentialité" },
      { label: "Documentation API", desc: "API REST, webhooks & SDK TypeScript" },
      { label: "Référence des erreurs EN 16931", desc: "45+ guides de règles de validation clairs" },
    ],
    solutionItems: [
      { label: "Petites entreprises", desc: "Facturation quotidienne simple & conformité UE" },
      { label: "Équipes financières", desc: "Approbations, clients/fournisseurs & visibilité d'audit" },
      { label: "Comptables & conseillers", desc: "Transferts DATEV/FEC propres & accès délégué" },
      { label: "Partenaires & développeurs", desc: "Connectivité ERP, Peppol & conformité" },
    ],
    countryItems: [
      { label: "Allemagne", desc: "XRechnung 3.0.2 & ZUGFeRD 2.3" },
      { label: "Belgique", desc: "Peppol BIS Billing 3.0 (B2B en direct)" },
      { label: "France", desc: "Factur-X 1.07 & plateformes agréées" },
      { label: "Pologne", desc: "KSeF FA(3) & suivi UPO" },
      { label: "Les 13 marchés européens →", desc: "Périmètre de conformité complet & matrice de statut" },
    ],
  },
};

// ── Public footer translations ──
export interface FooterStrings {
  tagline: string;
  disclaimer: string;
  productHeading: string;
  productLinks: string[];
  solutionsHeading: string;
  solutionsLinks: string[];
  legalHeading: string;
  legalLinks: string[];
  cookieSettings: string;
  copyright: string; // %YEAR% is replaced at render time
  relatedEntity: string;
}

export const FOOTER_STRINGS: Record<AppLocale, FooterStrings> = {
  en: {
    tagline:
      "Subscription-based European e-invoicing and financial workflow software. Built for EN 16931, ZUGFeRD 2.3, Factur-X 1.07, XRechnung 3.0.2, Peppol BIS 3.0, and structured audit archiving.",
    disclaimer:
      "NormInvoice is commercial software and does not replace advice from a qualified tax advisor or lawyer.",
    productHeading: "Product",
    productLinks: [
      "Features Overview",
      "Countries & Standards",
      "Integrations",
      "Pricing",
      "Security & Trust",
      "Format Finder",
      "API Docs",
      "EN 16931 Error Guide",
    ],
    solutionsHeading: "Solutions & Company",
    solutionsLinks: [
      "For Small Businesses",
      "For Finance Teams",
      "For Accountants",
      "About NormInvoice",
      "Partners & Developers",
      "Help Center",
      "FAQ",
      "Contact Us",
    ],
    legalHeading: "Legal & Policies",
    legalLinks: [
      "Legal Notice",
      "Impressum (DE)",
      "Terms of Service",
      "Billing Policy",
      "Refund Policy",
      "Privacy Policy",
      "Cookie Policy",
      "DPA (GDPR)",
      "Subprocessors",
      "Acceptable Use",
      "Availability",
      "Data Retention",
      "AI Disclosure",
      "Accessibility",
      "Third-Party Terms",
      "Complaints",
      "IP & Brand",
      "Trust Center",
    ],
    cookieSettings: "Cookie Settings",
    copyright:
      "© %YEAR% NormInvoice — Product of Trend&Brand. All rights reserved. Proposed contracting entity: Trend&Brand LLC (Wyoming, USA).",
    relatedEntity: "Related group entity: TREND & BRAND (PRIVATE) LIMITED (Pakistan).",
  },
  de: {
    tagline:
      "Abonnementbasierte europäische E-Rechnungs- und Finanzworkflow-Software. Entwickelt für EN 16931, ZUGFeRD 2.3, Factur-X 1.07, XRechnung 3.0.2, Peppol BIS 3.0 und revisionssichere Archivierung.",
    disclaimer:
      "NormInvoice ist kommerzielle Software und ersetzt keine Beratung durch einen qualifizierten Steuerberater oder Rechtsanwalt.",
    productHeading: "Produkt",
    productLinks: [
      "Funktionsübersicht",
      "Länder & Standards",
      "Integrationen",
      "Preise",
      "Sicherheit & Vertrauen",
      "Format-Finder",
      "API-Doku",
      "EN-16931-Fehlerhilfe",
    ],
    solutionsHeading: "Lösungen & Unternehmen",
    solutionsLinks: [
      "Für Kleinunternehmen",
      "Für Finanzteams",
      "Für Steuerberater",
      "Über NormInvoice",
      "Partner & Entwickler",
      "Hilfecenter",
      "FAQ",
      "Kontakt",
    ],
    legalHeading: "Rechtliches & Richtlinien",
    legalLinks: [
      "Rechtliche Hinweise",
      "Impressum (DE)",
      "AGB",
      "Abrechnungsrichtlinie",
      "Widerruf & Erstattung",
      "Datenschutz",
      "Cookie-Richtlinie",
      "AVV (DSGVO)",
      "Unterauftragsverarbeiter",
      "Nutzungsbedingungen",
      "Verfügbarkeit",
      "Datenaufbewahrung",
      "KI-Transparenz",
      "Barrierefreiheit",
      "Drittanbieter-Bedingungen",
      "Beschwerden",
      "Geistiges Eigentum & Marke",
      "Trust-Center",
    ],
    cookieSettings: "Cookie-Einstellungen",
    copyright:
      "© %YEAR% NormInvoice — ein Produkt von Trend&Brand. Alle Rechte vorbehalten. Vorgesehene Vertragspartei: Trend&Brand LLC (Wyoming, USA).",
    relatedEntity: "Verbundenes Konzernunternehmen: TREND & BRAND (PRIVATE) LIMITED (Pakistan).",
  },
  fr: {
    tagline:
      "Logiciel européen de facturation électronique et de flux financiers par abonnement. Conçu pour EN 16931, ZUGFeRD 2.3, Factur-X 1.07, XRechnung 3.0.2, Peppol BIS 3.0 et l'archivage à valeur probante.",
    disclaimer:
      "NormInvoice est un logiciel commercial et ne remplace pas les conseils d'un expert-comptable ou d'un avocat qualifié.",
    productHeading: "Produit",
    productLinks: [
      "Aperçu des fonctionnalités",
      "Pays & normes",
      "Intégrations",
      "Tarifs",
      "Sécurité & confiance",
      "Recherche de format",
      "Docs API",
      "Guide des erreurs EN 16931",
    ],
    solutionsHeading: "Solutions & entreprise",
    solutionsLinks: [
      "Pour les petites entreprises",
      "Pour les équipes financières",
      "Pour les experts-comptables",
      "À propos de NormInvoice",
      "Partenaires & développeurs",
      "Centre d'aide",
      "FAQ",
      "Nous contacter",
    ],
    legalHeading: "Mentions légales & politiques",
    legalLinks: [
      "Mentions légales",
      "Impressum (DE)",
      "Conditions d'utilisation",
      "Politique de facturation",
      "Annulation & remboursement",
      "Politique de confidentialité",
      "Politique relative aux cookies",
      "DPA (RGPD)",
      "Sous-traitants",
      "Utilisation acceptable",
      "Disponibilité",
      "Conservation des données",
      "Transparence IA",
      "Accessibilité",
      "Conditions des tiers",
      "Réclamations",
      "PI & marque",
      "Centre de confiance",
    ],
    cookieSettings: "Paramètres des cookies",
    copyright:
      "© %YEAR% NormInvoice — un produit de Trend&Brand. Tous droits réservés. Entité contractante proposée : Trend&Brand LLC (Wyoming, USA).",
    relatedEntity: "Entité de groupe liée : TREND & BRAND (PRIVATE) LIMITED (Pakistan).",
  },
};

// ── Homepage body translations ──
export interface HomeStrings {
  heroBadge: string;
  heroTitleA: string;
  heroTitleB: string;
  heroSubtitle: string;
  ctaSignup: string;
  ctaTrial: string;
  ctaExplore: string;
  trust: string[];
  valEyebrow: string;
  valTitle: string;
  valSubtitle: string;
  valFormatLink: string;
  lifeEyebrow: string;
  lifeTitle: string;
  lifeSubtitle: string;
  lifeSteps: Array<{ title: string; text: string }>;
  cEyebrow: string;
  cTitle: string;
  cSubtitle: string;
  cViewAll: string;
  badgeAvailable: string;
  badgePartner: string;
  badgePlanned: string;
  solEyebrow: string;
  solTitle: string;
  solCards: Array<{ title: string; text: string }>;
  secBadge: string;
  secTitle: string;
  secSubtitle: string;
  secBullets: string[];
  secBtnSecurity: string;
  secBtnIntegrations: string;
  secBtnDocs: string;
  faqTitle: string;
  faqSubtitle: string;
  faqReadAll: string;
  faqs: Array<{ q: string; a: string }>;
}

export const HOME_STRINGS: Record<AppLocale, HomeStrings> = {
  en: {
    heroBadge: "NormInvoice — Product of Trend&Brand · Free plan + 15-day free trial",
    heroTitleA: "Stay Compliant Across Europe.",
    heroTitleB: "Automate Your E-Invoicing.",
    heroSubtitle:
      "Create, validate, send, receive, and archive EN 16931 electronic invoices (ZUGFeRD 2.3, Factur-X 1.07, XRechnung 3.0.2 & Peppol BIS 3.0) in one clear, multi-tenant SaaS workspace.",
    ctaSignup: "Sign Up Free",
    ctaTrial: "Start 15-Day Free Trial",
    ctaExplore: "Explore the Platform",
    trust: ["Free plan available (€0/mo)", "15-day trial · No credit card required", "Starter plan €12/month"],
    valEyebrow: "Try Immediately · No Account Required",
    valTitle: "Zero-Retention Dual E-Invoice Validator & Viewer",
    valSubtitle:
      "Drop any ZUGFeRD 2.3, Factur-X 1.07, or XRechnung 3.0.2 XML/PDF — inspected strictly in memory and wiped immediately after returning your report.",
    valFormatLink: "Need help choosing a format? Format Finder →",
    lifeEyebrow: "One Workspace, Complete Lifecycle",
    lifeTitle: "E-Invoicing Without the Operational Complexity",
    lifeSubtitle:
      "Built around one shared canonical EN 16931 engine with country-aware rules — so outgoing invoices, incoming supplier bills, payments, and audit logs stay cleanly synchronized.",
    lifeSteps: [
      { title: "Create", text: "Build structured invoices with saved customers, product rates, tax rules, credit notes, and recurring schedules." },
      { title: "Validate", text: "Run deterministic EN 16931, ZUGFeRD 2.3, Factur-X 1.07 & XRechnung checks with plain-language diagnostics before sending." },
      { title: "Exchange", text: "Deliver hybrid PDF/A-3b + XML documents through email, webhook bridges, or configured network partners." },
      { title: "Track & Archive", text: "Keep validation, delivery, payment, and GoBD SHA-256 hash-chained archival statuses strictly distinct and auditable." },
      { title: "Collaborate", text: "Review incoming supplier bills, approve exceptions, and export clean DATEV EXTF or French FEC ledgers for your accountant." },
    ],
    cEyebrow: "13 European Markets · Honest Status Labels",
    cTitle: "Country-Aware Rules, Never Overpromised",
    cSubtitle:
      "Every market clearly distinguishes what is live today in the core workspace versus partner-operated gateways or planned roadmap modules.",
    cViewAll: "View All 13 Countries",
    badgeAvailable: "Available",
    badgePartner: "Partner-Operated",
    badgePlanned: "Planned",
    solEyebrow: "Built for Every Finance Role",
    solTitle: "Tailored Workflows for Growing Teams",
    solCards: [
      { title: "Small Businesses & Solo Founders", text: "Create EN 16931 invoices in minutes, manage customers & products, and keep track of paid vs. overdue bills." },
      { title: "Finance & Operations Teams", text: "Combine outgoing billing, incoming supplier approvals, duplicate checks, partial payments, and automation rules." },
      { title: "Accountants & Tax Advisors", text: "Consent-gated multi-client portal with 1-click DATEV EXTF, French FEC, GoBD audit dossiers, and hash-chain proofs." },
      { title: "Developers & Integration Partners", text: "Signed Stripe & WooCommerce webhooks, Bearer API keys, REST validation API, and zero-dependency TypeScript SDK." },
    ],
    secBadge: "Security, Privacy & Honest Architecture",
    secTitle: "Engineered for Real Audits — Not Marketing Buzzwords",
    secSubtitle:
      "We publish only security and compliance controls actually implemented in code — never fabricated ISO badges, fake customer logos, or unverified uptime promises.",
    secBullets: [
      "Strict multi-tenant organization isolation on every database query and API endpoint.",
      "Per-user random-salt scrypt password hashing, HMAC-SHA256 sessions & AES-256-GCM webhook secret encryption.",
      "Tamper-evident SHA-256 hash-chained GoBD audit log with one-click chain verification.",
      "Self-hosted web fonts, XXE/DTD XML attack rejection, CSRF origin blocking & OWASP CSP headers.",
      "Signed Stripe & WooCommerce bridges plus WordPress HPOS-compatible WooCommerce plugin.",
    ],
    secBtnSecurity: "Security & Trust Details",
    secBtnIntegrations: "Explore Integrations",
    secBtnDocs: "API Docs",
    faqTitle: "Frequently Asked Questions",
    faqSubtitle: "Straight answers on plans, country support, and compliance boundaries.",
    faqReadAll: "Read all FAQs →",
    faqs: [
      { q: "Is NormInvoice free to try?", a: "Yes. You can use our zero-retention public validator without an account, sign up on the ongoing Free plan ($0/month), or evaluate the full platform with a real 15-day free trial — no credit card required." },
      { q: "Does a passed validation guarantee tax-authority acceptance?", a: "No. Validation checks evaluate your invoice against supported technical standards (EN 16931, BR-DE-*, BR-FR-*). Legal tax treatment and external gateway acceptance depend on your transaction and recipient." },
      { q: "Which European countries are currently supported?", a: "Core EN 16931 workflows (Germany ZUGFeRD/XRechnung, France Factur-X, Belgium/Netherlands/Austria Peppol BIS 3.0) are live in the workspace, while national clearance gateways (KSeF, SdI, PDP, RO e-Factura) are transparently labeled as Partner-Operated or Planned." },
      { q: "Can I cancel my paid subscription online?", a: "Yes. Workspace owners can switch plans or cancel upcoming renewal directly in Settings > Billing at any time, with zero hidden fees." },
    ],
  },
  de: {
    heroBadge: "NormInvoice — ein Produkt von Trend&Brand · Kostenloser Tarif + 15 Tage gratis testen",
    heroTitleA: "Europaweit rechtskonform bleiben.",
    heroTitleB: "E-Rechnungen automatisieren.",
    heroSubtitle:
      "Erstellen, prüfen, senden, empfangen und archivieren Sie EN-16931-E-Rechnungen (ZUGFeRD 2.3, Factur-X 1.07, XRechnung 3.0.2 & Peppol BIS 3.0) in einem übersichtlichen, mandantenfähigen SaaS-Workspace.",
    ctaSignup: "Kostenlos starten",
    ctaTrial: "15 Tage gratis testen",
    ctaExplore: "Plattform entdecken",
    trust: ["Kostenloser Tarif (0 €/Mon.)", "15-Tage-Test · Keine Kreditkarte nötig", "Starter-Tarif 12 €/Monat"],
    valEyebrow: "Sofort testen · Kein Konto erforderlich",
    valTitle: "Dual-Validator & Viewer ohne Datenspeicherung",
    valSubtitle:
      "Legen Sie eine beliebige ZUGFeRD-2.3-, Factur-X-1.07- oder XRechnung-3.0.2-Datei (XML/PDF) ab — die Prüfung erfolgt ausschließlich im Arbeitsspeicher und wird sofort nach dem Bericht verworfen.",
    valFormatLink: "Unsicher beim Format? Zum Format-Finder →",
    lifeEyebrow: "Ein Workspace, der komplette Lebenszyklus",
    lifeTitle: "E-Rechnung ohne operativen Mehraufwand",
    lifeSubtitle:
      "Aufgebaut auf einer gemeinsamen kanonischen EN-16931-Engine mit länderspezifischen Regeln — so bleiben ausgehende Rechnungen, eingehende Lieferantenbelege, Zahlungen und Audit-Logs sauber synchronisiert.",
    lifeSteps: [
      { title: "Erstellen", text: "Strukturierte Rechnungen mit gespeicherten Kunden, Produktpreisen, Steuerregeln, Gutschriften und wiederkehrenden Zeitplänen anlegen." },
      { title: "Prüfen", text: "Deterministische EN-16931-, ZUGFeRD-2.3-, Factur-X-1.07- & XRechnung-Prüfungen mit verständlichen Diagnosen vor dem Versand." },
      { title: "Austauschen", text: "Hybride PDF/A-3b- + XML-Dokumente per E-Mail, Webhook-Bridges oder konfigurierten Netzwerkpartnern zustellen." },
      { title: "Verfolgen & Archivieren", text: "Prüf-, Zustell-, Zahlungs- und GoBD-SHA-256-hashverkettete Archivstatus strikt getrennt und revisionssicher halten." },
      { title: "Zusammenarbeiten", text: "Eingehende Lieferantenrechnungen prüfen, Ausnahmen freigeben und saubere DATEV-EXTF- oder FEC-Dateien für Ihren Steuerberater exportieren." },
    ],
    cEyebrow: "13 europäische Märkte · Ehrliche Statuskennzeichnung",
    cTitle: "Länderspezifische Regeln, nie zu viel versprochen",
    cSubtitle:
      "Jeder Markt unterscheidet klar, was im Kern-Workspace heute live ist, von partnerbetriebenen Gateways oder geplanten Roadmap-Modulen.",
    cViewAll: "Alle 13 Länder ansehen",
    badgeAvailable: "Verfügbar",
    badgePartner: "Partnerbetrieben",
    badgePlanned: "Geplant",
    solEyebrow: "Für jede Finanzrolle gebaut",
    solTitle: "Maßgeschneiderte Workflows für wachsende Teams",
    solCards: [
      { title: "Kleinunternehmen & Solo-Gründer", text: "EN-16931-Rechnungen in Minuten erstellen, Kunden & Produkte verwalten und bezahlte vs. überfällige Belege im Blick behalten." },
      { title: "Finanz- & Operations-Teams", text: "Ausgehende Abrechnung, eingehende Lieferantenfreigaben, Dublettenprüfung, Teilzahlungen und Automatisierungsregeln kombinieren." },
      { title: "Steuerberater & Berater", text: "Einwilligungsgesteuertes Mehrmandanten-Portal mit 1-Klick-DATEV-EXTF, FEC, GoBD-Audit-Dossiers und Hash-Ketten-Nachweisen." },
      { title: "Entwickler & Integrationspartner", text: "Signierte Stripe- & WooCommerce-Webhooks, Bearer-API-Keys, REST-Prüf-API und abhängigkeitsfreies TypeScript-SDK." },
    ],
    secBadge: "Sicherheit, Datenschutz & ehrliche Architektur",
    secTitle: "Für echte Betriebsprüfungen gebaut — keine Marketing-Floskeln",
    secSubtitle:
      "Wir veröffentlichen nur Sicherheits- und Compliance-Kontrollen, die tatsächlich im Code umgesetzt sind — keine erfundenen ISO-Siegel, Fake-Kundenlogos oder unbelegten Verfügbarkeitsversprechen.",
    secBullets: [
      "Strikte mandantengetrennte Isolierung bei jeder Datenbankabfrage und jedem API-Endpunkt.",
      "Scrypt-Passwort-Hashing mit zufälligem Salt pro Nutzer, HMAC-SHA256-Sessions & AES-256-GCM-Verschlüsselung der Webhook-Secrets.",
      "Manipulationssicheres SHA-256-hashverkettetes GoBD-Audit-Log mit 1-Klick-Kettenprüfung.",
      "Selbstgehostete Web-Fonts, Abwehr von XXE-/DTD-XML-Angriffen, CSRF-Origin-Blockierung & OWASP-CSP-Header.",
      "Signierte Stripe- & WooCommerce-Bridges plus WordPress-HPOS-kompatibles WooCommerce-Plugin.",
    ],
    secBtnSecurity: "Sicherheit & Vertrauen im Detail",
    secBtnIntegrations: "Integrationen entdecken",
    secBtnDocs: "API-Doku",
    faqTitle: "Häufig gestellte Fragen",
    faqSubtitle: "Klare Antworten zu Tarifen, Länderunterstützung und Compliance-Grenzen.",
    faqReadAll: "Alle FAQs lesen →",
    faqs: [
      { q: "Kann ich NormInvoice kostenlos testen?", a: "Ja. Nutzen Sie den öffentlichen Validator ohne Datenspeicherung und ohne Konto, registrieren Sie sich im dauerhaften Free-Tarif (0 $/Monat) oder testen Sie die komplette Plattform mit einem echten 15-tägigen Gratis-Test — ohne Kreditkarte." },
      { q: "Garantiert eine bestandene Prüfung die Anerkennung durch die Finanzbehörde?", a: "Nein. Die Prüfungen bewerten Ihre Rechnung anhand unterstützter technischer Standards (EN 16931, BR-DE-*, BR-FR-*). Die steuerliche Behandlung und die Annahme durch externe Gateways hängen von Ihrer Transaktion und dem Empfänger ab." },
      { q: "Welche europäischen Länder werden derzeit unterstützt?", a: "Kern-EN-16931-Workflows (Deutschland ZUGFeRD/XRechnung, Frankreich Factur-X, Belgien/Niederlande/Österreich Peppol BIS 3.0) sind im Workspace live, während nationale Clearing-Gateways (KSeF, SdI, PDP, RO e-Factura) transparent als partnerbetrieben oder geplant gekennzeichnet sind." },
      { q: "Kann ich mein kostenpflichtiges Abo online kündigen?", a: "Ja. Workspace-Inhaber können Tarife jederzeit direkt unter Einstellungen > Abrechnung wechseln oder die nächste Verlängerung kündigen — ohne versteckte Gebühren." },
    ],
  },
  fr: {
    heroBadge: "NormInvoice — un produit de Trend&Brand · Offre gratuite + essai gratuit de 15 jours",
    heroTitleA: "Restez conforme dans toute l'Europe.",
    heroTitleB: "Automatisez votre facturation électronique.",
    heroSubtitle:
      "Créez, validez, envoyez, recevez et archivez vos factures électroniques EN 16931 (ZUGFeRD 2.3, Factur-X 1.07, XRechnung 3.0.2 & Peppol BIS 3.0) dans un espace SaaS clair et multi-locataire.",
    ctaSignup: "Inscription gratuite",
    ctaTrial: "Démarrer l'essai de 15 jours",
    ctaExplore: "Découvrir la plateforme",
    trust: ["Offre gratuite disponible (0 €/mois)", "Essai de 15 jours · Sans carte bancaire", "Offre Starter 12 €/mois"],
    valEyebrow: "Essai immédiat · Sans compte requis",
    valTitle: "Validateur et visionneuse double sans conservation",
    valSubtitle:
      "Déposez n'importe quel fichier ZUGFeRD 2.3, Factur-X 1.07 ou XRechnung 3.0.2 (XML/PDF) — analysé strictement en mémoire et effacé immédiatement après le rapport.",
    valFormatLink: "Besoin d'aide pour choisir un format ? Recherche de format →",
    lifeEyebrow: "Un espace, un cycle de vie complet",
    lifeTitle: "La facturation électronique sans la complexité opérationnelle",
    lifeSubtitle:
      "Construit autour d'un moteur canonique EN 16931 partagé avec des règles par pays — vos factures émises, factures fournisseurs reçues, paiements et journaux d'audit restent parfaitement synchronisés.",
    lifeSteps: [
      { title: "Créer", text: "Composez des factures structurées avec clients enregistrés, tarifs produits, règles de TVA, avoirs et échéanciers récurrents." },
      { title: "Valider", text: "Lancez des contrôles déterministes EN 16931, ZUGFeRD 2.3, Factur-X 1.07 & XRechnung avec des diagnostics clairs avant l'envoi." },
      { title: "Échanger", text: "Transmettez des documents hybrides PDF/A-3b + XML par e-mail, passerelles webhook ou partenaires réseau configurés." },
      { title: "Suivre & archiver", text: "Gardez les statuts de validation, livraison, paiement et archivage GoBD chaîné SHA-256 strictement distincts et auditables." },
      { title: "Collaborer", text: "Examinez les factures fournisseurs, approuvez les exceptions et exportez des fichiers FEC (FR) ou DATEV propres pour votre comptable." },
    ],
    cEyebrow: "13 marchés européens · Statuts honnêtes",
    cTitle: "Des règles par pays, sans surpromesse",
    cSubtitle:
      "Chaque marché distingue clairement ce qui est actif aujourd'hui dans l'espace principal des passerelles opérées par des partenaires ou des modules prévus.",
    cViewAll: "Voir les 13 pays",
    badgeAvailable: "Disponible",
    badgePartner: "Opéré par un partenaire",
    badgePlanned: "Prévu",
    solEyebrow: "Conçu pour chaque rôle financier",
    solTitle: "Des flux sur mesure pour les équipes en croissance",
    solCards: [
      { title: "Petites entreprises & fondateurs solo", text: "Créez des factures EN 16931 en quelques minutes, gérez clients & produits et suivez les factures payées ou en retard." },
      { title: "Équipes finance & opérations", text: "Combinez facturation émise, approbations fournisseurs, détection de doublons, paiements partiels et règles d'automatisation." },
      { title: "Experts-comptables & conseillers", text: "Portail multi-clients avec consentement, export DATEV EXTF, FEC, dossiers d'audit GoBD et preuves de chaîne de hachage en 1 clic." },
      { title: "Développeurs & partenaires d'intégration", text: "Webhooks Stripe & WooCommerce signés, clés API Bearer, API de validation REST et SDK TypeScript sans dépendance." },
    ],
    secBadge: "Sécurité, confidentialité & architecture honnête",
    secTitle: "Conçu pour de vrais audits — pas pour des slogans marketing",
    secSubtitle:
      "Nous publions uniquement les contrôles de sécurité et de conformité réellement implémentés dans le code — jamais de faux badges ISO, de faux logos clients ni de promesses de disponibilité non vérifiées.",
    secBullets: [
      "Isolation multi-locataire stricte sur chaque requête base de données et chaque endpoint API.",
      "Hachage de mot de passe scrypt avec sel aléatoire par utilisateur, sessions HMAC-SHA256 & chiffrement AES-256-GCM des secrets webhook.",
      "Journal d'audit GoBD chaîné SHA-256 infalsifiable avec vérification de chaîne en un clic.",
      "Polices web auto-hébergées, rejet des attaques XML XXE/DTD, blocage d'origine CSRF & en-têtes CSP OWASP.",
      "Passerelles Stripe & WooCommerce signées plus plugin WooCommerce compatible WordPress HPOS.",
    ],
    secBtnSecurity: "Détails sécurité & confiance",
    secBtnIntegrations: "Découvrir les intégrations",
    secBtnDocs: "Docs API",
    faqTitle: "Questions fréquentes",
    faqSubtitle: "Des réponses claires sur les offres, les pays pris en charge et les limites de conformité.",
    faqReadAll: "Lire toutes les FAQ →",
    faqs: [
      { q: "Puis-je essayer NormInvoice gratuitement ?", a: "Oui. Utilisez notre validateur public sans conservation ni compte, inscrivez-vous à l'offre Free permanente (0 $/mois) ou évaluez la plateforme complète avec un véritable essai gratuit de 15 jours — sans carte bancaire." },
      { q: "Une validation réussie garantit-elle l'acceptation par l'administration fiscale ?", a: "Non. Les contrôles évaluent votre facture au regard des normes techniques prises en charge (EN 16931, BR-DE-*, BR-FR-*). Le traitement fiscal légal et l'acceptation par les passerelles externes dépendent de votre transaction et du destinataire." },
      { q: "Quels pays européens sont actuellement pris en charge ?", a: "Les flux EN 16931 de base (Allemagne ZUGFeRD/XRechnung, France Factur-X, Belgique/Pays-Bas/Autriche Peppol BIS 3.0) sont actifs dans l'espace, tandis que les passerelles de clearance nationales (KSeF, SdI, PDP, RO e-Factura) sont clairement étiquetées comme opérées par un partenaire ou prévues." },
      { q: "Puis-je annuler mon abonnement payant en ligne ?", a: "Oui. Les propriétaires d'espace peuvent changer d'offre ou annuler le renouvellement à venir directement dans Paramètres > Facturation à tout moment, sans frais cachés." },
    ],
  },
};

// ── Authenticated app shell (sidebar + topbar) translations ──
export interface AppStrings {
  search: string;
  copilot: string;
  navDashboard: string;
  navInvoices: string;
  navAllInvoices: string;
  navCreateInvoice: string;
  navRecurring: string;
  navInbox: string;
  navBatch: string;
  navCustomers: string;
  navProducts: string;
  navPayments: string;
  navReports: string;
  navAnalytics: string;
  navExports: string;
  navCompliance: string;
  navAutomations: string;
  navAccountant: string;
  navSupportAccess: string;
  navSettings: string;
  navSuperAdmin: string;
  upgradeTo: string;
  upgradeBullets: string[];
  upgradeNow: string;
  planSuffix: string;
  finalizedThisMonth: string;
  hashChained: string;
  loadingWorkspace: string;
  signOut: string;
  welcomeBack: (name: string) => string;
  orgSubtitle: string;
  freeTrialActive: string;
  daysLeftShort: (n: number) => string;
  upgradeToSolo: string;
  workspaceActivity: string;
  itemsCount: (n: number) => string;
  allClear: string;
  helpCenter: string;
  menuWorkspaceSettings: string;
  menuPlanBilling: string;
  menuSuperAdmin: string;
  planName: (tier: string) => string;
  suspendedBanner: string;
  suspendedCta: string;
  trialEndingBanner: (days: number) => string;
  trialEndingCta: string;
}

export const APP_STRINGS: Record<AppLocale, AppStrings> = {
  en: {
    search: "Search…",
    copilot: "Compliance Copilot",
    navDashboard: "Dashboard",
    navInvoices: "Invoices",
    navAllInvoices: "All Invoices",
    navCreateInvoice: "Create Invoice",
    navRecurring: "Recurring Invoices",
    navInbox: "Incoming Inbox",
    navBatch: "Batch CSV",
    navCustomers: "Customers",
    navProducts: "Products & Services",
    navPayments: "Payments",
    navReports: "Reports",
    navAnalytics: "Analytics & VAT",
    navExports: "Exports & GoBD Audit",
    navCompliance: "Compliance (13 EU)",
    navAutomations: "Automations",
    navAccountant: "Accountant Portal",
    navSupportAccess: "Support Access",
    navSettings: "Settings",
    navSuperAdmin: "Super Admin",
    upgradeTo: "Upgrade to",
    upgradeBullets: ["150 e-invoices / month", "Recurring & DATEV / FEC", "€29/month · Cancel anytime"],
    upgradeNow: "Upgrade Now",
    planSuffix: "plan",
    finalizedThisMonth: "Finalized e-invoices this month",
    hashChained: "GoBD SHA-256 hash-chained",
    loadingWorkspace: "Loading secure workspace…",
    signOut: "Sign out",
    welcomeBack: (name) => `Welcome back, ${name}`,
    orgSubtitle: "Here's what's happening with your business today.",
    freeTrialActive: "Free Trial Active",
    daysLeftShort: (n) => `${n} day${n === 1 ? "" : "s"} left`,
    upgradeToSolo: "Upgrade to Solo",
    workspaceActivity: "Workspace Activity",
    itemsCount: (n) => `${n} items`,
    allClear: "All clear — no pending alerts.",
    helpCenter: "Help Center",
    menuWorkspaceSettings: "Workspace Settings",
    menuPlanBilling: "Plan & Billing",
    menuSuperAdmin: "Super Admin Panel",
    planName: (tier) => (tier === "free" ? "Free" : tier.charAt(0).toUpperCase() + tier.slice(1)),
    suspendedBanner: "Your workspace is paused — your trial ended or a payment is overdue. Your data is safe; choose a plan to restore access.",
    suspendedCta: "Choose a plan →",
    trialEndingBanner: (days) => `Your trial ends in ${days} day${days === 1 ? "" : "s"}. Pick a plan to keep full access.`,
    trialEndingCta: "Choose your plan →",
  },
  de: {
    search: "Suchen…",
    copilot: "Compliance-Copilot",
    navDashboard: "Dashboard",
    navInvoices: "Rechnungen",
    navAllInvoices: "Alle Rechnungen",
    navCreateInvoice: "Rechnung erstellen",
    navRecurring: "Wiederkehrende Rechnungen",
    navInbox: "Eingangspostfach",
    navBatch: "CSV-Stapel",
    navCustomers: "Kunden",
    navProducts: "Produkte & Leistungen",
    navPayments: "Zahlungen",
    navReports: "Berichte",
    navAnalytics: "Analysen & USt.",
    navExports: "Exporte & GoBD-Audit",
    navCompliance: "Compliance (13 EU)",
    navAutomations: "Automatisierungen",
    navAccountant: "Steuerberater-Portal",
    navSupportAccess: "Support-Zugang",
    navSettings: "Einstellungen",
    navSuperAdmin: "Super-Admin",
    upgradeTo: "Upgrade auf",
    upgradeBullets: ["150 E-Rechnungen / Monat", "Wiederkehrend & DATEV / FEC", "29 €/Monat · jederzeit kündbar"],
    upgradeNow: "Jetzt upgraden",
    planSuffix: "Tarif",
    finalizedThisMonth: "Finalisierte E-Rechnungen diesen Monat",
    hashChained: "GoBD SHA-256-hashverkettet",
    loadingWorkspace: "Sicherer Workspace wird geladen…",
    signOut: "Abmelden",
    welcomeBack: (name) => `Willkommen zurück, ${name}`,
    orgSubtitle: "Das passiert heute in Ihrem Unternehmen.",
    freeTrialActive: "Testphase aktiv",
    daysLeftShort: (n) => `noch ${n} Tag${n === 1 ? "" : "e"}`,
    upgradeToSolo: "Upgrade auf Solo",
    workspaceActivity: "Workspace-Aktivität",
    itemsCount: (n) => `${n} Einträge`,
    allClear: "Alles erledigt — keine offenen Hinweise.",
    helpCenter: "Hilfecenter",
    menuWorkspaceSettings: "Workspace-Einstellungen",
    menuPlanBilling: "Tarif & Abrechnung",
    menuSuperAdmin: "Super-Admin-Panel",
    planName: (tier) => (tier === "free" ? "Free" : tier.charAt(0).toUpperCase() + tier.slice(1)),
    suspendedBanner: "Ihr Workspace ist pausiert — Ihre Testphase ist abgelaufen oder eine Zahlung ist überfällig. Ihre Daten sind sicher; wählen Sie einen Tarif, um den Zugriff wiederherzustellen.",
    suspendedCta: "Tarif wählen →",
    trialEndingBanner: (days) => `Ihre Testphase endet in ${days} Tag${days === 1 ? "" : "en"}. Wählen Sie einen Tarif, um den vollen Zugriff zu behalten.`,
    trialEndingCta: "Tarif wählen →",
  },
  fr: {
    search: "Rechercher…",
    copilot: "Copilote conformité",
    navDashboard: "Tableau de bord",
    navInvoices: "Factures",
    navAllInvoices: "Toutes les factures",
    navCreateInvoice: "Créer une facture",
    navRecurring: "Factures récurrentes",
    navInbox: "Boîte de réception",
    navBatch: "Lot CSV",
    navCustomers: "Clients",
    navProducts: "Produits & services",
    navPayments: "Paiements",
    navReports: "Rapports",
    navAnalytics: "Analyses & TVA",
    navExports: "Exports & audit GoBD",
    navCompliance: "Conformité (13 UE)",
    navAutomations: "Automatisations",
    navAccountant: "Portail comptable",
    navSupportAccess: "Accès support",
    navSettings: "Paramètres",
    navSuperAdmin: "Super Admin",
    upgradeTo: "Passer à",
    upgradeBullets: ["150 factures / mois", "Récurrent & DATEV / FEC", "29 €/mois · annulable à tout moment"],
    upgradeNow: "Mettre à niveau",
    planSuffix: "offre",
    finalizedThisMonth: "Factures finalisées ce mois-ci",
    hashChained: "GoBD chaîné SHA-256",
    loadingWorkspace: "Chargement de l'espace sécurisé…",
    signOut: "Déconnexion",
    welcomeBack: (name) => `Bon retour, ${name}`,
    orgSubtitle: "Voici ce qui se passe dans votre entreprise aujourd'hui.",
    freeTrialActive: "Essai gratuit actif",
    daysLeftShort: (n) => `${n} jour${n === 1 ? "" : "s"} restant${n === 1 ? "" : "s"}`,
    upgradeToSolo: "Passer à Solo",
    workspaceActivity: "Activité de l'espace",
    itemsCount: (n) => `${n} éléments`,
    allClear: "Tout est en ordre — aucune alerte en attente.",
    helpCenter: "Centre d'aide",
    menuWorkspaceSettings: "Paramètres de l'espace",
    menuPlanBilling: "Offre & facturation",
    menuSuperAdmin: "Panneau Super Admin",
    planName: (tier) => (tier === "free" ? "Free" : tier.charAt(0).toUpperCase() + tier.slice(1)),
    suspendedBanner: "Votre espace est suspendu — votre essai est terminé ou un paiement est en retard. Vos données sont en sécurité ; choisissez une offre pour rétablir l'accès.",
    suspendedCta: "Choisir une offre →",
    trialEndingBanner: (days) => `Votre essai se termine dans ${days} jour${days === 1 ? "" : "s"}. Choisissez une offre pour conserver un accès complet.`,
    trialEndingCta: "Choisir votre offre →",
  },
};

// ── Dashboard page translations ──
export interface DashboardStrings {
  kpiTotal: string;
  kpiSent: string;
  kpiPaid: string;
  kpiOverdue: string;
  kpiTotalHint: (money: string) => string;
  kpiSentHint: (drafts: number, customers: number) => string;
  kpiPaidHint: string;
  kpiOverdueDue: string;
  kpiOverdueClear: string;
  attentionTitle: (n: number) => string;
  attentionDesc: string;
  fixNow: string;
  trendTitle: string;
  trendDesc: string;
  tfLast: (days: number) => string;
  legendCreated: string;
  legendSent: string;
  legendPaid: string;
  statusTitle: string;
  statusDesc: string;
  statusPaid: string;
  statusSent: string;
  statusDraft: string;
  statusOverdue: string;
  statusActionRequired: string;
  invoicesWord: string;
  yourPlan: string;
  freeTrial: string;
  planWord: string;
  daysRemaining: (n: number) => string;
  invoicesUsed: (used: number, limit: number) => string;
  upToInvoices: (limit: number) => string;
  enGoBD: string;
  activeSub: string;
  noCard: string;
  manageSub: string;
  upgradeSoloPrice: string;
  recentTitle: string;
  recentDesc: string;
  viewAll: string;
  thInvoiceNo: string;
  thCustomer: string;
  thDate: string;
  thAmount: string;
  thStatus: string;
  thView: string;
  emptyTitle: string;
  emptyText: string;
  createFirst: string;
  quickActions: string;
  qaCreate: string;
  qaInbox: string;
  qaCustomer: string;
  qaProduct: string;
  getStarted: (done: number, total: number) => string;
  testIntegrations: string;
  testIntegrationsDesc: string;
  testStripe: string;
  testWoo: string;
  testShopify: string;
  toastOk: (provider: string, num: string, status: string) => string;
  toastFail: string;
  promoTitle: string;
  promoText: string;
  promoBullets: string[];
  promoCta: string;
}

export const DASHBOARD_STRINGS: Record<AppLocale, DashboardStrings> = {
  en: {
    kpiTotal: "Total Invoices",
    kpiSent: "Sent",
    kpiPaid: "Paid",
    kpiOverdue: "Overdue",
    kpiTotalHint: (money) => `${money} invoiced this mo.`,
    kpiSentHint: (drafts, customers) => `${drafts} draft · ${customers} customers`,
    kpiPaidHint: "Settled & recorded",
    kpiOverdueDue: "Past due date (BT-9)",
    kpiOverdueClear: "All receivables current",
    attentionTitle: (n) => `Invoices That Need Attention (${n})`,
    attentionDesc: "Halted before delivery due to missing mandatory EN 16931 / XRechnung fields. Open to fix in 1 click.",
    fixNow: "Fix now",
    trendTitle: "Invoice Trend",
    trendDesc: "Invoices created, sent, and paid over time.",
    tfLast: (days) => `Last ${days} Days`,
    legendCreated: "Created",
    legendSent: "Sent",
    legendPaid: "Paid",
    statusTitle: "Invoice Status",
    statusDesc: "Current live breakdown across your workspace.",
    statusPaid: "Paid",
    statusSent: "Sent",
    statusDraft: "Draft / Review",
    statusOverdue: "Overdue",
    statusActionRequired: "Action Required",
    invoicesWord: "Invoices",
    yourPlan: "Your Plan",
    freeTrial: "Free Trial",
    planWord: "Plan",
    daysRemaining: (n) => `${n} day${n === 1 ? "" : "s"} remaining`,
    invoicesUsed: (used, limit) => `${used} / ${limit} invoices used this mo.`,
    upToInvoices: (limit) => `Up to ${limit} invoices / month`,
    enGoBD: "EN 16931 & GoBD audit chain",
    activeSub: "Active subscription",
    noCard: "No credit card required",
    manageSub: "Manage Subscription",
    upgradeSoloPrice: "Upgrade to Solo — €29/month",
    recentTitle: "Recent Invoices",
    recentDesc: "Your latest outgoing e-invoices at a glance.",
    viewAll: "View All Invoices →",
    thInvoiceNo: "Invoice No.",
    thCustomer: "Customer",
    thDate: "Date",
    thAmount: "Amount",
    thStatus: "Status",
    thView: "View",
    emptyTitle: "No invoices yet",
    emptyText: "Create your first compliant ZUGFeRD, Factur-X, or XRechnung e-invoice in under a minute.",
    createFirst: "Create First Invoice",
    quickActions: "Quick Actions",
    qaCreate: "Create Invoice",
    qaInbox: "Incoming Inbox",
    qaCustomer: "Add Customer",
    qaProduct: "Add Product",
    getStarted: (done, total) => `Get Started (${done}/${total})`,
    testIntegrations: "Test Your Integrations",
    testIntegrationsDesc: "Sends a realistic event into your workspace only.",
    testStripe: "Test Stripe Invoice Event",
    testWoo: "Test WooCommerce Order",
    testShopify: "Test Shopify Order",
    toastOk: (provider, num, status) => `Test ${provider} event processed → ${num} (${status}).`,
    toastFail: "Simulation failed",
    promoTitle: "Need more power for your business?",
    promoText: "Upgrade to Solo (€29/month) and unlock 150 monthly invoices, recurring automation, incoming approvals, and accountant DATEV/FEC exports.",
    promoBullets: ["150 invoices / month", "Advanced VAT & AR reports", "Cancel renewal anytime"],
    promoCta: "Upgrade to Solo — €29/month",
  },
  de: {
    kpiTotal: "Rechnungen gesamt",
    kpiSent: "Versendet",
    kpiPaid: "Bezahlt",
    kpiOverdue: "Überfällig",
    kpiTotalHint: (money) => `${money} diesen Monat fakturiert`,
    kpiSentHint: (drafts, customers) => `${drafts} Entwurf · ${customers} Kunden`,
    kpiPaidHint: "Beglichen & erfasst",
    kpiOverdueDue: "Über Fälligkeitsdatum (BT-9)",
    kpiOverdueClear: "Alle Forderungen aktuell",
    attentionTitle: (n) => `Rechnungen, die Aufmerksamkeit brauchen (${n})`,
    attentionDesc: "Vor dem Versand gestoppt wegen fehlender Pflichtfelder (EN 16931 / XRechnung). Zum 1-Klick-Beheben öffnen.",
    fixNow: "Jetzt beheben",
    trendTitle: "Rechnungsverlauf",
    trendDesc: "Erstellte, versendete und bezahlte Rechnungen im Zeitverlauf.",
    tfLast: (days) => `Letzte ${days} Tage`,
    legendCreated: "Erstellt",
    legendSent: "Versendet",
    legendPaid: "Bezahlt",
    statusTitle: "Rechnungsstatus",
    statusDesc: "Aktuelle Live-Aufteilung in Ihrem Workspace.",
    statusPaid: "Bezahlt",
    statusSent: "Versendet",
    statusDraft: "Entwurf / Prüfung",
    statusOverdue: "Überfällig",
    statusActionRequired: "Aktion erforderlich",
    invoicesWord: "Rechnungen",
    yourPlan: "Ihr Tarif",
    freeTrial: "Kostenlose Testphase",
    planWord: "Tarif",
    daysRemaining: (n) => `noch ${n} Tag${n === 1 ? "" : "e"}`,
    invoicesUsed: (used, limit) => `${used} / ${limit} Rechnungen diesen Monat genutzt`,
    upToInvoices: (limit) => `Bis zu ${limit} Rechnungen / Monat`,
    enGoBD: "EN 16931 & GoBD-Audit-Kette",
    activeSub: "Aktives Abonnement",
    noCard: "Keine Kreditkarte erforderlich",
    manageSub: "Abonnement verwalten",
    upgradeSoloPrice: "Upgrade auf Solo — 39 $/Monat",
    recentTitle: "Letzte Rechnungen",
    recentDesc: "Ihre neuesten ausgehenden E-Rechnungen auf einen Blick.",
    viewAll: "Alle Rechnungen ansehen →",
    thInvoiceNo: "Rechnungsnr.",
    thCustomer: "Kunde",
    thDate: "Datum",
    thAmount: "Betrag",
    thStatus: "Status",
    thView: "Ansehen",
    emptyTitle: "Noch keine Rechnungen",
    emptyText: "Erstellen Sie Ihre erste konforme ZUGFeRD-, Factur-X- oder XRechnung-E-Rechnung in unter einer Minute.",
    createFirst: "Erste Rechnung erstellen",
    quickActions: "Schnellaktionen",
    qaCreate: "Rechnung erstellen",
    qaInbox: "Eingangspostfach",
    qaCustomer: "Kunde hinzufügen",
    qaProduct: "Produkt hinzufügen",
    getStarted: (done, total) => `Erste Schritte (${done}/${total})`,
    testIntegrations: "Integrationen testen",
    testIntegrationsDesc: "Sendet ein realistisches Ereignis ausschließlich in Ihren Workspace.",
    testStripe: "Stripe-Rechnungsereignis testen",
    testWoo: "WooCommerce-Bestellung testen",
    testShopify: "Shopify-Bestellung testen",
    toastOk: (provider, num, status) => `Test-${provider}-Ereignis verarbeitet → ${num} (${status}).`,
    toastFail: "Simulation fehlgeschlagen",
    promoTitle: "Mehr Leistung für Ihr Unternehmen?",
    promoText: "Wechseln Sie zu Solo (39 $/Monat) und schalten Sie 150 Rechnungen/Monat, wiederkehrende Automatisierung, Eingangsfreigaben und DATEV/FEC-Exporte frei.",
    promoBullets: ["150 Rechnungen / Monat", "Erweiterte USt- & Forderungsberichte", "Verlängerung jederzeit kündbar"],
    promoCta: "Upgrade auf Solo — 39 $/Monat",
  },
  fr: {
    kpiTotal: "Factures totales",
    kpiSent: "Envoyées",
    kpiPaid: "Payées",
    kpiOverdue: "En retard",
    kpiTotalHint: (money) => `${money} facturé ce mois-ci`,
    kpiSentHint: (drafts, customers) => `${drafts} brouillon · ${customers} clients`,
    kpiPaidHint: "Réglées & enregistrées",
    kpiOverdueDue: "Date d'échéance dépassée (BT-9)",
    kpiOverdueClear: "Toutes les créances à jour",
    attentionTitle: (n) => `Factures nécessitant une action (${n})`,
    attentionDesc: "Bloquées avant l'envoi en raison de champs EN 16931 / XRechnung obligatoires manquants. Ouvrez pour corriger en 1 clic.",
    fixNow: "Corriger",
    trendTitle: "Tendance des factures",
    trendDesc: "Factures créées, envoyées et payées au fil du temps.",
    tfLast: (days) => `${days} derniers jours`,
    legendCreated: "Créées",
    legendSent: "Envoyées",
    legendPaid: "Payées",
    statusTitle: "Statut des factures",
    statusDesc: "Répartition en direct dans votre espace.",
    statusPaid: "Payées",
    statusSent: "Envoyées",
    statusDraft: "Brouillon / revue",
    statusOverdue: "En retard",
    statusActionRequired: "Action requise",
    invoicesWord: "Factures",
    yourPlan: "Votre offre",
    freeTrial: "Essai gratuit",
    planWord: "Offre",
    daysRemaining: (n) => `${n} jour${n === 1 ? "" : "s"} restant${n === 1 ? "" : "s"}`,
    invoicesUsed: (used, limit) => `${used} / ${limit} factures utilisées ce mois-ci`,
    upToInvoices: (limit) => `Jusqu'à ${limit} factures / mois`,
    enGoBD: "Chaîne d'audit EN 16931 & GoBD",
    activeSub: "Abonnement actif",
    noCard: "Sans carte bancaire",
    manageSub: "Gérer l'abonnement",
    upgradeSoloPrice: "Passer à Solo — 39 $/mois",
    recentTitle: "Factures récentes",
    recentDesc: "Vos dernières factures émises en un coup d'œil.",
    viewAll: "Voir toutes les factures →",
    thInvoiceNo: "N° de facture",
    thCustomer: "Client",
    thDate: "Date",
    thAmount: "Montant",
    thStatus: "Statut",
    thView: "Voir",
    emptyTitle: "Aucune facture pour l'instant",
    emptyText: "Créez votre première facture conforme ZUGFeRD, Factur-X ou XRechnung en moins d'une minute.",
    createFirst: "Créer la première facture",
    quickActions: "Actions rapides",
    qaCreate: "Créer une facture",
    qaInbox: "Boîte de réception",
    qaCustomer: "Ajouter un client",
    qaProduct: "Ajouter un produit",
    getStarted: (done, total) => `Pour commencer (${done}/${total})`,
    testIntegrations: "Tester vos intégrations",
    testIntegrationsDesc: "Envoie un événement réaliste uniquement dans votre espace.",
    testStripe: "Tester un événement de facture Stripe",
    testWoo: "Tester une commande WooCommerce",
    testShopify: "Tester une commande Shopify",
    toastOk: (provider, num, status) => `Événement test ${provider} traité → ${num} (${status}).`,
    toastFail: "Échec de la simulation",
    promoTitle: "Besoin de plus de puissance pour votre activité ?",
    promoText: "Passez à Solo (39 $/mois) et débloquez 150 factures mensuelles, l'automatisation récurrente, les approbations entrantes et les exports comptables DATEV/FEC.",
    promoBullets: ["150 factures / mois", "Rapports TVA & créances avancés", "Renouvellement annulable à tout moment"],
    promoCta: "Passer à Solo — 39 $/mois",
  },
};

// ── Shared invoice status badge labels (used across dashboard, invoices, etc.) ──
export const STATUS_LABELS: Record<AppLocale, Record<string, string>> = {
  en: {
    DRAFT: "Draft",
    VALIDATED: "Validated",
    DELIVERED: "Sent",
    SENT: "Sent",
    PAID: "Paid",
    OVERDUE: "Overdue",
    ACTION_REQUIRED: "Action required",
  },
  de: {
    DRAFT: "Entwurf",
    VALIDATED: "Validiert",
    DELIVERED: "Versendet",
    SENT: "Versendet",
    PAID: "Bezahlt",
    OVERDUE: "Überfällig",
    ACTION_REQUIRED: "Aktion erforderlich",
  },
  fr: {
    DRAFT: "Brouillon",
    VALIDATED: "Validée",
    DELIVERED: "Envoyée",
    SENT: "Envoyée",
    PAID: "Payée",
    OVERDUE: "En retard",
    ACTION_REQUIRED: "Action requise",
  },
};

// ── Invoices list page translations ──
export interface InvoicesStrings {
  title: string;
  subtitle: string;
  newInvoice: string;
  tabAll: string;
  tabDrafts: string;
  tabValidated: string;
  tabDelivered: string;
  tabActionRequired: string;
  searchPlaceholder: string;
  fromDate: string;
  toDate: string;
  docsCount: (n: number) => string;
  totalInvoiced: (money: string) => string;
  loading: string;
  emptyTitle: string;
  emptyText: string;
  createInvoice: string;
  thNumber: string;
  thCustomer: string;
  thFormat: string;
  thSource: string;
  thAmount: string;
  thStatus: string;
  thFiles: string;
  creditBadge: string;
  due: (date: string) => string;
}

export const INVOICES_STRINGS: Record<AppLocale, InvoicesStrings> = {
  en: {
    title: "Invoices",
    subtitle: "Every invoice and credit note in your workspace. Finalized documents are immutable and archived (GoBD).",
    newInvoice: "New invoice",
    tabAll: "All",
    tabDrafts: "Drafts",
    tabValidated: "Validated",
    tabDelivered: "Delivered",
    tabActionRequired: "Action required",
    searchPlaceholder: "Search number, customer or VAT ID…",
    fromDate: "From date",
    toDate: "To date",
    docsCount: (n) => `${n} document(s)`,
    totalInvoiced: (money) => `Total invoiced (net of credit notes): ${money}`,
    loading: "Loading…",
    emptyTitle: "No invoices match",
    emptyText: "Adjust your filters or create a new invoice.",
    createInvoice: "Create invoice",
    thNumber: "Number",
    thCustomer: "Customer",
    thFormat: "Format",
    thSource: "Source",
    thAmount: "Amount",
    thStatus: "Status",
    thFiles: "Files",
    creditBadge: "CREDIT",
    due: (date) => ` · due ${date}`,
  },
  de: {
    title: "Rechnungen",
    subtitle: "Jede Rechnung und Gutschrift in Ihrem Workspace. Finalisierte Dokumente sind unveränderbar und archiviert (GoBD).",
    newInvoice: "Neue Rechnung",
    tabAll: "Alle",
    tabDrafts: "Entwürfe",
    tabValidated: "Validiert",
    tabDelivered: "Versendet",
    tabActionRequired: "Aktion erforderlich",
    searchPlaceholder: "Nummer, Kunde oder USt-IdNr. suchen…",
    fromDate: "Von Datum",
    toDate: "Bis Datum",
    docsCount: (n) => `${n} Dokument(e)`,
    totalInvoiced: (money) => `Gesamt fakturiert (abzüglich Gutschriften): ${money}`,
    loading: "Wird geladen…",
    emptyTitle: "Keine passenden Rechnungen",
    emptyText: "Passen Sie Ihre Filter an oder erstellen Sie eine neue Rechnung.",
    createInvoice: "Rechnung erstellen",
    thNumber: "Nummer",
    thCustomer: "Kunde",
    thFormat: "Format",
    thSource: "Quelle",
    thAmount: "Betrag",
    thStatus: "Status",
    thFiles: "Dateien",
    creditBadge: "GUTSCHRIFT",
    due: (date) => ` · fällig ${date}`,
  },
  fr: {
    title: "Factures",
    subtitle: "Chaque facture et avoir de votre espace. Les documents finalisés sont immuables et archivés (GoBD).",
    newInvoice: "Nouvelle facture",
    tabAll: "Toutes",
    tabDrafts: "Brouillons",
    tabValidated: "Validées",
    tabDelivered: "Envoyées",
    tabActionRequired: "Action requise",
    searchPlaceholder: "Rechercher par n°, client ou n° de TVA…",
    fromDate: "Date de début",
    toDate: "Date de fin",
    docsCount: (n) => `${n} document(s)`,
    totalInvoiced: (money) => `Total facturé (net des avoirs) : ${money}`,
    loading: "Chargement…",
    emptyTitle: "Aucune facture correspondante",
    emptyText: "Ajustez vos filtres ou créez une nouvelle facture.",
    createInvoice: "Créer une facture",
    thNumber: "Numéro",
    thCustomer: "Client",
    thFormat: "Format",
    thSource: "Source",
    thAmount: "Montant",
    thStatus: "Statut",
    thFiles: "Fichiers",
    creditBadge: "AVOIR",
    due: (date) => ` · échéance ${date}`,
  },
};

// ── Incoming supplier inbox translations ──
export interface InboxStrings {
  title: string;
  subtitle: string;
  statArchived: string;
  statPending: string;
  statPayables: string;
  statDuplicates: string;
  dropIdle: string;
  dropUploading: string;
  dropHint: string;
  queueTitle: string;
  loading: string;
  emptyTitle: string;
  emptyText: string;
  thInvoicePo: string;
  thSupplier: string;
  thCompliance: string;
  thGross: string;
  thActions: string;
  duplicate: string;
  poPrefix: string;
  valid: string;
  issues: string;
  approvalPending: string;
  approvalApproved: string;
  approvalRejected: string;
  payPaid: string;
  payUnpaid: string;
  preview: string;
  downloadOrigXml: string;
  approve: string;
  reject: string;
  markPaid: string;
  markUnpaid: string;
  modalTitle: (num: string) => string;
  gobdLocked: (date: string) => string;
  viewXml: string;
  hideXml: string;
  downloadXml: string;
  downloadJson: string;
  origBytes: string;
  reSerialized: string;
  origReceivedXml: string;
  parsedLines: string;
  thLineItem: string;
  thQty: string;
  thUnitPrice: string;
  thVat: string;
  sha256: string;
  grossPayable: string;
  toastArchived: (num: string, seller: string, dup: boolean) => string;
  toastUploadFailed: string;
  toastXmlFailed: string;
  toastUpdateFailed: string;
  toastArchiveFailed: string;
}

export const INBOX_STRINGS: Record<AppLocale, InboxStrings> = {
  en: {
    title: "Intelligent Incoming Supplier Inbox (Eingangsrechnungen)",
    subtitle: "Receive, validate, detect duplicates, match PO numbers, approve, and GoBD-archive ZUGFeRD, Factur-X, and XRechnung supplier invoices.",
    statArchived: "Archived Docs",
    statPending: "Pending Approval",
    statPayables: "Open Payables",
    statDuplicates: "Duplicates Flagged",
    dropIdle: "Drop or Upload Supplier E-Invoice (.pdf or .xml)",
    dropUploading: "Extracting XML, checking duplicates & GoBD-archiving…",
    dropHint: "Automatic duplicate detection, EN 16931 validation, PO extraction (BT-13), and 8–10 year GoBD SHA-256 lock.",
    queueTitle: "Supplier Invoice Queue",
    loading: "Loading inbox…",
    emptyTitle: "Your incoming inbox is empty",
    emptyText: "Upload any supplier's ZUGFeRD PDF or XRechnung XML above.",
    thInvoicePo: "Invoice / PO",
    thSupplier: "Supplier",
    thCompliance: "Compliance & Approval",
    thGross: "Gross",
    thActions: "Actions",
    duplicate: "DUPLICATE",
    poPrefix: "PO:",
    valid: "EN 16931 Valid",
    issues: "Issues Found",
    approvalPending: "Pending review",
    approvalApproved: "Approved",
    approvalRejected: "Rejected",
    payPaid: "Paid",
    payUnpaid: "Unpaid",
    preview: "Preview",
    downloadOrigXml: "Download original XML",
    approve: "Approve",
    reject: "Reject",
    markPaid: "Mark Paid",
    markUnpaid: "Unpaid",
    modalTitle: (num) => `Supplier Invoice ${num}`,
    gobdLocked: (date) => `GoBD Locked until ${date}`,
    viewXml: "View original XML",
    hideXml: "Hide original XML",
    downloadXml: "Download XML",
    downloadJson: "Download JSON",
    origBytes: "Original supplier bytes preserved",
    reSerialized: "Re-serialized view",
    origReceivedXml: "Original received XML (as sent by supplier)",
    parsedLines: "Parsed line items (EN 16931)",
    thLineItem: "Line Item",
    thQty: "Qty",
    thUnitPrice: "Unit Price",
    thVat: "VAT",
    sha256: "SHA-256 Digest",
    grossPayable: "Gross Payable",
    toastArchived: (num, seller, dup) => `Archived ${num} from ${seller}${dup ? " (⚠ Duplicate detected!)" : ""}.`,
    toastUploadFailed: "Upload failed",
    toastXmlFailed: "Could not load original XML",
    toastUpdateFailed: "Update failed",
    toastArchiveFailed: "Failed to archive supplier invoice",
  },
  de: {
    title: "Intelligenter Eingangsrechnungs-Posteingang",
    subtitle: "Empfangen, validieren, Dubletten erkennen, Bestellnummern abgleichen, freigeben und ZUGFeRD-, Factur-X- & XRechnung-Lieferantenrechnungen GoBD-archivieren.",
    statArchived: "Archivierte Belege",
    statPending: "Freigabe ausstehend",
    statPayables: "Offene Verbindlichkeiten",
    statDuplicates: "Markierte Dubletten",
    dropIdle: "Lieferanten-E-Rechnung ablegen oder hochladen (.pdf oder .xml)",
    dropUploading: "XML wird extrahiert, Dubletten geprüft & GoBD-archiviert…",
    dropHint: "Automatische Dublettenerkennung, EN-16931-Validierung, Bestellnummer-Extraktion (BT-13) und 8–10 Jahre GoBD-SHA-256-Sperre.",
    queueTitle: "Lieferantenrechnungs-Warteschlange",
    loading: "Posteingang wird geladen…",
    emptyTitle: "Ihr Eingangspostfach ist leer",
    emptyText: "Laden Sie oben eine beliebige ZUGFeRD-PDF oder XRechnung-XML eines Lieferanten hoch.",
    thInvoicePo: "Rechnung / Bestellung",
    thSupplier: "Lieferant",
    thCompliance: "Compliance & Freigabe",
    thGross: "Brutto",
    thActions: "Aktionen",
    duplicate: "DUBLETTE",
    poPrefix: "Best.:",
    valid: "EN 16931 gültig",
    issues: "Fehler gefunden",
    approvalPending: "Prüfung ausstehend",
    approvalApproved: "Freigegeben",
    approvalRejected: "Abgelehnt",
    payPaid: "Bezahlt",
    payUnpaid: "Offen",
    preview: "Vorschau",
    downloadOrigXml: "Original-XML herunterladen",
    approve: "Freigeben",
    reject: "Ablehnen",
    markPaid: "Als bezahlt markieren",
    markUnpaid: "Als offen",
    modalTitle: (num) => `Lieferantenrechnung ${num}`,
    gobdLocked: (date) => `GoBD-gesperrt bis ${date}`,
    viewXml: "Original-XML anzeigen",
    hideXml: "Original-XML ausblenden",
    downloadXml: "XML herunterladen",
    downloadJson: "JSON herunterladen",
    origBytes: "Original-Lieferantenbytes erhalten",
    reSerialized: "Neu serialisierte Ansicht",
    origReceivedXml: "Original empfangenes XML (wie vom Lieferanten gesendet)",
    parsedLines: "Erkannte Positionen (EN 16931)",
    thLineItem: "Position",
    thQty: "Menge",
    thUnitPrice: "Einzelpreis",
    thVat: "USt.",
    sha256: "SHA-256-Prüfsumme",
    grossPayable: "Zu zahlender Bruttobetrag",
    toastArchived: (num, seller, dup) => `${num} von ${seller} archiviert${dup ? " (⚠ Dublette erkannt!)" : ""}.`,
    toastUploadFailed: "Upload fehlgeschlagen",
    toastXmlFailed: "Original-XML konnte nicht geladen werden",
    toastUpdateFailed: "Aktualisierung fehlgeschlagen",
    toastArchiveFailed: "Lieferantenrechnung konnte nicht archiviert werden",
  },
  fr: {
    title: "Boîte de réception intelligente des factures fournisseurs",
    subtitle: "Recevez, validez, détectez les doublons, rapprochez les n° de commande, approuvez et archivez (GoBD) les factures fournisseurs ZUGFeRD, Factur-X et XRechnung.",
    statArchived: "Documents archivés",
    statPending: "En attente d'approbation",
    statPayables: "Dettes ouvertes",
    statDuplicates: "Doublons signalés",
    dropIdle: "Déposez ou importez une facture fournisseur (.pdf ou .xml)",
    dropUploading: "Extraction du XML, contrôle des doublons & archivage GoBD…",
    dropHint: "Détection automatique des doublons, validation EN 16931, extraction du n° de commande (BT-13) et verrou GoBD SHA-256 de 8 à 10 ans.",
    queueTitle: "File des factures fournisseurs",
    loading: "Chargement de la boîte de réception…",
    emptyTitle: "Votre boîte de réception est vide",
    emptyText: "Importez ci-dessus le PDF ZUGFeRD ou le XML XRechnung de n'importe quel fournisseur.",
    thInvoicePo: "Facture / commande",
    thSupplier: "Fournisseur",
    thCompliance: "Conformité & approbation",
    thGross: "Brut",
    thActions: "Actions",
    duplicate: "DOUBLON",
    poPrefix: "Cmd :",
    valid: "EN 16931 conforme",
    issues: "Anomalies détectées",
    approvalPending: "En attente de revue",
    approvalApproved: "Approuvée",
    approvalRejected: "Rejetée",
    payPaid: "Payée",
    payUnpaid: "Impayée",
    preview: "Aperçu",
    downloadOrigXml: "Télécharger le XML original",
    approve: "Approuver",
    reject: "Rejeter",
    markPaid: "Marquer payée",
    markUnpaid: "Marquer impayée",
    modalTitle: (num) => `Facture fournisseur ${num}`,
    gobdLocked: (date) => `Verrouillé GoBD jusqu'au ${date}`,
    viewXml: "Voir le XML original",
    hideXml: "Masquer le XML original",
    downloadXml: "Télécharger le XML",
    downloadJson: "Télécharger le JSON",
    origBytes: "Octets fournisseur originaux préservés",
    reSerialized: "Vue re-sérialisée",
    origReceivedXml: "XML original reçu (tel qu'envoyé par le fournisseur)",
    parsedLines: "Lignes analysées (EN 16931)",
    thLineItem: "Ligne",
    thQty: "Qté",
    thUnitPrice: "Prix unitaire",
    thVat: "TVA",
    sha256: "Empreinte SHA-256",
    grossPayable: "Montant brut à payer",
    toastArchived: (num, seller, dup) => `${num} de ${seller} archivée${dup ? " (⚠ Doublon détecté !)" : ""}.`,
    toastUploadFailed: "Échec de l'import",
    toastXmlFailed: "Impossible de charger le XML original",
    toastUpdateFailed: "Échec de la mise à jour",
    toastArchiveFailed: "Impossible d'archiver la facture fournisseur",
  },
};

// ── Invoice detail page translations ──
export interface InvoiceDetailStrings {
  loading: string;
  notFound: string;
  notFoundAlert: string;
  backToInvoices: string;
  crumbInvoices: string;
  titleInvoice: string;
  titleCreditNote: string;
  issued: (date: string) => string;
  references: (num: string) => string;
  editDraft: string;
  finalizeArchive: string;
  deleteDraft: string;
  downloadPdf: string;
  downloadXml: string;
  jsonLabel: string;
  paidUndo: string;
  markPaid: string;
  issueCreditNote: string;
  // status strip
  stripValidation: string;
  stripApproval: string;
  stripDelivery: string;
  stripPayment: string;
  stripAccounting: string;
  en16931Passed: string;
  blockedIssues: string;
  approve: string;
  delivered: string;
  notSent: string;
  ready: string;
  approvalLabel: (v: string) => string;
  paymentLabel: (v: string) => string;
  accountingLabel: (v: string) => string;
  // credit note box
  cnTitle: string;
  cnDesc: (num: string) => string;
  cnReasonLabel: string;
  cnReasonPlaceholder: string;
  cnConfirm: string;
  // repair card
  repairTitle: string;
  repairDesc: string;
  repairBuyerRef: string;
  repairBuyerVat: string;
  repairSellerName: string;
  repairSellerPhone: string;
  repairSellerEmail: string;
  repairSubmit: string;
  // document summary
  docSummary: string;
  sellerBg4: string;
  buyerBg7: string;
  vatPrefix: string;
  thItem: string;
  thQty: string;
  thUnitPrice: string;
  thVat: string;
  thNetTotal: string;
  netTotal: string;
  vatTotal: string;
  grossPayable: string;
  // xml card
  xmlTitle: string;
  hideXml: string;
  inspectXml: string;
  gobdLockUntil: string;
  // email card
  emailTitle: string;
  emailDesc: string;
  recipientLabel: string;
  sendEInvoice: string;
  lastSentTo: (to: string, date: string) => string;
  // peppol
  peppolTitle: string;
  peppolDesc: string;
  peppolRecipient: string;
  sendViaPeppol: string;
  peppolNote: string;
  // transmissions
  txTitle: string;
  txDesc: string;
  txAttempt: (a: number, max: number) => string;
  txNextRetry: (date: string) => string;
  txRef: (ref: string) => string;
  // epc
  epcTitle: string;
  epcDesc: string;
  // comments
  teamTitle: string;
  teamDesc: string;
  noComments: string;
  commentPlaceholder: string;
  post: string;
  payLinkTitle: string;
  payLinkDesc: string;
  payLinkCreate: string;
  payLinkCopy: string;
  payLinkOpen: string;
  toastLinkCopied: string;
  // audit
  auditTitle: string;
  auditDesc: string;
  noAudit: string;
  // toasts
  toastPatched: string;
  toastPatchFailed: string;
  toastFinalized: string;
  toastFinalizeFailed: string;
  deletePrompt: (num: string) => string;
  toastDeleteFailed: string;
  toastAlreadyDelivered: (to: string) => string;
  toastDelivered: (to: string, cc: string | null) => string;
  toastQueued: (status: string, next?: string) => string;
  toastEmailFailed: string;
  toastPeppolSent: (to: string) => string;
  toastPeppolQueued: (status: string) => string;
  toastPeppolFailed: string;
  toastMarkedPayment: (status: string) => string;
  toastPaymentFailed: string;
  toastMarkedApproval: (status: string) => string;
  toastApprovalFailed: string;
  toastCnFailed: string;
}

const ENUM_EN: Record<string, string> = { NONE: "None", APPROVED: "Approved", REJECTED: "Rejected", UNPAID: "Unpaid", PARTIAL: "Partial", PAID: "Paid", UNPOSTED: "Unposted", EXPORTED: "Exported" };
const ENUM_DE: Record<string, string> = { NONE: "Keine", APPROVED: "Freigegeben", REJECTED: "Abgelehnt", UNPAID: "Offen", PARTIAL: "Teilweise", PAID: "Bezahlt", UNPOSTED: "Nicht gebucht", EXPORTED: "Exportiert" };
const ENUM_FR: Record<string, string> = { NONE: "Aucune", APPROVED: "Approuvée", REJECTED: "Rejetée", UNPAID: "Impayée", PARTIAL: "Partielle", PAID: "Payée", UNPOSTED: "Non comptabilisée", EXPORTED: "Exportée" };

export const INVOICE_DETAIL_STRINGS: Record<AppLocale, InvoiceDetailStrings> = {
  en: {
    loading: "Loading invoice…",
    notFound: "Invoice not found",
    notFoundAlert: "Invoice not found in your organization.",
    backToInvoices: "Back to invoices",
    crumbInvoices: "Invoices",
    titleInvoice: "Invoice",
    titleCreditNote: "Credit Note",
    issued: (date) => `Issued ${date}`,
    references: (num) => ` · References ${num}`,
    editDraft: "Edit draft",
    finalizeArchive: "Finalize & archive",
    deleteDraft: "Delete draft",
    downloadPdf: "Download PDF/A-3",
    downloadXml: "Download XML",
    jsonLabel: "JSON",
    paidUndo: "Paid ✓ (Undo)",
    markPaid: "Mark as Paid",
    issueCreditNote: "Issue Credit Note (381)",
    stripValidation: "Validation",
    stripApproval: "Approval",
    stripDelivery: "Delivery",
    stripPayment: "Payment (Separate)",
    stripAccounting: "Accounting",
    en16931Passed: "EN 16931 Passed",
    blockedIssues: "Blocked / Issues",
    approve: "Approve",
    delivered: "Delivered",
    notSent: "Not sent",
    ready: "Ready",
    approvalLabel: (v) => ENUM_EN[v] ?? v,
    paymentLabel: (v) => ENUM_EN[v] ?? v,
    accountingLabel: (v) => ENUM_EN[v] ?? v,
    cnTitle: "Issue GoBD Credit Note (TypeCode 381)",
    cnDesc: (num) => `Creates a linked Stornorechnung referencing BT-25 = ${num} using your credit note sequence.`,
    cnReasonLabel: "Reason (optional, included in BT-22 notes)",
    cnReasonPlaceholder: "e.g. Duplicate billing or customer refund",
    cnConfirm: "Confirm & issue credit note",
    repairTitle: "Compliance Repair Required (Blocked before sending)",
    repairDesc: "Fix the missing EN 16931 / XRechnung fields below and re-validate immediately.",
    repairBuyerRef: "Buyer Reference / Leitweg-ID (BT-10)",
    repairBuyerVat: "Buyer EU VAT ID (BT-48)",
    repairSellerName: "Seller Contact Name (BT-41)",
    repairSellerPhone: "Seller Contact Phone (BT-42)",
    repairSellerEmail: "Seller Contact Email (BT-43)",
    repairSubmit: "Patch & Re-Validate",
    docSummary: "Document Summary",
    sellerBg4: "Seller (BG-4)",
    buyerBg7: "Buyer (BG-7)",
    vatPrefix: "VAT:",
    thItem: "Item",
    thQty: "Qty",
    thUnitPrice: "Unit price",
    thVat: "VAT",
    thNetTotal: "Net total",
    netTotal: "Net total (BT-109)",
    vatTotal: "VAT total (BT-110)",
    grossPayable: "Gross payable (BT-115)",
    xmlTitle: "Structured EN 16931 XML",
    hideXml: "Hide XML",
    inspectXml: "Inspect XML",
    gobdLockUntil: "GoBD WORM lock until:",
    emailTitle: "Send E-Invoice by Email",
    emailDesc: "Attaches compliant PDF/A-3 + XML and CCs your accountant if configured.",
    recipientLabel: "Recipient Email (BT-49)",
    sendEInvoice: "Send E-Invoice",
    lastSentTo: (to, date) => `Last sent to ${to} (${date})`,
    peppolTitle: "Peppol Network Delivery",
    peppolDesc: "Send over the OpenPeppol four-corner network via a certified Access Point.",
    peppolRecipient: "Recipient participant:",
    sendViaPeppol: "Send via Peppol",
    peppolNote: "Requires a connected certified Access Point. Delivery status appears in the Transmission Outbox below.",
    txTitle: "Transmission Outbox",
    txDesc: "Durable, idempotent delivery jobs (ADR-004) — retried automatically, never double-sent.",
    txAttempt: (a, max) => `Attempt ${a}/${max}`,
    txNextRetry: (date) => ` · next retry ${date} UTC`,
    txRef: (ref) => ` · ref ${ref}`,
    epcTitle: "EPC SEPA GiroCode QR",
    epcDesc: "Scannable by EU banking apps (SCT).",
    teamTitle: "Team Collaboration & Notes",
    teamDesc: "Immutable internal review thread (Master Plan F13).",
    noComments: "No internal comments yet.",
    commentPlaceholder: "Add review note or @mention…",
    post: "Post",
    payLinkTitle: "Payment link",
    payLinkDesc: "Share a secure pay page (scan-to-pay SEPA) with your customer.",
    payLinkCreate: "Create payment link",
    payLinkCopy: "Copy link",
    payLinkOpen: "Open",
    toastLinkCopied: "Payment link copied to clipboard.",
    auditTitle: "GoBD Audit Trail",
    auditDesc: "Append-only SHA-256 hash-chained events for this document.",
    noAudit: "No audit events recorded yet.",
    toastPatched: "Compliance fields patched and invoice re-validated.",
    toastPatchFailed: "Patch failed",
    toastFinalized: "Draft finalized, assigned sequential number, and GoBD-archived.",
    toastFinalizeFailed: "Finalize failed",
    deletePrompt: (num) => `Permanently delete draft ${num}?`,
    toastDeleteFailed: "Delete failed",
    toastAlreadyDelivered: (to) => `Already delivered to ${to} — no duplicate sent (idempotent).`,
    toastDelivered: (to, cc) => `E-invoice delivered to ${to}${cc ? ` (CC: ${cc})` : ""} and logged in GoBD audit chain.`,
    toastQueued: (status, next) => `Delivery safely queued (${status}) — it will be retried automatically${next ? ` (next ~${next} UTC)` : ""}.`,
    toastEmailFailed: "Email dispatch failed",
    toastPeppolSent: (to) => `Transmitted via Peppol to ${to}.`,
    toastPeppolQueued: (status) => `Queued for Peppol delivery (${status}).`,
    toastPeppolFailed: "Peppol delivery failed",
    toastMarkedPayment: (status) => `Invoice marked as ${status} and logged in GoBD audit trail.`,
    toastPaymentFailed: "Payment status update failed",
    toastMarkedApproval: (status) => `Invoice marked ${status}.`,
    toastApprovalFailed: "Approval failed",
    toastCnFailed: "Credit note creation failed",
  },
  de: {
    loading: "Rechnung wird geladen…",
    notFound: "Rechnung nicht gefunden",
    notFoundAlert: "Rechnung in Ihrer Organisation nicht gefunden.",
    backToInvoices: "Zurück zu den Rechnungen",
    crumbInvoices: "Rechnungen",
    titleInvoice: "Rechnung",
    titleCreditNote: "Gutschrift",
    issued: (date) => `Ausgestellt ${date}`,
    references: (num) => ` · Referenz ${num}`,
    editDraft: "Entwurf bearbeiten",
    finalizeArchive: "Finalisieren & archivieren",
    deleteDraft: "Entwurf löschen",
    downloadPdf: "PDF/A-3 herunterladen",
    downloadXml: "XML herunterladen",
    jsonLabel: "JSON",
    paidUndo: "Bezahlt ✓ (rückgängig)",
    markPaid: "Als bezahlt markieren",
    issueCreditNote: "Gutschrift erstellen (381)",
    stripValidation: "Validierung",
    stripApproval: "Freigabe",
    stripDelivery: "Zustellung",
    stripPayment: "Zahlung (separat)",
    stripAccounting: "Buchhaltung",
    en16931Passed: "EN 16931 bestanden",
    blockedIssues: "Blockiert / Fehler",
    approve: "Freigeben",
    delivered: "Zugestellt",
    notSent: "Nicht gesendet",
    ready: "Bereit",
    approvalLabel: (v) => ENUM_DE[v] ?? v,
    paymentLabel: (v) => ENUM_DE[v] ?? v,
    accountingLabel: (v) => ENUM_DE[v] ?? v,
    cnTitle: "GoBD-Gutschrift erstellen (TypeCode 381)",
    cnDesc: (num) => `Erstellt eine verknüpfte Stornorechnung mit Bezug BT-25 = ${num} über Ihre Gutschrifts-Nummernfolge.`,
    cnReasonLabel: "Grund (optional, in BT-22-Notizen enthalten)",
    cnReasonPlaceholder: "z. B. Doppelte Abrechnung oder Kundenerstattung",
    cnConfirm: "Bestätigen & Gutschrift erstellen",
    repairTitle: "Compliance-Reparatur erforderlich (vor Versand blockiert)",
    repairDesc: "Beheben Sie die fehlenden EN-16931- / XRechnung-Felder unten und validieren Sie sofort neu.",
    repairBuyerRef: "Käuferreferenz / Leitweg-ID (BT-10)",
    repairBuyerVat: "USt-IdNr. des Käufers (BT-48)",
    repairSellerName: "Kontaktname Verkäufer (BT-41)",
    repairSellerPhone: "Kontakttelefon Verkäufer (BT-42)",
    repairSellerEmail: "Kontakt-E-Mail Verkäufer (BT-43)",
    repairSubmit: "Korrigieren & neu validieren",
    docSummary: "Dokumentübersicht",
    sellerBg4: "Verkäufer (BG-4)",
    buyerBg7: "Käufer (BG-7)",
    vatPrefix: "USt:",
    thItem: "Position",
    thQty: "Menge",
    thUnitPrice: "Einzelpreis",
    thVat: "USt.",
    thNetTotal: "Nettobetrag",
    netTotal: "Nettobetrag (BT-109)",
    vatTotal: "USt-Betrag (BT-110)",
    grossPayable: "Bruttobetrag (BT-115)",
    xmlTitle: "Strukturiertes EN-16931-XML",
    hideXml: "XML ausblenden",
    inspectXml: "XML prüfen",
    gobdLockUntil: "GoBD-WORM-Sperre bis:",
    emailTitle: "E-Rechnung per E-Mail senden",
    emailDesc: "Hängt konforme PDF/A-3 + XML an und setzt Ihren Steuerberater auf CC, falls konfiguriert.",
    recipientLabel: "Empfänger-E-Mail (BT-49)",
    sendEInvoice: "E-Rechnung senden",
    lastSentTo: (to, date) => `Zuletzt gesendet an ${to} (${date})`,
    peppolTitle: "Peppol-Netzwerkzustellung",
    peppolDesc: "Versand über das OpenPeppol-Vier-Ecken-Netzwerk via zertifizierten Access Point.",
    peppolRecipient: "Empfänger-Teilnehmer:",
    sendViaPeppol: "Via Peppol senden",
    peppolNote: "Erfordert einen verbundenen zertifizierten Access Point. Der Zustellstatus erscheint unten im Übertragungs-Postausgang.",
    txTitle: "Übertragungs-Postausgang",
    txDesc: "Dauerhafte, idempotente Zustelljobs (ADR-004) — automatisch wiederholt, nie doppelt gesendet.",
    txAttempt: (a, max) => `Versuch ${a}/${max}`,
    txNextRetry: (date) => ` · nächster Versuch ${date} UTC`,
    txRef: (ref) => ` · Ref. ${ref}`,
    epcTitle: "EPC-SEPA-GiroCode-QR",
    epcDesc: "Scanbar mit EU-Banking-Apps (SCT).",
    teamTitle: "Team-Zusammenarbeit & Notizen",
    teamDesc: "Unveränderbarer interner Prüf-Thread (Masterplan F13).",
    noComments: "Noch keine internen Kommentare.",
    commentPlaceholder: "Prüfnotiz oder @Erwähnung hinzufügen…",
    post: "Senden",
    payLinkTitle: "Zahlungslink",
    payLinkDesc: "Teilen Sie eine sichere Zahlungsseite (Scan-to-Pay SEPA) mit Ihrem Kunden.",
    payLinkCreate: "Zahlungslink erstellen",
    payLinkCopy: "Link kopieren",
    payLinkOpen: "Öffnen",
    toastLinkCopied: "Zahlungslink in die Zwischenablage kopiert.",
    auditTitle: "GoBD-Audit-Trail",
    auditDesc: "Nur anfügbare SHA-256-hashverkettete Ereignisse für dieses Dokument.",
    noAudit: "Noch keine Audit-Ereignisse erfasst.",
    toastPatched: "Compliance-Felder korrigiert und Rechnung neu validiert.",
    toastPatchFailed: "Korrektur fehlgeschlagen",
    toastFinalized: "Entwurf finalisiert, fortlaufende Nummer vergeben und GoBD-archiviert.",
    toastFinalizeFailed: "Finalisierung fehlgeschlagen",
    deletePrompt: (num) => `Entwurf ${num} endgültig löschen?`,
    toastDeleteFailed: "Löschen fehlgeschlagen",
    toastAlreadyDelivered: (to) => `Bereits an ${to} zugestellt — kein Duplikat gesendet (idempotent).`,
    toastDelivered: (to, cc) => `E-Rechnung an ${to} zugestellt${cc ? ` (CC: ${cc})` : ""} und in der GoBD-Audit-Kette protokolliert.`,
    toastQueued: (status, next) => `Zustellung sicher eingereiht (${status}) — wird automatisch wiederholt${next ? ` (nächster ~${next} UTC)` : ""}.`,
    toastEmailFailed: "E-Mail-Versand fehlgeschlagen",
    toastPeppolSent: (to) => `Via Peppol an ${to} übertragen.`,
    toastPeppolQueued: (status) => `Für Peppol-Zustellung eingereiht (${status}).`,
    toastPeppolFailed: "Peppol-Zustellung fehlgeschlagen",
    toastMarkedPayment: (status) => `Rechnung als ${status} markiert und im GoBD-Audit-Trail protokolliert.`,
    toastPaymentFailed: "Aktualisierung des Zahlungsstatus fehlgeschlagen",
    toastMarkedApproval: (status) => `Rechnung als ${status} markiert.`,
    toastApprovalFailed: "Freigabe fehlgeschlagen",
    toastCnFailed: "Erstellung der Gutschrift fehlgeschlagen",
  },
  fr: {
    loading: "Chargement de la facture…",
    notFound: "Facture introuvable",
    notFoundAlert: "Facture introuvable dans votre organisation.",
    backToInvoices: "Retour aux factures",
    crumbInvoices: "Factures",
    titleInvoice: "Facture",
    titleCreditNote: "Avoir",
    issued: (date) => `Émise le ${date}`,
    references: (num) => ` · Référence ${num}`,
    editDraft: "Modifier le brouillon",
    finalizeArchive: "Finaliser & archiver",
    deleteDraft: "Supprimer le brouillon",
    downloadPdf: "Télécharger le PDF/A-3",
    downloadXml: "Télécharger le XML",
    jsonLabel: "JSON",
    paidUndo: "Payée ✓ (annuler)",
    markPaid: "Marquer payée",
    issueCreditNote: "Émettre un avoir (381)",
    stripValidation: "Validation",
    stripApproval: "Approbation",
    stripDelivery: "Livraison",
    stripPayment: "Paiement (séparé)",
    stripAccounting: "Comptabilité",
    en16931Passed: "EN 16931 conforme",
    blockedIssues: "Bloquée / anomalies",
    approve: "Approuver",
    delivered: "Livrée",
    notSent: "Non envoyée",
    ready: "Prête",
    approvalLabel: (v) => ENUM_FR[v] ?? v,
    paymentLabel: (v) => ENUM_FR[v] ?? v,
    accountingLabel: (v) => ENUM_FR[v] ?? v,
    cnTitle: "Émettre un avoir GoBD (TypeCode 381)",
    cnDesc: (num) => `Crée un avoir lié référençant BT-25 = ${num} via votre séquence d'avoirs.`,
    cnReasonLabel: "Motif (facultatif, inclus dans les notes BT-22)",
    cnReasonPlaceholder: "ex. double facturation ou remboursement client",
    cnConfirm: "Confirmer & émettre l'avoir",
    repairTitle: "Correction de conformité requise (bloquée avant l'envoi)",
    repairDesc: "Corrigez les champs EN 16931 / XRechnung manquants ci-dessous et revalidez immédiatement.",
    repairBuyerRef: "Référence acheteur / Leitweg-ID (BT-10)",
    repairBuyerVat: "N° de TVA UE de l'acheteur (BT-48)",
    repairSellerName: "Nom du contact vendeur (BT-41)",
    repairSellerPhone: "Téléphone du contact vendeur (BT-42)",
    repairSellerEmail: "E-mail du contact vendeur (BT-43)",
    repairSubmit: "Corriger & revalider",
    docSummary: "Résumé du document",
    sellerBg4: "Vendeur (BG-4)",
    buyerBg7: "Acheteur (BG-7)",
    vatPrefix: "TVA :",
    thItem: "Article",
    thQty: "Qté",
    thUnitPrice: "Prix unitaire",
    thVat: "TVA",
    thNetTotal: "Total net",
    netTotal: "Total net (BT-109)",
    vatTotal: "Total TVA (BT-110)",
    grossPayable: "Montant brut à payer (BT-115)",
    xmlTitle: "XML structuré EN 16931",
    hideXml: "Masquer le XML",
    inspectXml: "Inspecter le XML",
    gobdLockUntil: "Verrou GoBD WORM jusqu'au :",
    emailTitle: "Envoyer la facture par e-mail",
    emailDesc: "Joint un PDF/A-3 + XML conforme et met votre comptable en copie si configuré.",
    recipientLabel: "E-mail du destinataire (BT-49)",
    sendEInvoice: "Envoyer la facture",
    lastSentTo: (to, date) => `Dernier envoi à ${to} (${date})`,
    peppolTitle: "Livraison réseau Peppol",
    peppolDesc: "Envoi sur le réseau OpenPeppol à quatre coins via un point d'accès certifié.",
    peppolRecipient: "Participant destinataire :",
    sendViaPeppol: "Envoyer via Peppol",
    peppolNote: "Nécessite un point d'accès certifié connecté. Le statut de livraison apparaît dans la file d'envoi ci-dessous.",
    txTitle: "File d'envoi",
    txDesc: "Travaux de livraison durables et idempotents (ADR-004) — réessayés automatiquement, jamais envoyés en double.",
    txAttempt: (a, max) => `Tentative ${a}/${max}`,
    txNextRetry: (date) => ` · prochaine tentative ${date} UTC`,
    txRef: (ref) => ` · réf. ${ref}`,
    epcTitle: "QR EPC SEPA GiroCode",
    epcDesc: "Scannable par les applis bancaires de l'UE (SCT).",
    teamTitle: "Collaboration d'équipe & notes",
    teamDesc: "Fil de revue interne immuable (Plan directeur F13).",
    noComments: "Aucun commentaire interne pour l'instant.",
    commentPlaceholder: "Ajouter une note de revue ou une @mention…",
    post: "Publier",
    payLinkTitle: "Lien de paiement",
    payLinkDesc: "Partagez une page de paiement sécurisée (payer en scannant, SEPA) avec votre client.",
    payLinkCreate: "Créer un lien de paiement",
    payLinkCopy: "Copier le lien",
    payLinkOpen: "Ouvrir",
    toastLinkCopied: "Lien de paiement copié dans le presse-papiers.",
    auditTitle: "Piste d'audit GoBD",
    auditDesc: "Événements chaînés SHA-256 en ajout seul pour ce document.",
    noAudit: "Aucun événement d'audit enregistré pour l'instant.",
    toastPatched: "Champs de conformité corrigés et facture revalidée.",
    toastPatchFailed: "Échec de la correction",
    toastFinalized: "Brouillon finalisé, numéro séquentiel attribué et archivé GoBD.",
    toastFinalizeFailed: "Échec de la finalisation",
    deletePrompt: (num) => `Supprimer définitivement le brouillon ${num} ?`,
    toastDeleteFailed: "Échec de la suppression",
    toastAlreadyDelivered: (to) => `Déjà livrée à ${to} — aucun doublon envoyé (idempotent).`,
    toastDelivered: (to, cc) => `Facture livrée à ${to}${cc ? ` (copie : ${cc})` : ""} et consignée dans la chaîne d'audit GoBD.`,
    toastQueued: (status, next) => `Livraison mise en file en toute sécurité (${status}) — elle sera réessayée automatiquement${next ? ` (prochaine ~${next} UTC)` : ""}.`,
    toastEmailFailed: "Échec de l'envoi de l'e-mail",
    toastPeppolSent: (to) => `Transmise via Peppol à ${to}.`,
    toastPeppolQueued: (status) => `Mise en file pour livraison Peppol (${status}).`,
    toastPeppolFailed: "Échec de la livraison Peppol",
    toastMarkedPayment: (status) => `Facture marquée ${status} et consignée dans la piste d'audit GoBD.`,
    toastPaymentFailed: "Échec de la mise à jour du statut de paiement",
    toastMarkedApproval: (status) => `Facture marquée ${status}.`,
    toastApprovalFailed: "Échec de l'approbation",
    toastCnFailed: "Échec de la création de l'avoir",
  },
};

// ── Invoice create/edit form translations ──
export interface InvoiceFormStrings {
  loadingBuilder: string;
  loading: string;
  titleEditDraft: string;
  titleNewCreditNote: string;
  titleNewInvoice: string;
  subtitle: string;
  cancel: string;
  warnSellerIncomplete: string;
  completeSettings: string;
  // VAT category labels (code kept in parentheses)
  vatReverseCharge: string;
  vatExempt: string;
  vatExport: string;
  vatIntraEu: string;
  vatOutOfScope: string;
  // validation errors
  errAddress: string;
  errLineDesc: string;
  errCreditRef: string;
  errLoad: string;
  errSave: string;
  // document card
  docCard: string;
  fFormat: string;
  fType: string;
  fNumber: string;
  numberOnFinalize: (num: string) => string;
  typeInvoice: string;
  typeCreditNote: string;
  fIssueDate: string;
  fDueDate: string;
  fCurrency: string;
  fBuyerRef: string;
  buyerRefRequired: string;
  buyerRefOptional: string;
  fPoNumber: string;
  fOrigInvoice: string;
  // customer card
  custCard: string;
  selectSaved: string;
  noSaved: string;
  fCompanyName: string;
  fVatId: string;
  fInvoiceEmail: string;
  fStreet: string;
  fPostalCode: string;
  fCity: string;
  fCountry: string;
  saveCustomer: string;
  // line items
  lineCard: string;
  insertCatalog: string;
  addLine: string;
  fDescription: string;
  fQty: string;
  fUnit: string;
  fUnitPrice: string;
  fVat: string;
  removeLine: string;
  units: Record<string, string>;
  fPaymentTerms: string;
  fNotes: string;
  // summary
  summary: string;
  sNet: string;
  sVat: string;
  sTotal: string;
  validateFinalize: string;
  saveDraft: string;
  finalizeHint: (num: string) => string;
  fromCompany: string;
  edit: string;
  streetMissing: string;
  taxIdMissing: string;
  noIban: string;
}

export const INVOICE_FORM_STRINGS: Record<AppLocale, InvoiceFormStrings> = {
  en: {
    loadingBuilder: "Loading invoice builder…",
    loading: "Loading…",
    titleEditDraft: "Edit draft",
    titleNewCreditNote: "New credit note",
    titleNewInvoice: "New invoice",
    subtitle: "Your company details and bank account are filled in automatically from Settings. The invoice number is assigned when you finalize.",
    cancel: "Cancel",
    warnSellerIncomplete: "Your company address or tax ID is incomplete — invoices will fail validation.",
    completeSettings: "Complete settings →",
    vatReverseCharge: "Reverse charge (AE)",
    vatExempt: "Exempt § 19 UStG (E)",
    vatExport: "Export non-EU (G)",
    vatIntraEu: "Intra-EU goods (K)",
    vatOutOfScope: "Out of scope (O)",
    errAddress: "Customer name and full address are required.",
    errLineDesc: "Every line item needs a description.",
    errCreditRef: "Credit notes must reference the original invoice number (BT-25).",
    errLoad: "Failed to load",
    errSave: "Save failed",
    docCard: "Document",
    fFormat: "Format",
    fType: "Type",
    fNumber: "Number",
    numberOnFinalize: (num) => `${num} (on finalize)`,
    typeInvoice: "Invoice (380)",
    typeCreditNote: "Credit note (381)",
    fIssueDate: "Issue date",
    fDueDate: "Due date",
    fCurrency: "Currency",
    fBuyerRef: "Buyer reference / Leitweg-ID (BT-10)",
    buyerRefRequired: "Required for XRechnung",
    buyerRefOptional: "Optional",
    fPoNumber: "PO number (BT-13)",
    fOrigInvoice: "Original invoice no. (BT-25) *",
    custCard: "Customer",
    selectSaved: "Select saved customer…",
    noSaved: "No saved customers",
    fCompanyName: "Company name *",
    fVatId: "VAT ID (BT-48)",
    fInvoiceEmail: "Invoice email (BT-49)",
    fStreet: "Street *",
    fPostalCode: "Postal code *",
    fCity: "City *",
    fCountry: "Country *",
    saveCustomer: "Save this customer for future invoices",
    lineCard: "Line items",
    insertCatalog: "+ Insert from catalog…",
    addLine: "Add line",
    fDescription: "Description *",
    fQty: "Qty",
    fUnit: "Unit",
    fUnitPrice: "Unit price (net)",
    fVat: "VAT",
    removeLine: "Remove line",
    units: { H87: "Piece", HUR: "Hour", DAY: "Day", MON: "Month", C62: "Unit", KGM: "kg" },
    fPaymentTerms: "Payment terms (BT-20)",
    fNotes: "Notes (BT-22, one per line)",
    summary: "Summary",
    sNet: "Net",
    sVat: "VAT",
    sTotal: "Total",
    validateFinalize: "Validate & finalize",
    saveDraft: "Save as draft",
    finalizeHint: (num) => `Finalizing assigns ${num}, runs the EN 16931 validator and locks the document for GoBD archiving. Drafts don't use a number or quota.`,
    fromCompany: "From (your company)",
    edit: "Edit",
    streetMissing: "Street missing",
    taxIdMissing: "Tax ID missing",
    noIban: "No IBAN",
  },
  de: {
    loadingBuilder: "Rechnungseditor wird geladen…",
    loading: "Wird geladen…",
    titleEditDraft: "Entwurf bearbeiten",
    titleNewCreditNote: "Neue Gutschrift",
    titleNewInvoice: "Neue Rechnung",
    subtitle: "Ihre Firmendaten und Ihr Bankkonto werden automatisch aus den Einstellungen übernommen. Die Rechnungsnummer wird beim Finalisieren vergeben.",
    cancel: "Abbrechen",
    warnSellerIncomplete: "Ihre Firmenadresse oder Steuernummer ist unvollständig — Rechnungen schlagen bei der Validierung fehl.",
    completeSettings: "Einstellungen vervollständigen →",
    vatReverseCharge: "Reverse-Charge (AE)",
    vatExempt: "Steuerbefreit § 19 UStG (E)",
    vatExport: "Ausfuhr Nicht-EU (G)",
    vatIntraEu: "Innergem. Lieferung (K)",
    vatOutOfScope: "Nicht steuerbar (O)",
    errAddress: "Kundenname und vollständige Adresse sind erforderlich.",
    errLineDesc: "Jede Position benötigt eine Beschreibung.",
    errCreditRef: "Gutschriften müssen die ursprüngliche Rechnungsnummer referenzieren (BT-25).",
    errLoad: "Laden fehlgeschlagen",
    errSave: "Speichern fehlgeschlagen",
    docCard: "Dokument",
    fFormat: "Format",
    fType: "Typ",
    fNumber: "Nummer",
    numberOnFinalize: (num) => `${num} (beim Finalisieren)`,
    typeInvoice: "Rechnung (380)",
    typeCreditNote: "Gutschrift (381)",
    fIssueDate: "Ausstellungsdatum",
    fDueDate: "Fälligkeitsdatum",
    fCurrency: "Währung",
    fBuyerRef: "Käuferreferenz / Leitweg-ID (BT-10)",
    buyerRefRequired: "Für XRechnung erforderlich",
    buyerRefOptional: "Optional",
    fPoNumber: "Bestellnummer (BT-13)",
    fOrigInvoice: "Ursprüngliche Rechnungsnr. (BT-25) *",
    custCard: "Kunde",
    selectSaved: "Gespeicherten Kunden wählen…",
    noSaved: "Keine gespeicherten Kunden",
    fCompanyName: "Firmenname *",
    fVatId: "USt-IdNr. (BT-48)",
    fInvoiceEmail: "Rechnungs-E-Mail (BT-49)",
    fStreet: "Straße *",
    fPostalCode: "PLZ *",
    fCity: "Stadt *",
    fCountry: "Land *",
    saveCustomer: "Diesen Kunden für künftige Rechnungen speichern",
    lineCard: "Positionen",
    insertCatalog: "+ Aus Katalog einfügen…",
    addLine: "Position hinzufügen",
    fDescription: "Beschreibung *",
    fQty: "Menge",
    fUnit: "Einheit",
    fUnitPrice: "Einzelpreis (netto)",
    fVat: "USt.",
    removeLine: "Position entfernen",
    units: { H87: "Stück", HUR: "Stunde", DAY: "Tag", MON: "Monat", C62: "Einheit", KGM: "kg" },
    fPaymentTerms: "Zahlungsbedingungen (BT-20)",
    fNotes: "Notizen (BT-22, eine pro Zeile)",
    summary: "Zusammenfassung",
    sNet: "Netto",
    sVat: "USt.",
    sTotal: "Gesamt",
    validateFinalize: "Validieren & finalisieren",
    saveDraft: "Als Entwurf speichern",
    finalizeHint: (num) => `Beim Finalisieren wird ${num} vergeben, der EN-16931-Validator ausgeführt und das Dokument für die GoBD-Archivierung gesperrt. Entwürfe verbrauchen keine Nummer und kein Kontingent.`,
    fromCompany: "Von (Ihre Firma)",
    edit: "Bearbeiten",
    streetMissing: "Straße fehlt",
    taxIdMissing: "Steuernummer fehlt",
    noIban: "Keine IBAN",
  },
  fr: {
    loadingBuilder: "Chargement de l'éditeur de facture…",
    loading: "Chargement…",
    titleEditDraft: "Modifier le brouillon",
    titleNewCreditNote: "Nouvel avoir",
    titleNewInvoice: "Nouvelle facture",
    subtitle: "Les coordonnées de votre entreprise et votre compte bancaire sont renseignés automatiquement depuis les Paramètres. Le numéro de facture est attribué à la finalisation.",
    cancel: "Annuler",
    warnSellerIncomplete: "L'adresse ou le numéro fiscal de votre entreprise est incomplet — les factures échoueront à la validation.",
    completeSettings: "Compléter les paramètres →",
    vatReverseCharge: "Autoliquidation (AE)",
    vatExempt: "Exonéré (E)",
    vatExport: "Export hors UE (G)",
    vatIntraEu: "Livraison intra-UE (K)",
    vatOutOfScope: "Hors champ (O)",
    errAddress: "Le nom du client et l'adresse complète sont requis.",
    errLineDesc: "Chaque ligne doit avoir une description.",
    errCreditRef: "Les avoirs doivent référencer le numéro de la facture d'origine (BT-25).",
    errLoad: "Échec du chargement",
    errSave: "Échec de l'enregistrement",
    docCard: "Document",
    fFormat: "Format",
    fType: "Type",
    fNumber: "Numéro",
    numberOnFinalize: (num) => `${num} (à la finalisation)`,
    typeInvoice: "Facture (380)",
    typeCreditNote: "Avoir (381)",
    fIssueDate: "Date d'émission",
    fDueDate: "Date d'échéance",
    fCurrency: "Devise",
    fBuyerRef: "Référence acheteur / Leitweg-ID (BT-10)",
    buyerRefRequired: "Requis pour XRechnung",
    buyerRefOptional: "Facultatif",
    fPoNumber: "N° de commande (BT-13)",
    fOrigInvoice: "N° de facture d'origine (BT-25) *",
    custCard: "Client",
    selectSaved: "Sélectionner un client enregistré…",
    noSaved: "Aucun client enregistré",
    fCompanyName: "Nom de l'entreprise *",
    fVatId: "N° de TVA (BT-48)",
    fInvoiceEmail: "E-mail de facturation (BT-49)",
    fStreet: "Rue *",
    fPostalCode: "Code postal *",
    fCity: "Ville *",
    fCountry: "Pays *",
    saveCustomer: "Enregistrer ce client pour les prochaines factures",
    lineCard: "Lignes",
    insertCatalog: "+ Insérer depuis le catalogue…",
    addLine: "Ajouter une ligne",
    fDescription: "Description *",
    fQty: "Qté",
    fUnit: "Unité",
    fUnitPrice: "Prix unitaire (net)",
    fVat: "TVA",
    removeLine: "Supprimer la ligne",
    units: { H87: "Pièce", HUR: "Heure", DAY: "Jour", MON: "Mois", C62: "Unité", KGM: "kg" },
    fPaymentTerms: "Conditions de paiement (BT-20)",
    fNotes: "Notes (BT-22, une par ligne)",
    summary: "Résumé",
    sNet: "Net",
    sVat: "TVA",
    sTotal: "Total",
    validateFinalize: "Valider & finaliser",
    saveDraft: "Enregistrer comme brouillon",
    finalizeHint: (num) => `La finalisation attribue ${num}, exécute le validateur EN 16931 et verrouille le document pour l'archivage GoBD. Les brouillons n'utilisent ni numéro ni quota.`,
    fromCompany: "De (votre entreprise)",
    edit: "Modifier",
    streetMissing: "Rue manquante",
    taxIdMissing: "N° fiscal manquant",
    noIban: "Pas d'IBAN",
  },
};

// ── Payments & receivables translations ──
export interface PaymentsStrings {
  title: string;
  subtitle: string;
  statCollected: string;
  statOpen: string;
  statSettlements: string;
  ageingTitle: string;
  ageingDesc: string;
  ageCurrent: string;
  age30: string;
  age60: string;
  age90: string;
  age90plus: string;
  recordTitle: string;
  recordDesc: string;
  fOpenInvoice: string;
  optDue: (money: string) => string;
  fAmount: string;
  fMethod: string;
  mSepaTransfer: string;
  mSepaDebit: string;
  mStripe: string;
  mOther: string;
  recordPayment: string;
  fRemittance: string;
  fValueDate: string;
  reconTitle: string;
  reconDesc: string;
  previewMatches: string;
  recordMatched: (n: number) => string;
  parsedSummary: (parsed: number, matched: number, unmatched: number) => string;
  referenceMatch: string;
  amountMatch: string;
  unmatched: string;
  noReference: string;
  ledgerTitle: string;
  loading: string;
  emptyTitle: string;
  emptyText: string;
  thInvoice: string;
  thCustomer: string;
  thGross: string;
  thPaid: string;
  thBalance: string;
  thPayState: string;
  dueLabel: string;
  payStatus: (v: string) => string;
  toastRecorded: (count: number, skipped: number) => string;
  toastReconFailed: string;
  toastCsvFailed: string;
  toastPaymentRecorded: string;
  toastPaymentFailed: string;
}

const PAY_EN: Record<string, string> = { UNPAID: "Unpaid", PARTIAL: "Partial", PAID: "Paid" };
const PAY_DE: Record<string, string> = { UNPAID: "Offen", PARTIAL: "Teilweise", PAID: "Bezahlt" };
const PAY_FR: Record<string, string> = { UNPAID: "Impayée", PARTIAL: "Partielle", PAID: "Payée" };

export const PAYMENTS_STRINGS: Record<AppLocale, PaymentsStrings> = {
  en: {
    title: "Payments & Receivables Reconciliation",
    subtitle: "Payment state is tracked independently from e-invoice delivery. Record full or partial SEPA transfers and monitor open balances.",
    statCollected: "Total Collected",
    statOpen: "Open Balance Due",
    statSettlements: "Recorded Settlements",
    ageingTitle: "Receivables Ageing",
    ageingDesc: "Open balance by days overdue (relative to each invoice's due date).",
    ageCurrent: "Current / not due",
    age30: "1–30 days",
    age60: "31–60 days",
    age90: "61–90 days",
    age90plus: "90+ days",
    recordTitle: "Record Full or Partial Payment",
    recordDesc: "Automatically updates invoice payment status (UNPAID -> PARTIAL -> PAID).",
    fOpenInvoice: "Open Invoice",
    optDue: (money) => `Due: ${money}`,
    fAmount: "Amount (€)",
    fMethod: "Method",
    mSepaTransfer: "SEPA Bank Transfer",
    mSepaDebit: "SEPA Direct Debit",
    mStripe: "Stripe / Card",
    mOther: "Other",
    recordPayment: "Record Payment",
    fRemittance: "Bank Remittance Reference (optional)",
    fValueDate: "Value Date",
    reconTitle: "Bank Statement Reconciliation",
    reconDesc: "Paste bank CSV (date, amount, reference). Matches credits to open invoices by remittance reference or unique amount — preview before recording.",
    previewMatches: "Preview matches",
    recordMatched: (n) => `Record ${n} matched payment${n === 1 ? "" : "s"}`,
    parsedSummary: (parsed, matched, unmatched) => `Parsed ${parsed} transaction(s) · ${matched} matched · ${unmatched} unmatched`,
    referenceMatch: "reference match",
    amountMatch: "amount match",
    unmatched: "Unmatched",
    noReference: "(no reference)",
    ledgerTitle: "Receivables Ledger",
    loading: "Loading receivables…",
    emptyTitle: "No finalized invoices yet",
    emptyText: "Finalized invoices will appear here for payment reconciliation.",
    thInvoice: "Invoice",
    thCustomer: "Customer",
    thGross: "Gross",
    thPaid: "Paid",
    thBalance: "Balance Due",
    thPayState: "Payment State",
    dueLabel: "Due:",
    payStatus: (v) => PAY_EN[v] ?? v,
    toastRecorded: (count, skipped) => `Recorded ${count} matched payment(s)${skipped ? `, skipped ${skipped} already-reconciled` : ""}.`,
    toastReconFailed: "Reconciliation failed",
    toastCsvFailed: "Could not parse CSV",
    toastPaymentRecorded: "Payment recorded and reconciled against invoice balance (GoBD logged).",
    toastPaymentFailed: "Payment failed",
  },
  de: {
    title: "Zahlungen & Forderungsabgleich",
    subtitle: "Der Zahlungsstatus wird unabhängig von der E-Rechnungszustellung geführt. Erfassen Sie vollständige oder Teilzahlungen (SEPA) und überwachen Sie offene Salden.",
    statCollected: "Gesamt eingenommen",
    statOpen: "Offener Saldo",
    statSettlements: "Erfasste Zahlungen",
    ageingTitle: "Forderungsalterung",
    ageingDesc: "Offener Saldo nach überfälligen Tagen (relativ zum Fälligkeitsdatum jeder Rechnung).",
    ageCurrent: "Aktuell / nicht fällig",
    age30: "1–30 Tage",
    age60: "31–60 Tage",
    age90: "61–90 Tage",
    age90plus: "90+ Tage",
    recordTitle: "Voll- oder Teilzahlung erfassen",
    recordDesc: "Aktualisiert automatisch den Zahlungsstatus der Rechnung (OFFEN -> TEILWEISE -> BEZAHLT).",
    fOpenInvoice: "Offene Rechnung",
    optDue: (money) => `Fällig: ${money}`,
    fAmount: "Betrag (€)",
    fMethod: "Methode",
    mSepaTransfer: "SEPA-Überweisung",
    mSepaDebit: "SEPA-Lastschrift",
    mStripe: "Stripe / Karte",
    mOther: "Sonstige",
    recordPayment: "Zahlung erfassen",
    fRemittance: "Bank-Verwendungszweck (optional)",
    fValueDate: "Wertstellungsdatum",
    reconTitle: "Kontoauszugsabgleich",
    reconDesc: "Bank-CSV einfügen (Datum, Betrag, Verwendungszweck). Ordnet Gutschriften offenen Rechnungen über Verwendungszweck oder eindeutigen Betrag zu — vor der Erfassung in der Vorschau.",
    previewMatches: "Treffer-Vorschau",
    recordMatched: (n) => `${n} zugeordnete Zahlung${n === 1 ? "" : "en"} erfassen`,
    parsedSummary: (parsed, matched, unmatched) => `${parsed} Transaktion(en) erkannt · ${matched} zugeordnet · ${unmatched} nicht zugeordnet`,
    referenceMatch: "Referenz-Treffer",
    amountMatch: "Betrags-Treffer",
    unmatched: "Nicht zugeordnet",
    noReference: "(kein Verwendungszweck)",
    ledgerTitle: "Forderungsbuch",
    loading: "Forderungen werden geladen…",
    emptyTitle: "Noch keine finalisierten Rechnungen",
    emptyText: "Finalisierte Rechnungen erscheinen hier zum Zahlungsabgleich.",
    thInvoice: "Rechnung",
    thCustomer: "Kunde",
    thGross: "Brutto",
    thPaid: "Bezahlt",
    thBalance: "Offener Betrag",
    thPayState: "Zahlungsstatus",
    dueLabel: "Fällig:",
    payStatus: (v) => PAY_DE[v] ?? v,
    toastRecorded: (count, skipped) => `${count} zugeordnete Zahlung(en) erfasst${skipped ? `, ${skipped} bereits abgeglichen übersprungen` : ""}.`,
    toastReconFailed: "Abgleich fehlgeschlagen",
    toastCsvFailed: "CSV konnte nicht gelesen werden",
    toastPaymentRecorded: "Zahlung erfasst und mit dem Rechnungssaldo abgeglichen (GoBD protokolliert).",
    toastPaymentFailed: "Zahlung fehlgeschlagen",
  },
  fr: {
    title: "Paiements & rapprochement des créances",
    subtitle: "Le statut de paiement est suivi indépendamment de la livraison de la facture. Enregistrez des virements SEPA complets ou partiels et surveillez les soldes ouverts.",
    statCollected: "Total encaissé",
    statOpen: "Solde ouvert dû",
    statSettlements: "Règlements enregistrés",
    ageingTitle: "Ancienneté des créances",
    ageingDesc: "Solde ouvert par jours de retard (par rapport à la date d'échéance de chaque facture).",
    ageCurrent: "À jour / non échu",
    age30: "1–30 jours",
    age60: "31–60 jours",
    age90: "61–90 jours",
    age90plus: "90+ jours",
    recordTitle: "Enregistrer un paiement total ou partiel",
    recordDesc: "Met à jour automatiquement le statut de paiement de la facture (IMPAYÉE -> PARTIELLE -> PAYÉE).",
    fOpenInvoice: "Facture ouverte",
    optDue: (money) => `Dû : ${money}`,
    fAmount: "Montant (€)",
    fMethod: "Méthode",
    mSepaTransfer: "Virement SEPA",
    mSepaDebit: "Prélèvement SEPA",
    mStripe: "Stripe / carte",
    mOther: "Autre",
    recordPayment: "Enregistrer le paiement",
    fRemittance: "Référence de remise bancaire (facultatif)",
    fValueDate: "Date de valeur",
    reconTitle: "Rapprochement du relevé bancaire",
    reconDesc: "Collez le CSV bancaire (date, montant, référence). Rapproche les crédits des factures ouvertes par référence de remise ou montant unique — aperçu avant enregistrement.",
    previewMatches: "Aperçu des correspondances",
    recordMatched: (n) => `Enregistrer ${n} paiement${n === 1 ? "" : "s"} rapproché${n === 1 ? "" : "s"}`,
    parsedSummary: (parsed, matched, unmatched) => `${parsed} transaction(s) analysée(s) · ${matched} rapprochée(s) · ${unmatched} non rapprochée(s)`,
    referenceMatch: "correspondance par référence",
    amountMatch: "correspondance par montant",
    unmatched: "Non rapprochée",
    noReference: "(aucune référence)",
    ledgerTitle: "Grand livre des créances",
    loading: "Chargement des créances…",
    emptyTitle: "Aucune facture finalisée pour l'instant",
    emptyText: "Les factures finalisées apparaîtront ici pour le rapprochement des paiements.",
    thInvoice: "Facture",
    thCustomer: "Client",
    thGross: "Brut",
    thPaid: "Payé",
    thBalance: "Solde dû",
    thPayState: "Statut de paiement",
    dueLabel: "Dû :",
    payStatus: (v) => PAY_FR[v] ?? v,
    toastRecorded: (count, skipped) => `${count} paiement(s) rapproché(s) enregistré(s)${skipped ? `, ${skipped} déjà rapproché(s) ignoré(s)` : ""}.`,
    toastReconFailed: "Échec du rapprochement",
    toastCsvFailed: "Impossible d'analyser le CSV",
    toastPaymentRecorded: "Paiement enregistré et rapproché du solde de la facture (consigné GoBD).",
    toastPaymentFailed: "Échec du paiement",
  },
};

// ── Customers translations ──
export interface CustomersStrings {
  title: string;
  subtitle: string;
  addCustomer: string;
  formEdit: string;
  formNew: string;
  fLegalName: string;
  fVatId: string;
  verifyVies: string;
  viesFailed: string;
  fLeitweg: string;
  fInvoiceEmail: string;
  fDefaultFormat: string;
  fStreet: string;
  fPostalCode: string;
  fCity: string;
  fCountry: string;
  cancel: string;
  updateCustomer: string;
  saveCustomer: string;
  searchPlaceholder: string;
  loading: string;
  emptyTitle: string;
  emptyText: string;
  addFirst: string;
  thCompany: string;
  thVat: string;
  thRouting: string;
  thActions: string;
  invoiceBtn: string;
  editTitle: string;
  deleteTitle: string;
  vatStatus: (v: string) => string;
  toastUpdated: (name: string) => string;
  toastAdded: (name: string) => string;
  toastSaveFailed: string;
  deletePrompt: (name: string) => string;
  toastRemoved: (name: string) => string;
  toastDeleteFailed: string;
}

const VAT_EN: Record<string, string> = { VERIFIED: "Verified", PROVISIONAL: "Provisional", INVALID: "Invalid", UNCHECKED: "Unchecked" };
const VAT_DE: Record<string, string> = { VERIFIED: "Verifiziert", PROVISIONAL: "Vorläufig", INVALID: "Ungültig", UNCHECKED: "Ungeprüft" };
const VAT_FR: Record<string, string> = { VERIFIED: "Vérifié", PROVISIONAL: "Provisoire", INVALID: "Invalide", UNCHECKED: "Non vérifié" };

export const CUSTOMERS_STRINGS: Record<AppLocale, CustomersStrings> = {
  en: {
    title: "Customers (BG-7)",
    subtitle: "Manage your B2B & B2G buyers with live EU VIES VAT verification, Leitweg-ID routing, and default e-invoice formats.",
    addCustomer: "Add customer",
    formEdit: "Edit customer",
    formNew: "New customer",
    fLegalName: "Legal Name (BT-44) *",
    fVatId: "EU VAT ID (BT-48)",
    verifyVies: "Verify VIES",
    viesFailed: "VIES lookup failed",
    fLeitweg: "Leitweg-ID / Buyer Ref (BT-10)",
    fInvoiceEmail: "Invoice Email (BT-49)",
    fDefaultFormat: "Default E-Invoice Format",
    fStreet: "Street & Number (BT-50)",
    fPostalCode: "Postal code",
    fCity: "City",
    fCountry: "Country",
    cancel: "Cancel",
    updateCustomer: "Update customer",
    saveCustomer: "Save customer",
    searchPlaceholder: "Search customer name, VAT ID, or city…",
    loading: "Loading customers…",
    emptyTitle: "No customers yet",
    emptyText: "Save your B2B/B2G buyers once to auto-fill invoices, VAT Reverse Charge rules, and Leitweg-IDs.",
    addFirst: "Add your first customer",
    thCompany: "Company",
    thVat: "EU VAT / VIES",
    thRouting: "Routing & Format",
    thActions: "Actions",
    invoiceBtn: "Invoice",
    editTitle: "Edit",
    deleteTitle: "Delete",
    vatStatus: (v) => VAT_EN[v] ?? v,
    toastUpdated: (name) => `Updated customer "${name}".`,
    toastAdded: (name) => `Added customer "${name}".`,
    toastSaveFailed: "Save failed",
    deletePrompt: (name) => `Delete customer "${name}"? Existing invoices are unaffected.`,
    toastRemoved: (name) => `Removed "${name}".`,
    toastDeleteFailed: "Delete failed",
  },
  de: {
    title: "Kunden (BG-7)",
    subtitle: "Verwalten Sie Ihre B2B- & B2G-Käufer mit Live-EU-VIES-USt-Prüfung, Leitweg-ID-Routing und Standard-E-Rechnungsformaten.",
    addCustomer: "Kunde hinzufügen",
    formEdit: "Kunde bearbeiten",
    formNew: "Neuer Kunde",
    fLegalName: "Firmenname (BT-44) *",
    fVatId: "EU-USt-IdNr. (BT-48)",
    verifyVies: "VIES prüfen",
    viesFailed: "VIES-Abfrage fehlgeschlagen",
    fLeitweg: "Leitweg-ID / Käuferref. (BT-10)",
    fInvoiceEmail: "Rechnungs-E-Mail (BT-49)",
    fDefaultFormat: "Standard-E-Rechnungsformat",
    fStreet: "Straße & Hausnummer (BT-50)",
    fPostalCode: "PLZ",
    fCity: "Stadt",
    fCountry: "Land",
    cancel: "Abbrechen",
    updateCustomer: "Kunde aktualisieren",
    saveCustomer: "Kunde speichern",
    searchPlaceholder: "Kundenname, USt-IdNr. oder Stadt suchen…",
    loading: "Kunden werden geladen…",
    emptyTitle: "Noch keine Kunden",
    emptyText: "Speichern Sie Ihre B2B-/B2G-Käufer einmalig, um Rechnungen, Reverse-Charge-Regeln und Leitweg-IDs automatisch auszufüllen.",
    addFirst: "Ersten Kunden hinzufügen",
    thCompany: "Firma",
    thVat: "EU-USt / VIES",
    thRouting: "Routing & Format",
    thActions: "Aktionen",
    invoiceBtn: "Rechnung",
    editTitle: "Bearbeiten",
    deleteTitle: "Löschen",
    vatStatus: (v) => VAT_DE[v] ?? v,
    toastUpdated: (name) => `Kunde „${name}“ aktualisiert.`,
    toastAdded: (name) => `Kunde „${name}“ hinzugefügt.`,
    toastSaveFailed: "Speichern fehlgeschlagen",
    deletePrompt: (name) => `Kunde „${name}“ löschen? Bestehende Rechnungen bleiben unberührt.`,
    toastRemoved: (name) => `„${name}“ entfernt.`,
    toastDeleteFailed: "Löschen fehlgeschlagen",
  },
  fr: {
    title: "Clients (BG-7)",
    subtitle: "Gérez vos acheteurs B2B & B2G avec vérification TVA VIES UE en direct, routage Leitweg-ID et formats de facture par défaut.",
    addCustomer: "Ajouter un client",
    formEdit: "Modifier le client",
    formNew: "Nouveau client",
    fLegalName: "Raison sociale (BT-44) *",
    fVatId: "N° de TVA UE (BT-48)",
    verifyVies: "Vérifier VIES",
    viesFailed: "Échec de la recherche VIES",
    fLeitweg: "Leitweg-ID / réf. acheteur (BT-10)",
    fInvoiceEmail: "E-mail de facturation (BT-49)",
    fDefaultFormat: "Format de facture par défaut",
    fStreet: "Rue & numéro (BT-50)",
    fPostalCode: "Code postal",
    fCity: "Ville",
    fCountry: "Pays",
    cancel: "Annuler",
    updateCustomer: "Mettre à jour le client",
    saveCustomer: "Enregistrer le client",
    searchPlaceholder: "Rechercher nom de client, n° de TVA ou ville…",
    loading: "Chargement des clients…",
    emptyTitle: "Aucun client pour l'instant",
    emptyText: "Enregistrez vos acheteurs B2B/B2G une fois pour pré-remplir les factures, les règles d'autoliquidation et les Leitweg-ID.",
    addFirst: "Ajouter votre premier client",
    thCompany: "Entreprise",
    thVat: "TVA UE / VIES",
    thRouting: "Routage & format",
    thActions: "Actions",
    invoiceBtn: "Facturer",
    editTitle: "Modifier",
    deleteTitle: "Supprimer",
    vatStatus: (v) => VAT_FR[v] ?? v,
    toastUpdated: (name) => `Client « ${name} » mis à jour.`,
    toastAdded: (name) => `Client « ${name} » ajouté.`,
    toastSaveFailed: "Échec de l'enregistrement",
    deletePrompt: (name) => `Supprimer le client « ${name} » ? Les factures existantes ne sont pas affectées.`,
    toastRemoved: (name) => `« ${name} » supprimé.`,
    toastDeleteFailed: "Échec de la suppression",
  },
};

// ── Products & services catalog translations ──
export interface CatalogStrings {
  title: string;
  subtitle: string;
  addItem: string;
  formEdit: string;
  formNew: string;
  fName: string;
  fSku: string;
  fDescription: string;
  fUnit: string;
  unitHour: string;
  unitDay: string;
  unitMonth: string;
  unitPiece: string;
  unitUnit: string;
  fNetPrice: string;
  fDefaultVat: string;
  cancel: string;
  saveItem: string;
  savedItems: (n: number) => string;
  loading: string;
  emptyTitle: string;
  emptyText: string;
  addFirst: string;
  thSkuItem: string;
  thUnit: string;
  thNetPrice: string;
  thVat: string;
  thActions: string;
  toastUpdated: (name: string) => string;
  toastAdded: (name: string) => string;
  toastSaveFailed: string;
  deletePrompt: (name: string) => string;
  toastRemoved: (name: string) => string;
}

export const CATALOG_STRINGS: Record<AppLocale, CatalogStrings> = {
  en: {
    title: "Products & Service Rates Catalog",
    subtitle: "Save reusable services, hourly rates, and SaaS SKUs to insert them into invoices with one click.",
    addItem: "Add item",
    formEdit: "Edit catalog item",
    formNew: "New catalog item",
    fName: "Item / Service Name *",
    fSku: "SKU / Code",
    fDescription: "Description",
    fUnit: "Unit (UN/ECE)",
    unitHour: "Hour (HUR)",
    unitDay: "Day (DAY)",
    unitMonth: "Month (MON)",
    unitPiece: "Piece (H87)",
    unitUnit: "Unit (C62)",
    fNetPrice: "Net Unit Price (€)",
    fDefaultVat: "Default VAT",
    cancel: "Cancel",
    saveItem: "Save item",
    savedItems: (n) => `Saved Items (${n})`,
    loading: "Loading catalog…",
    emptyTitle: "No products or rates saved yet",
    emptyText: "Add your recurring services, hourly rates, or SKUs to speed up invoicing.",
    addFirst: "Add first item",
    thSkuItem: "SKU / Item",
    thUnit: "Unit",
    thNetPrice: "Net Price",
    thVat: "VAT",
    thActions: "Actions",
    toastUpdated: (name) => `Updated "${name}".`,
    toastAdded: (name) => `Added "${name}" to your catalog.`,
    toastSaveFailed: "Save failed",
    deletePrompt: (name) => `Delete "${name}" from catalog?`,
    toastRemoved: (name) => `Removed "${name}".`,
  },
  de: {
    title: "Produkt- & Leistungskatalog",
    subtitle: "Speichern Sie wiederverwendbare Leistungen, Stundensätze und SaaS-Artikel, um sie mit einem Klick in Rechnungen einzufügen.",
    addItem: "Artikel hinzufügen",
    formEdit: "Katalogartikel bearbeiten",
    formNew: "Neuer Katalogartikel",
    fName: "Artikel- / Leistungsname *",
    fSku: "Artikelnr. / Code",
    fDescription: "Beschreibung",
    fUnit: "Einheit (UN/ECE)",
    unitHour: "Stunde (HUR)",
    unitDay: "Tag (DAY)",
    unitMonth: "Monat (MON)",
    unitPiece: "Stück (H87)",
    unitUnit: "Einheit (C62)",
    fNetPrice: "Netto-Einzelpreis (€)",
    fDefaultVat: "Standard-USt.",
    cancel: "Abbrechen",
    saveItem: "Artikel speichern",
    savedItems: (n) => `Gespeicherte Artikel (${n})`,
    loading: "Katalog wird geladen…",
    emptyTitle: "Noch keine Produkte oder Sätze gespeichert",
    emptyText: "Fügen Sie Ihre wiederkehrenden Leistungen, Stundensätze oder Artikel hinzu, um die Rechnungsstellung zu beschleunigen.",
    addFirst: "Ersten Artikel hinzufügen",
    thSkuItem: "Artikelnr. / Artikel",
    thUnit: "Einheit",
    thNetPrice: "Nettopreis",
    thVat: "USt.",
    thActions: "Aktionen",
    toastUpdated: (name) => `„${name}“ aktualisiert.`,
    toastAdded: (name) => `„${name}“ zu Ihrem Katalog hinzugefügt.`,
    toastSaveFailed: "Speichern fehlgeschlagen",
    deletePrompt: (name) => `„${name}“ aus dem Katalog löschen?`,
    toastRemoved: (name) => `„${name}“ entfernt.`,
  },
  fr: {
    title: "Catalogue de produits & tarifs de services",
    subtitle: "Enregistrez des services réutilisables, des tarifs horaires et des références SaaS pour les insérer dans les factures en un clic.",
    addItem: "Ajouter un article",
    formEdit: "Modifier l'article du catalogue",
    formNew: "Nouvel article du catalogue",
    fName: "Nom de l'article / du service *",
    fSku: "Référence / code",
    fDescription: "Description",
    fUnit: "Unité (UN/ECE)",
    unitHour: "Heure (HUR)",
    unitDay: "Jour (DAY)",
    unitMonth: "Mois (MON)",
    unitPiece: "Pièce (H87)",
    unitUnit: "Unité (C62)",
    fNetPrice: "Prix unitaire net (€)",
    fDefaultVat: "TVA par défaut",
    cancel: "Annuler",
    saveItem: "Enregistrer l'article",
    savedItems: (n) => `Articles enregistrés (${n})`,
    loading: "Chargement du catalogue…",
    emptyTitle: "Aucun produit ou tarif enregistré pour l'instant",
    emptyText: "Ajoutez vos services récurrents, tarifs horaires ou références pour accélérer la facturation.",
    addFirst: "Ajouter le premier article",
    thSkuItem: "Référence / article",
    thUnit: "Unité",
    thNetPrice: "Prix net",
    thVat: "TVA",
    thActions: "Actions",
    toastUpdated: (name) => `« ${name} » mis à jour.`,
    toastAdded: (name) => `« ${name} » ajouté à votre catalogue.`,
    toastSaveFailed: "Échec de l'enregistrement",
    deletePrompt: (name) => `Supprimer « ${name} » du catalogue ?`,
    toastRemoved: (name) => `« ${name} » supprimé.`,
  },
};

// ── Workspace settings translations ──
export interface SettingsStrings {
  pageTitle: string;
  pageSubtitle: string;
  saveChanges: string;
  loading: string;
  tabCompany: string;
  tabInvoicing: string;
  tabIntegrations: string;
  tabTeam: string;
  tabApiKeys: string;
  tabBilling: string;
  tabSecurity: string;
  // company tab
  companyTitle: string;
  companyDesc: string;
  fLegalName: string;
  fTradingName: string;
  fManagingDirector: string;
  fRegistrationId: string;
  fStreet: string;
  fPostalCode: string;
  fCity: string;
  fCountry: string;
  fVatId: string;
  checkVies: string;
  fTaxNumber: string;
  fKleinunternehmer: string;
  fElectronicAddress: string;
  fContactName: string;
  fContactPhone: string;
  fContactEmail: string;
  fLogo: string;
  noLogo: string;
  removeLogo: string;
  designHeading: string;
  fAccentColor: string;
  fAccentBand: string;
  fFooterText: string;
  designHint: string;
  // invoicing tab
  invoicingTitle: string;
  invoicingDesc: string;
  fIban: string;
  ibanValid: string;
  ibanInvalid: string;
  fBic: string;
  fAccountHolder: string;
  fInvoicePrefix: string;
  fCreditPrefix: string;
  fNextSeq: string;
  nextInvoice: string;
  fDefaultFormat: string;
  fDocLanguage: string;
  fDueDays: string;
  fRetention: string;
  retention8: string;
  retention10: string;
  fPaymentTerms: string;
  fFooterNotes: string;
  // integrations tab
  rotatedSecret: (provider: string) => string;
  copy: string;
  stripeTitle: string;
  stripeDesc: string;
  wooTitle: string;
  wooDesc: string;
  shopifyTitle: string;
  shopifyDesc: string;
  shopifyUrlLabel: string;
  shopifyPlaceholder: string;
  stripeUrlLabel: string;
  wooUrlLabel: string;
  storedSecret: string;
  notSet: string;
  save: string;
  rotateSecret: string;
  stripePlaceholder: string;
  wooPlaceholder: string;
  statusConnected: string;
  statusNotConnected: string;
  disconnect: string;
  sendTestEvent: string;
  testNeedsSecret: string;
  confirmDisconnect: (provider: string) => string;
  stripeEventsHint: string;
  wooEventsHint: string;
  shopifyEventsHint: string;
  tTestEventCreated: (provider: string, invoiceNumber: string) => string;
  tTestEventFailed: string;
  accountantTitle: string;
  accountantDesc: string;
  saveCc: string;
  fAccountantCc: string;
  logsTitle: string;
  logsEmpty: string;
  thTime: string;
  thProvider: string;
  thEvent: string;
  thHttp: string;
  thSummary: string;
  // team tab
  inviteTitle: string;
  inviteDesc: string;
  fEmail: string;
  fFullName: string;
  fRole: string;
  roleAccountant: string;
  roleMember: string;
  roleAdmin: string;
  roleOwner: string;
  invite: string;
  membersTitle: (n: number) => string;
  thMember: string;
  thRole: string;
  thJoined: string;
  thAction: string;
  remove: string;
  removeMemberConfirm: string;
  // api keys tab
  keyCreatedAlert: string;
  generateKeyTitle: string;
  generateKeyDesc: string;
  fKeyLabel: string;
  createKey: string;
  issuedKeys: (n: number) => string;
  keysEmpty: string;
  thName: string;
  thPrefix: string;
  thScopes: string;
  thStatus: string;
  statusRevoked: string;
  statusActive: string;
  revoke: string;
  revokeConfirm: string;
  // billing tab
  subTitle: string;
  cancelRenewal: string;
  cancelRenewalConfirm: string;
  activePlan: string;
  trial15: string;
  trialDaysLeft: (n: number) => string;
  renewalCancelled: string;
  finalizedThisMonth: string;
  recommended: string;
  currentPlan: string;
  switchTo: (name: string) => string;
  planFreeDesc: string;
  planStarterDesc: string;
  planSoloDesc: string;
  planBusinessDesc: string;
  planAgencyDesc: string;
  quotaInvoices: (n: string) => string;
  // security tab
  changePwTitle: string;
  changePwDesc: string;
  fCurrentPw: string;
  fNewPw: string;
  updatePw: string;
  gdprTitle: string;
  gdprDesc: string;
  gdprExport: string;
  dangerZone: string;
  dangerText: string;
  deletePlaceholder: string;
  deleteBtn: string;
  chainTitle: string;
  chainVerified: (n: number) => string;
  chainPending: string;
  reverify: string;
  thRef: string;
  thActor: string;
  thHash: string;
  // 2FA
  twoFaTitle: string;
  twoFaDesc: string;
  twoFaEnabledSaveCodes: string;
  twoFaSavedCodes: string;
  twoFaScanStep: string;
  twoFaManualKey: string;
  twoFaEnterCodeStep: string;
  twoFaVerifyEnable: string;
  twoFaCancel: string;
  twoFaOnBadge: (n: number) => string;
  twoFaDisablePwLabel: string;
  twoFaDisableBtn: string;
  twoFaOffText: string;
  twoFaEnableBtn: string;
  tTwoFaEnabled: string;
  tTwoFaDisabled: string;
  tTwoFaNeedPw: string;
  tTwoFaDisableFailed: string;
  tTwoFaSetupFailed: string;
  tTwoFaBadCode: string;
  // toasts
  tSaved: string;
  tSaveFailed: string;
  tLoadFailed: string;
  tViesFailed: string;
  tLogoTooBig: string;
  tIntegrationUpdated: (provider: string) => string;
  tIntegrationFailed: string;
  tMemberInvited: string;
  tInviteFailed: string;
  tMemberRemoved: string;
  tRemoveFailed: string;
  tKeyCreationFailed: string;
  tKeyRevoked: string;
  tRevokeFailed: string;
  tPlanSwitched: (tier: string) => string;
  tPlanFailed: string;
  tPwUpdated: string;
  tPwFailed: string;
  tDeleteTypeError: string;
  tDeletionFailed: string;
  tCopied: string;
  tCancellationFailed: string;
}

export const SETTINGS_STRINGS: Record<AppLocale, SettingsStrings> = {
  en: {
    pageTitle: "Workspace Settings",
    pageSubtitle: "Configure your EN 16931 legal profile, SEPA banking, sequential numbering, tenant webhooks, team RBAC, API keys, billing, and GDPR controls.",
    saveChanges: "Save changes",
    loading: "Loading workspace settings…",
    tabCompany: "Company & Tax",
    tabInvoicing: "Invoicing & Banking",
    tabIntegrations: "Integrations",
    tabTeam: "Team & RBAC",
    tabApiKeys: "API Keys",
    tabBilling: "Billing & Quota",
    tabSecurity: "Security & GDPR",
    companyTitle: "Company Legal & Tax Profile (EN 16931 BG-4)",
    companyDesc: "Embedded automatically into every ZUGFeRD, Factur-X, XRechnung & Peppol document you issue.",
    fLegalName: "Legal Company Name (BT-27) *",
    fTradingName: "Trading Name (BT-28)",
    fManagingDirector: "Managing Director (§ 35a GmbHG)",
    fRegistrationId: "Commercial Register / HRB / SIREN (BT-30)",
    fStreet: "Street & House Number (BT-35)",
    fPostalCode: "Postal Code",
    fCity: "City",
    fCountry: "Country",
    fVatId: "EU VAT ID (BT-31)",
    checkVies: "Check VIES",
    fTaxNumber: "National Tax Number / Steuernummer (BT-32)",
    fKleinunternehmer: "Kleinunternehmer (§ 19 UStG) — VAT-exempt small business",
    fElectronicAddress: "Electronic Address / Endpoint (BT-34)",
    fContactName: "Billing Contact Name (BG-6 / BT-41)",
    fContactPhone: "Contact Phone (BT-42)",
    fContactEmail: "Contact Email (BT-43)",
    fLogo: "Company Logo (for PDF/A-3 header, max 180 KB)",
    noLogo: "No logo",
    removeLogo: "Remove",
    designHeading: "Invoice Design (PDF branding)",
    fAccentColor: "Accent color",
    fAccentBand: "Show an accent band under the header",
    fFooterText: "Custom invoice footer line",
    designHint: "Branding applies to the human-readable PDF only — the embedded EN 16931 XML is never changed.",
    invoicingTitle: "Invoicing Defaults, Sequential Numbering & SEPA Banking (BG-16)",
    invoicingDesc: "IBAN is validated using ISO 13616 MOD-97 on both client and server.",
    fIban: "IBAN (BT-84)",
    ibanValid: "✓ Valid ISO 13616 MOD-97 IBAN checksum",
    ibanInvalid: "✗ Invalid IBAN checksum — server will reject invalid IBANs",
    fBic: "BIC (BT-86)",
    fAccountHolder: "Account Holder (BT-85)",
    fInvoicePrefix: "Invoice Prefix",
    fCreditPrefix: "Credit Note Prefix (TypeCode 381)",
    fNextSeq: "Next Sequence Number",
    nextInvoice: "Next invoice:",
    fDefaultFormat: "Default Format",
    fDocLanguage: "Default Document Language",
    fDueDays: "Default Payment Due Days",
    fRetention: "GoBD Archive Retention Period",
    retention8: "8 Years (Germany BEG IV / § 147 AO)",
    retention10: "10 Years (France / Commercial Code)",
    fPaymentTerms: "Default Payment Terms (BT-20)",
    fFooterNotes: "Default Invoice Footer Notes (BT-22)",
    rotatedSecret: (provider) => `New ${provider} signing secret (copy now — shown once):`,
    copy: "Copy",
    stripeTitle: "Stripe E-Invoice Bridge",
    stripeDesc: "Tenant-scoped endpoint. Every request is verified with HMAC-SHA256 + 5-min replay protection.",
    wooTitle: "WooCommerce Plugin Bridge",
    wooDesc: "Paste this URL & signing secret into WooCommerce → NormInvoice EU E-Invoice.",
    shopifyTitle: "Shopify Order Bridge",
    shopifyDesc: "Add this URL as an orders/paid webhook in Shopify; verified with the app's HMAC-SHA256 signing secret.",
    shopifyUrlLabel: "Your Shopify Webhook URL",
    shopifyPlaceholder: "Paste Shopify webhook secret…",
    stripeUrlLabel: "Your Stripe Webhook URL",
    wooUrlLabel: "Your WooCommerce Webhook URL",
    storedSecret: "Stored secret:",
    notSet: "Not set",
    save: "Save",
    rotateSecret: "Generate / Rotate Secret",
    stripePlaceholder: "Paste Stripe whsec_...",
    wooPlaceholder: "Custom signing secret...",
    statusConnected: "Connected",
    statusNotConnected: "Not connected",
    disconnect: "Disconnect",
    sendTestEvent: "Send test event",
    testNeedsSecret: "Save a signing secret first",
    confirmDisconnect: (p) => `Disconnect ${p}? Incoming webhooks will be rejected until you reconnect.`,
    stripeEventsHint: "In Stripe, subscribe this endpoint to: invoice.finalized, invoice.payment_succeeded, credit_note.created.",
    wooEventsHint: "In WooCommerce, add a webhook on \"Order updated/completed\" pointing to this URL with the signing secret.",
    shopifyEventsHint: "In Shopify, add a webhook for \"Order payment\" (orders/paid) pointing to this URL.",
    tTestEventCreated: (p, inv) => `${p} test event processed — created invoice ${inv}.`,
    tTestEventFailed: "Test event failed.",
    accountantTitle: "Accountant Auto-CC Email",
    accountantDesc: "Automatically CC your German Steuerberater or French Expert-comptable whenever an e-invoice is emailed.",
    saveCc: "Save CC",
    fAccountantCc: "Accountant CC Email",
    logsTitle: "Recent Webhook Delivery Logs",
    logsEmpty: "No webhook deliveries logged for your workspace yet.",
    thTime: "Time",
    thProvider: "Provider",
    thEvent: "Event",
    thHttp: "HTTP",
    thSummary: "Summary",
    inviteTitle: "Invite Team Member or Tax Advisor",
    inviteDesc: "Assign least-privilege RBAC roles (Owner, Admin, Accountant read/export, Member).",
    fEmail: "Email *",
    fFullName: "Full Name",
    fRole: "Role",
    roleAccountant: "Accountant (Read & Export)",
    roleMember: "Member (Create Invoices)",
    roleAdmin: "Admin (Manage Settings)",
    roleOwner: "Owner (Full Access)",
    invite: "Invite",
    membersTitle: (n) => `Workspace Members (${n})`,
    thMember: "Member",
    thRole: "Role",
    thJoined: "Joined",
    thAction: "Action",
    remove: "Remove",
    removeMemberConfirm: "Remove this team member from your workspace?",
    keyCreatedAlert: "Copy your new API key now — it is hashed with SHA-256 and will never be shown again:",
    generateKeyTitle: "Generate Tenant-Scoped API Key",
    generateKeyDesc: "Use as Authorization: Bearer ni_live_... against /api/v1/validate, /api/v1/invoices, and /api/v1/exports/*.",
    fKeyLabel: "Key Label",
    createKey: "Create API Key",
    issuedKeys: (n) => `Issued Keys (${n})`,
    keysEmpty: "No API keys created yet.",
    thName: "Name",
    thPrefix: "Prefix",
    thScopes: "Scopes",
    thStatus: "Status",
    statusRevoked: "Revoked",
    statusActive: "Active",
    revoke: "Revoke",
    revokeConfirm: "Revoke this API key immediately? Any clients using it will receive HTTP 401.",
    subTitle: "Current Subscription & Monthly Usage",
    cancelRenewal: "Cancel Renewal",
    cancelRenewalConfirm: "Cancel upcoming subscription renewal? Your current access remains active through the end of the period.",
    activePlan: "Active Plan",
    trial15: "15-Day Free Trial",
    trialDaysLeft: (n) => `${n} day${n === 1 ? "" : "s"} left · No credit card required`,
    renewalCancelled: "Renewal cancelled — access continues until end of current billing cycle.",
    finalizedThisMonth: "Finalized E-Invoices This Month",
    recommended: "Recommended",
    currentPlan: "Current Plan",
    switchTo: (name) => `Switch to ${name}`,
    planFreeDesc: "Ongoing free validation & occasional invoices",
    planStarterDesc: "Freelancers & Kleinunternehmer: inbox & SEPA pay links",
    planSoloDesc: "Main plan: recurring, inbox, automations & DATEV/FEC",
    planBusinessDesc: "Stripe, WooCommerce, multi-user RBAC & GoBD",
    planAgencyDesc: "High-volume, multi-client & REST API teams",
    quotaInvoices: (n) => `${n} invoices / mo`,
    changePwTitle: "Change Account Password",
    changePwDesc: "Hashed with scrypt (per-user random salt).",
    fCurrentPw: "Current Password",
    fNewPw: "New Password (min 8 chars, letters + numbers)",
    updatePw: "Update Password",
    gdprTitle: "GDPR Data Portability (Art. 20) & Erasure (Art. 17)",
    gdprDesc: "Full sovereignty over your company data hosted in the EU.",
    gdprExport: "Download Full GDPR Art. 20 JSON Export",
    dangerZone: "Danger Zone — Permanent Workspace Erasure (Art. 17 GDPR)",
    dangerText: "Permanently deletes your organization, customers, invoices, API keys, and audit logs. Export your GoBD archive first!",
    deletePlaceholder: "Type DELETE_MY_WORKSPACE",
    deleteBtn: "Delete",
    chainTitle: "Live GoBD SHA-256 Audit Hash-Chain Integrity",
    chainVerified: (n) => `VERIFIED — All ${n} append-only events cryptographically linked with zero tampering.`,
    chainPending: "Verification pending",
    reverify: "Re-verify Chain",
    thRef: "Ref",
    thActor: "Actor",
    thHash: "SHA-256 Event Hash",
    twoFaTitle: "Two-Factor Authentication (2FA)",
    twoFaDesc: "Add an authenticator-app code to your login for strong account protection.",
    twoFaEnabledSaveCodes: "2FA is now enabled. Save these one-time backup codes somewhere safe — each works once if you lose your device.",
    twoFaSavedCodes: "I've saved my backup codes",
    twoFaScanStep: "1. Scan this QR in your authenticator app (Google Authenticator, Authy, 1Password…), or enter the key manually.",
    twoFaManualKey: "Manual key:",
    twoFaEnterCodeStep: "2. Enter the 6-digit code to confirm",
    twoFaVerifyEnable: "Verify & enable",
    twoFaCancel: "Cancel",
    twoFaOnBadge: (n) => `✓ 2FA is ON · ${n} backup codes left`,
    twoFaDisablePwLabel: "Enter your account password to turn 2FA off",
    twoFaDisableBtn: "Disable 2FA",
    twoFaOffText: "2FA is currently off. When enabled, signing in also requires a one-time code from your phone.",
    twoFaEnableBtn: "Enable 2FA",
    tTwoFaEnabled: "Two-factor authentication enabled.",
    tTwoFaDisabled: "Two-factor authentication disabled.",
    tTwoFaNeedPw: "Enter your account password to disable 2FA.",
    tTwoFaDisableFailed: "Could not disable 2FA.",
    tTwoFaSetupFailed: "Setup failed",
    tTwoFaBadCode: "Invalid code — try again.",
    tSaved: "Settings saved and logged in GoBD audit trail.",
    tSaveFailed: "Save failed",
    tLoadFailed: "Failed to load settings",
    tViesFailed: "VIES failed",
    tLogoTooBig: "Logo must be smaller than 180 KB (PNG/JPG/SVG).",
    tIntegrationUpdated: (provider) => `${provider} integration updated (AES-256-GCM encrypted at rest).`,
    tIntegrationFailed: "Integration update failed",
    tMemberInvited: "Team member invited.",
    tInviteFailed: "Invite failed",
    tMemberRemoved: "Member removed.",
    tRemoveFailed: "Remove failed",
    tKeyCreationFailed: "Key creation failed",
    tKeyRevoked: "API key revoked.",
    tRevokeFailed: "Revoke failed",
    tPlanSwitched: (tier) => `Switched to ${tier}.`,
    tPlanFailed: "Plan update failed",
    tPwUpdated: "Password updated securely with scrypt.",
    tPwFailed: "Password change failed",
    tDeleteTypeError: 'Type "DELETE_MY_WORKSPACE" exactly to confirm.',
    tDeletionFailed: "Deletion failed",
    tCopied: "Copied to clipboard.",
    tCancellationFailed: "Cancellation failed",
  },
  de: {
    pageTitle: "Workspace-Einstellungen",
    pageSubtitle: "Konfigurieren Sie Ihr EN-16931-Rechtsprofil, SEPA-Bankdaten, fortlaufende Nummerierung, Mandanten-Webhooks, Team-RBAC, API-Schlüssel, Abrechnung und DSGVO-Kontrollen.",
    saveChanges: "Änderungen speichern",
    loading: "Workspace-Einstellungen werden geladen…",
    tabCompany: "Firma & Steuer",
    tabInvoicing: "Rechnung & Bank",
    tabIntegrations: "Integrationen",
    tabTeam: "Team & RBAC",
    tabApiKeys: "API-Schlüssel",
    tabBilling: "Abrechnung & Kontingent",
    tabSecurity: "Sicherheit & DSGVO",
    companyTitle: "Rechtliches & steuerliches Firmenprofil (EN 16931 BG-4)",
    companyDesc: "Wird automatisch in jedes ausgestellte ZUGFeRD-, Factur-X-, XRechnung- & Peppol-Dokument eingebettet.",
    fLegalName: "Rechtlicher Firmenname (BT-27) *",
    fTradingName: "Handelsname (BT-28)",
    fManagingDirector: "Geschäftsführer (§ 35a GmbHG)",
    fRegistrationId: "Handelsregister / HRB / SIREN (BT-30)",
    fStreet: "Straße & Hausnummer (BT-35)",
    fPostalCode: "PLZ",
    fCity: "Stadt",
    fCountry: "Land",
    fVatId: "EU-USt-IdNr. (BT-31)",
    checkVies: "VIES prüfen",
    fTaxNumber: "Nationale Steuernummer (BT-32)",
    fKleinunternehmer: "Kleinunternehmer (§ 19 UStG) — umsatzsteuerbefreit",
    fElectronicAddress: "Elektronische Adresse / Endpunkt (BT-34)",
    fContactName: "Name Rechnungskontakt (BG-6 / BT-41)",
    fContactPhone: "Kontakttelefon (BT-42)",
    fContactEmail: "Kontakt-E-Mail (BT-43)",
    fLogo: "Firmenlogo (für PDF/A-3-Kopf, max. 180 KB)",
    noLogo: "Kein Logo",
    removeLogo: "Entfernen",
    designHeading: "Rechnungsdesign (PDF-Branding)",
    fAccentColor: "Akzentfarbe",
    fAccentBand: "Akzentleiste unter der Kopfzeile anzeigen",
    fFooterText: "Eigene Fußzeile der Rechnung",
    designHint: "Das Branding gilt nur für das lesbare PDF — die eingebettete EN-16931-XML wird nie verändert.",
    invoicingTitle: "Rechnungsvorgaben, fortlaufende Nummerierung & SEPA-Bankdaten (BG-16)",
    invoicingDesc: "Die IBAN wird per ISO 13616 MOD-97 auf Client und Server geprüft.",
    fIban: "IBAN (BT-84)",
    ibanValid: "✓ Gültige ISO-13616-MOD-97-IBAN-Prüfsumme",
    ibanInvalid: "✗ Ungültige IBAN-Prüfsumme — der Server weist ungültige IBANs ab",
    fBic: "BIC (BT-86)",
    fAccountHolder: "Kontoinhaber (BT-85)",
    fInvoicePrefix: "Rechnungspräfix",
    fCreditPrefix: "Gutschriftspräfix (TypeCode 381)",
    fNextSeq: "Nächste laufende Nummer",
    nextInvoice: "Nächste Rechnung:",
    fDefaultFormat: "Standardformat",
    fDocLanguage: "Standard-Dokumentsprache",
    fDueDays: "Standard-Zahlungsziel (Tage)",
    fRetention: "GoBD-Archiv-Aufbewahrungsfrist",
    retention8: "8 Jahre (Deutschland BEG IV / § 147 AO)",
    retention10: "10 Jahre (Frankreich / Handelsgesetzbuch)",
    fPaymentTerms: "Standard-Zahlungsbedingungen (BT-20)",
    fFooterNotes: "Standard-Rechnungsfußnoten (BT-22)",
    rotatedSecret: (provider) => `Neues ${provider}-Signaturgeheimnis (jetzt kopieren — nur einmal sichtbar):`,
    copy: "Kopieren",
    stripeTitle: "Stripe-E-Rechnungs-Bridge",
    stripeDesc: "Mandantenbezogener Endpunkt. Jede Anfrage wird mit HMAC-SHA256 + 5-Min-Replay-Schutz geprüft.",
    wooTitle: "WooCommerce-Plugin-Bridge",
    wooDesc: "Fügen Sie diese URL & das Signaturgeheimnis in WooCommerce → NormInvoice EU E-Invoice ein.",
    shopifyTitle: "Shopify-Bestell-Bridge",
    shopifyDesc: "Fügen Sie diese URL als orders/paid-Webhook in Shopify hinzu; verifiziert mit dem HMAC-SHA256-Signaturgeheimnis der App.",
    shopifyUrlLabel: "Ihre Shopify-Webhook-URL",
    shopifyPlaceholder: "Shopify-Webhook-Geheimnis einfügen…",
    stripeUrlLabel: "Ihre Stripe-Webhook-URL",
    wooUrlLabel: "Ihre WooCommerce-Webhook-URL",
    storedSecret: "Gespeichertes Geheimnis:",
    notSet: "Nicht gesetzt",
    save: "Speichern",
    rotateSecret: "Geheimnis erzeugen / erneuern",
    stripePlaceholder: "Stripe whsec_... einfügen",
    wooPlaceholder: "Eigenes Signaturgeheimnis...",
    statusConnected: "Verbunden",
    statusNotConnected: "Nicht verbunden",
    disconnect: "Trennen",
    sendTestEvent: "Testereignis senden",
    testNeedsSecret: "Zuerst ein Signaturgeheimnis speichern",
    confirmDisconnect: (p) => `${p} trennen? Eingehende Webhooks werden abgelehnt, bis Sie erneut verbinden.`,
    stripeEventsHint: "Abonnieren Sie diesen Endpunkt in Stripe für: invoice.finalized, invoice.payment_succeeded, credit_note.created.",
    wooEventsHint: "Fügen Sie in WooCommerce einen Webhook für \"Bestellung aktualisiert/abgeschlossen\" mit dieser URL und dem Signaturgeheimnis hinzu.",
    shopifyEventsHint: "Fügen Sie in Shopify einen Webhook für \"Bestellung bezahlt\" (orders/paid) mit dieser URL hinzu.",
    tTestEventCreated: (p, inv) => `${p}-Testereignis verarbeitet — Rechnung ${inv} erstellt.`,
    tTestEventFailed: "Testereignis fehlgeschlagen.",
    accountantTitle: "Automatische Steuerberater-CC-E-Mail",
    accountantDesc: "Setzt Ihren Steuerberater automatisch auf CC, sobald eine E-Rechnung per E-Mail versendet wird.",
    saveCc: "CC speichern",
    fAccountantCc: "Steuerberater-CC-E-Mail",
    logsTitle: "Letzte Webhook-Zustellprotokolle",
    logsEmpty: "Noch keine Webhook-Zustellungen für Ihren Workspace protokolliert.",
    thTime: "Zeit",
    thProvider: "Anbieter",
    thEvent: "Ereignis",
    thHttp: "HTTP",
    thSummary: "Zusammenfassung",
    inviteTitle: "Teammitglied oder Steuerberater einladen",
    inviteDesc: "Weisen Sie restriktive RBAC-Rollen zu (Inhaber, Admin, Steuerberater Lesen/Export, Mitglied).",
    fEmail: "E-Mail *",
    fFullName: "Vollständiger Name",
    fRole: "Rolle",
    roleAccountant: "Steuerberater (Lesen & Export)",
    roleMember: "Mitglied (Rechnungen erstellen)",
    roleAdmin: "Admin (Einstellungen verwalten)",
    roleOwner: "Inhaber (Vollzugriff)",
    invite: "Einladen",
    membersTitle: (n) => `Workspace-Mitglieder (${n})`,
    thMember: "Mitglied",
    thRole: "Rolle",
    thJoined: "Beigetreten",
    thAction: "Aktion",
    remove: "Entfernen",
    removeMemberConfirm: "Dieses Teammitglied aus Ihrem Workspace entfernen?",
    keyCreatedAlert: "Kopieren Sie Ihren neuen API-Schlüssel jetzt — er wird mit SHA-256 gehasht und nie wieder angezeigt:",
    generateKeyTitle: "Mandantenbezogenen API-Schlüssel erzeugen",
    generateKeyDesc: "Als Authorization: Bearer ni_live_... für /api/v1/validate, /api/v1/invoices und /api/v1/exports/* verwenden.",
    fKeyLabel: "Schlüsselbezeichnung",
    createKey: "API-Schlüssel erstellen",
    issuedKeys: (n) => `Ausgestellte Schlüssel (${n})`,
    keysEmpty: "Noch keine API-Schlüssel erstellt.",
    thName: "Name",
    thPrefix: "Präfix",
    thScopes: "Berechtigungen",
    thStatus: "Status",
    statusRevoked: "Widerrufen",
    statusActive: "Aktiv",
    revoke: "Widerrufen",
    revokeConfirm: "Diesen API-Schlüssel sofort widerrufen? Clients, die ihn verwenden, erhalten HTTP 401.",
    subTitle: "Aktuelles Abonnement & monatliche Nutzung",
    cancelRenewal: "Verlängerung kündigen",
    cancelRenewalConfirm: "Bevorstehende Abo-Verlängerung kündigen? Ihr aktueller Zugang bleibt bis zum Ende des Zeitraums aktiv.",
    activePlan: "Aktiver Tarif",
    trial15: "15-tägige Testphase",
    trialDaysLeft: (n) => `noch ${n} Tag${n === 1 ? "" : "e"} · keine Kreditkarte erforderlich`,
    renewalCancelled: "Verlängerung gekündigt — Zugang bis zum Ende des aktuellen Abrechnungszeitraums.",
    finalizedThisMonth: "Finalisierte E-Rechnungen diesen Monat",
    recommended: "Empfohlen",
    currentPlan: "Aktueller Tarif",
    switchTo: (name) => `Zu ${name} wechseln`,
    planFreeDesc: "Dauerhaft kostenlose Prüfung & gelegentliche Rechnungen",
    planStarterDesc: "Freiberufler & Kleinunternehmer: Posteingang & SEPA-Zahllinks",
    planSoloDesc: "Haupttarif: wiederkehrend, Posteingang, Automatisierung & DATEV/FEC",
    planBusinessDesc: "Stripe, WooCommerce, Mehrbenutzer-RBAC & GoBD",
    planAgencyDesc: "Hohes Volumen, Mehrmandanten & REST-API-Teams",
    quotaInvoices: (n) => `${n} Rechnungen / Mon.`,
    changePwTitle: "Konto-Passwort ändern",
    changePwDesc: "Gehasht mit scrypt (zufälliger Salt pro Nutzer).",
    fCurrentPw: "Aktuelles Passwort",
    fNewPw: "Neues Passwort (mind. 8 Zeichen, Buchstaben + Zahlen)",
    updatePw: "Passwort aktualisieren",
    gdprTitle: "DSGVO-Datenportabilität (Art. 20) & Löschung (Art. 17)",
    gdprDesc: "Volle Hoheit über Ihre in der EU gehosteten Firmendaten.",
    gdprExport: "Vollständigen DSGVO-Art.-20-JSON-Export herunterladen",
    dangerZone: "Gefahrenzone — Dauerhafte Workspace-Löschung (Art. 17 DSGVO)",
    dangerText: "Löscht dauerhaft Ihre Organisation, Kunden, Rechnungen, API-Schlüssel und Audit-Logs. Exportieren Sie zuerst Ihr GoBD-Archiv!",
    deletePlaceholder: "DELETE_MY_WORKSPACE eingeben",
    deleteBtn: "Löschen",
    chainTitle: "Live-GoBD-SHA-256-Audit-Hash-Ketten-Integrität",
    chainVerified: (n) => `VERIFIZIERT — Alle ${n} anfüg-nur-Ereignisse kryptografisch verkettet, keine Manipulation.`,
    chainPending: "Verifizierung ausstehend",
    reverify: "Kette erneut prüfen",
    thRef: "Ref.",
    thActor: "Akteur",
    thHash: "SHA-256-Ereignis-Hash",
    twoFaTitle: "Zwei-Faktor-Authentifizierung (2FA)",
    twoFaDesc: "Fügen Sie Ihrem Login einen Authenticator-App-Code für einen starken Kontoschutz hinzu.",
    twoFaEnabledSaveCodes: "2FA ist jetzt aktiviert. Bewahren Sie diese einmaligen Backup-Codes sicher auf — jeder funktioniert einmal, falls Sie Ihr Gerät verlieren.",
    twoFaSavedCodes: "Ich habe meine Backup-Codes gespeichert",
    twoFaScanStep: "1. Scannen Sie diesen QR-Code in Ihrer Authenticator-App (Google Authenticator, Authy, 1Password…) oder geben Sie den Schlüssel manuell ein.",
    twoFaManualKey: "Manueller Schlüssel:",
    twoFaEnterCodeStep: "2. Geben Sie zur Bestätigung den 6-stelligen Code ein",
    twoFaVerifyEnable: "Prüfen & aktivieren",
    twoFaCancel: "Abbrechen",
    twoFaOnBadge: (n) => `✓ 2FA ist AN · ${n} Backup-Codes übrig`,
    twoFaDisablePwLabel: "Geben Sie Ihr Konto-Passwort ein, um 2FA zu deaktivieren",
    twoFaDisableBtn: "2FA deaktivieren",
    twoFaOffText: "2FA ist derzeit deaktiviert. Wenn aktiviert, ist bei der Anmeldung zusätzlich ein Einmalcode von Ihrem Telefon erforderlich.",
    twoFaEnableBtn: "2FA aktivieren",
    tTwoFaEnabled: "Zwei-Faktor-Authentifizierung aktiviert.",
    tTwoFaDisabled: "Zwei-Faktor-Authentifizierung deaktiviert.",
    tTwoFaNeedPw: "Geben Sie Ihr Konto-Passwort ein, um 2FA zu deaktivieren.",
    tTwoFaDisableFailed: "2FA konnte nicht deaktiviert werden.",
    tTwoFaSetupFailed: "Einrichtung fehlgeschlagen",
    tTwoFaBadCode: "Ungültiger Code — bitte erneut versuchen.",
    tSaved: "Einstellungen gespeichert und im GoBD-Audit-Trail protokolliert.",
    tSaveFailed: "Speichern fehlgeschlagen",
    tLoadFailed: "Einstellungen konnten nicht geladen werden",
    tViesFailed: "VIES fehlgeschlagen",
    tLogoTooBig: "Das Logo muss kleiner als 180 KB sein (PNG/JPG/SVG).",
    tIntegrationUpdated: (provider) => `${provider}-Integration aktualisiert (AES-256-GCM verschlüsselt gespeichert).`,
    tIntegrationFailed: "Integrationsaktualisierung fehlgeschlagen",
    tMemberInvited: "Teammitglied eingeladen.",
    tInviteFailed: "Einladung fehlgeschlagen",
    tMemberRemoved: "Mitglied entfernt.",
    tRemoveFailed: "Entfernen fehlgeschlagen",
    tKeyCreationFailed: "Schlüsselerstellung fehlgeschlagen",
    tKeyRevoked: "API-Schlüssel widerrufen.",
    tRevokeFailed: "Widerruf fehlgeschlagen",
    tPlanSwitched: (tier) => `Zu ${tier} gewechselt.`,
    tPlanFailed: "Tarifänderung fehlgeschlagen",
    tPwUpdated: "Passwort sicher mit scrypt aktualisiert.",
    tPwFailed: "Passwortänderung fehlgeschlagen",
    tDeleteTypeError: 'Geben Sie exakt „DELETE_MY_WORKSPACE" zur Bestätigung ein.',
    tDeletionFailed: "Löschung fehlgeschlagen",
    tCopied: "In die Zwischenablage kopiert.",
    tCancellationFailed: "Kündigung fehlgeschlagen",
  },
  fr: {
    pageTitle: "Paramètres de l'espace",
    pageSubtitle: "Configurez votre profil légal EN 16931, vos coordonnées bancaires SEPA, la numérotation séquentielle, les webhooks, le RBAC d'équipe, les clés API, la facturation et les contrôles RGPD.",
    saveChanges: "Enregistrer les modifications",
    loading: "Chargement des paramètres de l'espace…",
    tabCompany: "Entreprise & fiscalité",
    tabInvoicing: "Facturation & banque",
    tabIntegrations: "Intégrations",
    tabTeam: "Équipe & RBAC",
    tabApiKeys: "Clés API",
    tabBilling: "Facturation & quota",
    tabSecurity: "Sécurité & RGPD",
    companyTitle: "Profil légal & fiscal de l'entreprise (EN 16931 BG-4)",
    companyDesc: "Intégré automatiquement à chaque document ZUGFeRD, Factur-X, XRechnung & Peppol que vous émettez.",
    fLegalName: "Raison sociale (BT-27) *",
    fTradingName: "Nom commercial (BT-28)",
    fManagingDirector: "Gérant (§ 35a GmbHG)",
    fRegistrationId: "Registre du commerce / HRB / SIREN (BT-30)",
    fStreet: "Rue & numéro (BT-35)",
    fPostalCode: "Code postal",
    fCity: "Ville",
    fCountry: "Pays",
    fVatId: "N° de TVA UE (BT-31)",
    checkVies: "Vérifier VIES",
    fTaxNumber: "Numéro fiscal national (BT-32)",
    fKleinunternehmer: "Franchise en base (§ 19 UStG) — petite entreprise exonérée de TVA",
    fElectronicAddress: "Adresse électronique / point de terminaison (BT-34)",
    fContactName: "Nom du contact de facturation (BG-6 / BT-41)",
    fContactPhone: "Téléphone du contact (BT-42)",
    fContactEmail: "E-mail du contact (BT-43)",
    fLogo: "Logo de l'entreprise (en-tête PDF/A-3, max 180 Ko)",
    noLogo: "Aucun logo",
    removeLogo: "Supprimer",
    designHeading: "Design de facture (branding PDF)",
    fAccentColor: "Couleur d'accent",
    fAccentBand: "Afficher une bande d'accent sous l'en-tête",
    fFooterText: "Ligne de pied de page personnalisée",
    designHint: "Le branding s'applique uniquement au PDF lisible — le XML EN 16931 intégré n'est jamais modifié.",
    invoicingTitle: "Valeurs par défaut de facturation, numérotation séquentielle & banque SEPA (BG-16)",
    invoicingDesc: "L'IBAN est validé via ISO 13616 MOD-97 côté client et serveur.",
    fIban: "IBAN (BT-84)",
    ibanValid: "✓ Somme de contrôle IBAN ISO 13616 MOD-97 valide",
    ibanInvalid: "✗ Somme de contrôle IBAN invalide — le serveur rejettera les IBAN invalides",
    fBic: "BIC (BT-86)",
    fAccountHolder: "Titulaire du compte (BT-85)",
    fInvoicePrefix: "Préfixe de facture",
    fCreditPrefix: "Préfixe d'avoir (TypeCode 381)",
    fNextSeq: "Prochain numéro de séquence",
    nextInvoice: "Prochaine facture :",
    fDefaultFormat: "Format par défaut",
    fDocLanguage: "Langue de document par défaut",
    fDueDays: "Délai de paiement par défaut (jours)",
    fRetention: "Durée de conservation de l'archive GoBD",
    retention8: "8 ans (Allemagne BEG IV / § 147 AO)",
    retention10: "10 ans (France / Code de commerce)",
    fPaymentTerms: "Conditions de paiement par défaut (BT-20)",
    fFooterNotes: "Notes de bas de facture par défaut (BT-22)",
    rotatedSecret: (provider) => `Nouveau secret de signature ${provider} (copiez maintenant — affiché une seule fois) :`,
    copy: "Copier",
    stripeTitle: "Passerelle e-facture Stripe",
    stripeDesc: "Point de terminaison par locataire. Chaque requête est vérifiée avec HMAC-SHA256 + protection anti-rejeu de 5 min.",
    wooTitle: "Passerelle plugin WooCommerce",
    wooDesc: "Collez cette URL & ce secret de signature dans WooCommerce → NormInvoice EU E-Invoice.",
    shopifyTitle: "Passerelle de commandes Shopify",
    shopifyDesc: "Ajoutez cette URL comme webhook orders/paid dans Shopify ; vérifiée avec le secret de signature HMAC-SHA256 de l'app.",
    shopifyUrlLabel: "Votre URL de webhook Shopify",
    shopifyPlaceholder: "Coller le secret du webhook Shopify…",
    stripeUrlLabel: "Votre URL de webhook Stripe",
    wooUrlLabel: "Votre URL de webhook WooCommerce",
    storedSecret: "Secret stocké :",
    notSet: "Non défini",
    save: "Enregistrer",
    rotateSecret: "Générer / renouveler le secret",
    stripePlaceholder: "Coller Stripe whsec_...",
    wooPlaceholder: "Secret de signature personnalisé...",
    statusConnected: "Connecté",
    statusNotConnected: "Non connecté",
    disconnect: "Déconnecter",
    sendTestEvent: "Envoyer un événement test",
    testNeedsSecret: "Enregistrez d'abord un secret de signature",
    confirmDisconnect: (p) => `Déconnecter ${p} ? Les webhooks entrants seront rejetés jusqu'à la reconnexion.`,
    stripeEventsHint: "Dans Stripe, abonnez ce point de terminaison à : invoice.finalized, invoice.payment_succeeded, credit_note.created.",
    wooEventsHint: "Dans WooCommerce, ajoutez un webhook sur « Commande mise à jour/terminée » pointant vers cette URL avec le secret de signature.",
    shopifyEventsHint: "Dans Shopify, ajoutez un webhook pour « Commande payée » (orders/paid) pointant vers cette URL.",
    tTestEventCreated: (p, inv) => `Événement test ${p} traité — facture ${inv} créée.`,
    tTestEventFailed: "L'événement test a échoué.",
    accountantTitle: "E-mail de copie automatique au comptable",
    accountantDesc: "Met automatiquement votre expert-comptable en copie dès qu'une e-facture est envoyée par e-mail.",
    saveCc: "Enregistrer la copie",
    fAccountantCc: "E-mail de copie comptable",
    logsTitle: "Journaux de livraison de webhooks récents",
    logsEmpty: "Aucune livraison de webhook enregistrée pour votre espace pour l'instant.",
    thTime: "Heure",
    thProvider: "Fournisseur",
    thEvent: "Événement",
    thHttp: "HTTP",
    thSummary: "Résumé",
    inviteTitle: "Inviter un membre d'équipe ou un conseiller fiscal",
    inviteDesc: "Attribuez des rôles RBAC à moindre privilège (Propriétaire, Admin, Comptable lecture/export, Membre).",
    fEmail: "E-mail *",
    fFullName: "Nom complet",
    fRole: "Rôle",
    roleAccountant: "Comptable (lecture & export)",
    roleMember: "Membre (créer des factures)",
    roleAdmin: "Admin (gérer les paramètres)",
    roleOwner: "Propriétaire (accès complet)",
    invite: "Inviter",
    membersTitle: (n) => `Membres de l'espace (${n})`,
    thMember: "Membre",
    thRole: "Rôle",
    thJoined: "Rejoint le",
    thAction: "Action",
    remove: "Supprimer",
    removeMemberConfirm: "Retirer ce membre de votre espace ?",
    keyCreatedAlert: "Copiez votre nouvelle clé API maintenant — elle est hachée en SHA-256 et ne sera plus jamais affichée :",
    generateKeyTitle: "Générer une clé API par locataire",
    generateKeyDesc: "À utiliser comme Authorization: Bearer ni_live_... sur /api/v1/validate, /api/v1/invoices et /api/v1/exports/*.",
    fKeyLabel: "Libellé de la clé",
    createKey: "Créer une clé API",
    issuedKeys: (n) => `Clés émises (${n})`,
    keysEmpty: "Aucune clé API créée pour l'instant.",
    thName: "Nom",
    thPrefix: "Préfixe",
    thScopes: "Portées",
    thStatus: "Statut",
    statusRevoked: "Révoquée",
    statusActive: "Active",
    revoke: "Révoquer",
    revokeConfirm: "Révoquer cette clé API immédiatement ? Tout client l'utilisant recevra HTTP 401.",
    subTitle: "Abonnement actuel & utilisation mensuelle",
    cancelRenewal: "Annuler le renouvellement",
    cancelRenewalConfirm: "Annuler le prochain renouvellement d'abonnement ? Votre accès actuel reste actif jusqu'à la fin de la période.",
    activePlan: "Offre active",
    trial15: "Essai gratuit de 15 jours",
    trialDaysLeft: (n) => `${n} jour${n === 1 ? "" : "s"} restant${n === 1 ? "" : "s"} · sans carte bancaire`,
    renewalCancelled: "Renouvellement annulé — l'accès continue jusqu'à la fin du cycle de facturation actuel.",
    finalizedThisMonth: "E-factures finalisées ce mois-ci",
    recommended: "Recommandé",
    currentPlan: "Offre actuelle",
    switchTo: (name) => `Passer à ${name}`,
    planFreeDesc: "Validation gratuite permanente & factures occasionnelles",
    planStarterDesc: "Indépendants & micro-entreprises : boîte de réception & liens SEPA",
    planSoloDesc: "Offre principale : récurrent, boîte de réception, automatisations & DATEV/FEC",
    planBusinessDesc: "Stripe, WooCommerce, RBAC multi-utilisateurs & GoBD",
    planAgencyDesc: "Gros volume, multi-clients & équipes API REST",
    quotaInvoices: (n) => `${n} factures / mois`,
    changePwTitle: "Changer le mot de passe du compte",
    changePwDesc: "Haché avec scrypt (sel aléatoire par utilisateur).",
    fCurrentPw: "Mot de passe actuel",
    fNewPw: "Nouveau mot de passe (min. 8 caractères, lettres + chiffres)",
    updatePw: "Mettre à jour le mot de passe",
    gdprTitle: "Portabilité des données RGPD (art. 20) & effacement (art. 17)",
    gdprDesc: "Pleine souveraineté sur vos données d'entreprise hébergées dans l'UE.",
    gdprExport: "Télécharger l'export JSON RGPD art. 20 complet",
    dangerZone: "Zone de danger — effacement permanent de l'espace (art. 17 RGPD)",
    dangerText: "Supprime définitivement votre organisation, clients, factures, clés API et journaux d'audit. Exportez d'abord votre archive GoBD !",
    deletePlaceholder: "Saisir DELETE_MY_WORKSPACE",
    deleteBtn: "Supprimer",
    chainTitle: "Intégrité de la chaîne de hachage d'audit GoBD SHA-256 en direct",
    chainVerified: (n) => `VÉRIFIÉ — Les ${n} événements en ajout seul sont liés cryptographiquement, sans altération.`,
    chainPending: "Vérification en attente",
    reverify: "Revérifier la chaîne",
    thRef: "Réf.",
    thActor: "Acteur",
    thHash: "Hachage d'événement SHA-256",
    twoFaTitle: "Authentification à deux facteurs (2FA)",
    twoFaDesc: "Ajoutez un code d'application d'authentification à votre connexion pour une protection renforcée du compte.",
    twoFaEnabledSaveCodes: "La 2FA est maintenant activée. Conservez ces codes de secours à usage unique en lieu sûr — chacun fonctionne une fois si vous perdez votre appareil.",
    twoFaSavedCodes: "J'ai enregistré mes codes de secours",
    twoFaScanStep: "1. Scannez ce QR code dans votre application d'authentification (Google Authenticator, Authy, 1Password…) ou saisissez la clé manuellement.",
    twoFaManualKey: "Clé manuelle :",
    twoFaEnterCodeStep: "2. Saisissez le code à 6 chiffres pour confirmer",
    twoFaVerifyEnable: "Vérifier & activer",
    twoFaCancel: "Annuler",
    twoFaOnBadge: (n) => `✓ 2FA ACTIVÉE · ${n} codes de secours restants`,
    twoFaDisablePwLabel: "Saisissez le mot de passe de votre compte pour désactiver la 2FA",
    twoFaDisableBtn: "Désactiver la 2FA",
    twoFaOffText: "La 2FA est actuellement désactivée. Une fois activée, la connexion nécessite également un code à usage unique depuis votre téléphone.",
    twoFaEnableBtn: "Activer la 2FA",
    tTwoFaEnabled: "Authentification à deux facteurs activée.",
    tTwoFaDisabled: "Authentification à deux facteurs désactivée.",
    tTwoFaNeedPw: "Saisissez le mot de passe de votre compte pour désactiver la 2FA.",
    tTwoFaDisableFailed: "Impossible de désactiver la 2FA.",
    tTwoFaSetupFailed: "Échec de la configuration",
    tTwoFaBadCode: "Code invalide — réessayez.",
    tSaved: "Paramètres enregistrés et consignés dans la piste d'audit GoBD.",
    tSaveFailed: "Échec de l'enregistrement",
    tLoadFailed: "Échec du chargement des paramètres",
    tViesFailed: "Échec VIES",
    tLogoTooBig: "Le logo doit faire moins de 180 Ko (PNG/JPG/SVG).",
    tIntegrationUpdated: (provider) => `Intégration ${provider} mise à jour (chiffrée AES-256-GCM au repos).`,
    tIntegrationFailed: "Échec de la mise à jour de l'intégration",
    tMemberInvited: "Membre d'équipe invité.",
    tInviteFailed: "Échec de l'invitation",
    tMemberRemoved: "Membre supprimé.",
    tRemoveFailed: "Échec de la suppression",
    tKeyCreationFailed: "Échec de la création de la clé",
    tKeyRevoked: "Clé API révoquée.",
    tRevokeFailed: "Échec de la révocation",
    tPlanSwitched: (tier) => `Basculé vers ${tier}.`,
    tPlanFailed: "Échec de la mise à jour de l'offre",
    tPwUpdated: "Mot de passe mis à jour en toute sécurité avec scrypt.",
    tPwFailed: "Échec du changement de mot de passe",
    tDeleteTypeError: 'Saisissez exactement « DELETE_MY_WORKSPACE » pour confirmer.',
    tDeletionFailed: "Échec de la suppression",
    tCopied: "Copié dans le presse-papiers.",
    tCancellationFailed: "Échec de l'annulation",
  },
};

// ── Trust / Security center translations (bespoke page) ──
export interface TrustStrings {
  badge: string;
  title: string;
  intro: string;
  btnDpa: string;
  btnPrivacy: string;
  btnVerfahren: string;
  cards: Array<{ title: string; bullets: string[] }>;
}

export const TRUST_STRINGS: Record<AppLocale, TrustStrings> = {
  en: {
    badge: "EU Sovereign Infrastructure · Zero Tracking",
    title: "NormInvoice Trust, Security & EU Compliance Center",
    intro:
      "Electronic invoices contain sensitive financial and tax records. NormInvoice is engineered from the ground up for German GoBD, French Factur-X, and EU GDPR audits — with transparent cryptography, zero third-party tracking, and 100% hosting inside Germany.",
    btnDpa: "Read Art. 28 GDPR DPA (AVV)",
    btnPrivacy: "GDPR & TDDDG Privacy Policy",
    btnVerfahren: "Download GoBD Verfahrensdokumentation",
    cards: [
      {
        title: "100% Germany EU Data Residency",
        bullets: [
          "Compute, PostgreSQL 16 DB, and S3 WORM storage hosted exclusively in Falkenstein & Nuremberg, Germany (Hetzner Online GmbH).",
          "Zero cross-border invoice transfers outside the EEA and zero exposure to foreign extra-territorial data laws.",
          "100% locally self-hosted fonts (Inter & JetBrains Mono) — zero browser requests to Google Fonts CDN.",
        ],
      },
      {
        title: "Application & Cryptographic Security",
        bullets: [
          "Strict Content-Security-Policy (CSP), HSTS Preload, X-Frame-Options: DENY, and Same-Origin CSRF protection.",
          "AES-256-GCM authenticated encryption for stored integration credentials; scrypt password hashing; SHA-256 hashed Bearer API keys.",
          "5-minute replay-attack window + constant-time HMAC verification on Stripe, WooCommerce, and Paddle webhooks.",
        ],
      },
      {
        title: "GoBD & French Tax Audit Immutability",
        bullets: [
          "PostgreSQL 16 Row-Level Security (RLS) isolates every tenant transactionally via app.current_org_id.",
          "Append-only audit table protected by database-level BEFORE UPDATE OR DELETE triggers with SHA-256 hash chaining.",
          "Configurable 8-year (Germany BEG IV) or 10-year (France) S3 Object Lock WORM archive retention.",
        ],
      },
      {
        title: "Sandboxed Zero-Retention Validation",
        bullets: [
          "Public validator runs strictly in volatile RAM (tmpfs) inside zero-internet-egress containers — files are wiped immediately.",
          "Strict XXE / DTD rejection, 10 MB upload cap, Ghostscript -dSAFER sandboxing, and Excel CSV formula-injection neutralization.",
          "Official EN 16931 / KoSIT XRechnung 3.0.2 & veraPDF ISO 19005-3 PDF/A-3b validation pipeline.",
        ],
      },
    ],
  },
  de: {
    badge: "EU-souveräne Infrastruktur · Kein Tracking",
    title: "NormInvoice Trust-, Sicherheits- & EU-Compliance-Center",
    intro:
      "Elektronische Rechnungen enthalten sensible Finanz- und Steuerdaten. NormInvoice ist von Grund auf für deutsche GoBD-, französische Factur-X- und EU-DSGVO-Prüfungen ausgelegt — mit transparenter Kryptografie, ohne Drittanbieter-Tracking und mit 100 % Hosting in Deutschland.",
    btnDpa: "Art.-28-DSGVO-AVV lesen",
    btnPrivacy: "DSGVO- & TDDDG-Datenschutzerklärung",
    btnVerfahren: "GoBD-Verfahrensdokumentation herunterladen",
    cards: [
      {
        title: "100 % Datenhaltung in Deutschland (EU)",
        bullets: [
          "Rechenleistung, PostgreSQL-16-Datenbank und S3-WORM-Speicher ausschließlich in Falkenstein & Nürnberg, Deutschland (Hetzner Online GmbH) gehostet.",
          "Keine grenzüberschreitenden Rechnungsübermittlungen außerhalb des EWR und keine Exposition gegenüber ausländischen extraterritorialen Datengesetzen.",
          "100 % lokal selbstgehostete Schriftarten (Inter & JetBrains Mono) — keine Browser-Anfragen an das Google-Fonts-CDN.",
        ],
      },
      {
        title: "Anwendungs- & kryptografische Sicherheit",
        bullets: [
          "Strikte Content-Security-Policy (CSP), HSTS-Preload, X-Frame-Options: DENY und Same-Origin-CSRF-Schutz.",
          "AES-256-GCM-authentifizierte Verschlüsselung gespeicherter Integrations-Zugangsdaten; scrypt-Passwort-Hashing; SHA-256-gehashte Bearer-API-Schlüssel.",
          "5-Minuten-Replay-Schutzfenster + konstantzeitige HMAC-Verifizierung bei Stripe-, WooCommerce- und Paddle-Webhooks.",
        ],
      },
      {
        title: "GoBD- & französische Betriebsprüfungs-Unveränderbarkeit",
        bullets: [
          "PostgreSQL-16-Row-Level-Security (RLS) isoliert jeden Mandanten transaktional über app.current_org_id.",
          "Nur anfügbare Audit-Tabelle, geschützt durch Datenbank-Trigger BEFORE UPDATE OR DELETE mit SHA-256-Hash-Verkettung.",
          "Konfigurierbare Aufbewahrung im S3-Object-Lock-WORM-Archiv über 8 Jahre (Deutschland BEG IV) oder 10 Jahre (Frankreich).",
        ],
      },
      {
        title: "Sandbox-Validierung ohne Datenspeicherung",
        bullets: [
          "Der öffentliche Validator läuft ausschließlich im flüchtigen RAM (tmpfs) in Containern ohne Internet-Ausgang — Dateien werden sofort gelöscht.",
          "Strikte XXE-/DTD-Abweisung, 10-MB-Upload-Limit, Ghostscript-dSAFER-Sandboxing und Neutralisierung von Excel-CSV-Formel-Injektionen.",
          "Offizielle EN-16931- / KoSIT-XRechnung-3.0.2- & veraPDF-ISO-19005-3-PDF/A-3b-Validierungspipeline.",
        ],
      },
    ],
  },
  fr: {
    badge: "Infrastructure souveraine UE · Aucun tracking",
    title: "Centre de confiance, sécurité & conformité UE de NormInvoice",
    intro:
      "Les factures électroniques contiennent des données financières et fiscales sensibles. NormInvoice est conçu dès l'origine pour les contrôles GoBD allemands, Factur-X français et RGPD de l'UE — avec une cryptographie transparente, aucun tracking tiers et un hébergement 100 % en Allemagne.",
    btnDpa: "Lire le DPA (AVV) art. 28 RGPD",
    btnPrivacy: "Politique de confidentialité RGPD & TDDDG",
    btnVerfahren: "Télécharger la Verfahrensdokumentation GoBD",
    cards: [
      {
        title: "Résidence des données 100 % en Allemagne (UE)",
        bullets: [
          "Calcul, base de données PostgreSQL 16 et stockage S3 WORM hébergés exclusivement à Falkenstein & Nuremberg, Allemagne (Hetzner Online GmbH).",
          "Aucun transfert transfrontalier de factures hors de l'EEE et aucune exposition aux lois extraterritoriales étrangères sur les données.",
          "Polices auto-hébergées localement à 100 % (Inter & JetBrains Mono) — aucune requête du navigateur vers le CDN Google Fonts.",
        ],
      },
      {
        title: "Sécurité applicative & cryptographique",
        bullets: [
          "Content-Security-Policy (CSP) stricte, HSTS Preload, X-Frame-Options: DENY et protection CSRF Same-Origin.",
          "Chiffrement authentifié AES-256-GCM des identifiants d'intégration stockés ; hachage de mot de passe scrypt ; clés API Bearer hachées en SHA-256.",
          "Fenêtre anti-rejeu de 5 minutes + vérification HMAC à temps constant sur les webhooks Stripe, WooCommerce et Paddle.",
        ],
      },
      {
        title: "Immuabilité pour les contrôles fiscaux GoBD & français",
        bullets: [
          "La sécurité au niveau des lignes (RLS) de PostgreSQL 16 isole chaque locataire de façon transactionnelle via app.current_org_id.",
          "Table d'audit en ajout seul, protégée par des déclencheurs BEFORE UPDATE OR DELETE au niveau de la base avec chaînage de hachage SHA-256.",
          "Conservation configurable en archive S3 Object Lock WORM sur 8 ans (Allemagne BEG IV) ou 10 ans (France).",
        ],
      },
      {
        title: "Validation en bac à sable sans conservation",
        bullets: [
          "Le validateur public s'exécute strictement en mémoire vive volatile (tmpfs) dans des conteneurs sans sortie Internet — les fichiers sont effacés immédiatement.",
          "Rejet strict XXE / DTD, limite d'import de 10 Mo, bac à sable Ghostscript -dSAFER et neutralisation des injections de formules CSV Excel.",
          "Pipeline de validation officiel EN 16931 / KoSIT XRechnung 3.0.2 & veraPDF ISO 19005-3 PDF/A-3b.",
        ],
      },
    ],
  },
};

// ── Pricing page wrapper (hero + pre-checkout transparency) ──
export interface PricingPageStrings {
  badge: string;
  title: string;
  desc: string;
  checkoutTitle: string;
  checkoutIntroPre: string;
  billingPolicyLabel: string;
  checkoutIntroPost: string;
  items: string[];
}

export const PRICING_PAGE_STRINGS: Record<AppLocale, PricingPageStrings> = {
  en: {
    badge: "Simple, Predictable Subscriptions",
    title: "Plans for Every Stage of Your E-Invoicing Journey",
    desc: "Start with our ongoing Free plan or test full workspace workflows with a 15-day free trial. No credit card is required to begin, and renewals can be cancelled anytime in Settings.",
    checkoutTitle: "What Checkout Shows Before You Pay",
    checkoutIntroPre: "In line with our ",
    billingPolicyLabel: "Subscription & Billing Policy",
    checkoutIntroPost: ", every paid upgrade transparently displays:",
    items: [
      "Contracting entity / Merchant of Record",
      "Exact currency & billing interval",
      "Applicable VAT or reverse-charge treatment",
      "Included monthly document quota",
      "Trial expiry & non-silent-billing behavior",
      "Online cancellation & refund policy links",
    ],
  },
  de: {
    badge: "Einfache, planbare Abonnements",
    title: "Tarife für jede Phase Ihrer E-Rechnungs-Reise",
    desc: "Starten Sie mit unserem dauerhaft kostenlosen Tarif oder testen Sie die vollständigen Workspace-Abläufe mit einem 15-Tage-Test. Keine Kreditkarte zum Start erforderlich, und Verlängerungen können jederzeit in den Einstellungen gekündigt werden.",
    checkoutTitle: "Was der Checkout vor der Zahlung anzeigt",
    checkoutIntroPre: "Gemäß unserer ",
    billingPolicyLabel: "Abonnement- & Abrechnungsrichtlinie",
    checkoutIntroPost: " zeigt jedes kostenpflichtige Upgrade transparent an:",
    items: [
      "Vertragspartner / Merchant of Record",
      "Genaue Währung & Abrechnungsintervall",
      "Anwendbare MwSt. oder Reverse-Charge-Behandlung",
      "Enthaltenes monatliches Belegkontingent",
      "Testablauf & kein stilles Abbuchen",
      "Links zur Online-Kündigung & Erstattungsrichtlinie",
    ],
  },
  fr: {
    badge: "Des abonnements simples et prévisibles",
    title: "Des offres pour chaque étape de votre parcours de facturation électronique",
    desc: "Commencez avec notre offre gratuite permanente ou testez les flux complets de l'espace de travail avec un essai de 15 jours. Aucune carte bancaire n'est requise pour commencer, et les renouvellements peuvent être annulés à tout moment dans les Paramètres.",
    checkoutTitle: "Ce que le paiement affiche avant de payer",
    checkoutIntroPre: "Conformément à notre ",
    billingPolicyLabel: "Politique d'abonnement & de facturation",
    checkoutIntroPost: ", chaque mise à niveau payante affiche de façon transparente :",
    items: [
      "Entité contractante / Merchant of Record",
      "Devise exacte & intervalle de facturation",
      "TVA applicable ou traitement en autoliquidation",
      "Quota mensuel de documents inclus",
      "Expiration de l'essai & absence de facturation silencieuse",
      "Liens vers l'annulation en ligne & la politique de remboursement",
    ],
  },
};

// ── Features page (hero + capability modules + availability notice) ──
export interface FeatureModule { title: string; text: string; phased?: boolean; }
export interface FeaturesStrings {
  badge: string;
  title: string;
  desc: string;
  ctaPrimary: string;
  ctaSecondary: string;
  statusAvailable: string;
  statusPhased: string;
  noticeLabel: string;
  noticeText: string;
  modules: FeatureModule[];
}

export const FEATURES_STRINGS: Record<AppLocale, FeaturesStrings> = {
  en: {
    badge: "Platform Capabilities",
    title: "Everything Your E-Invoice Workflow Needs, Connected",
    desc: "From zero-retention validation to outgoing automation, incoming supplier approvals, and GoBD-aligned accountant exports — every feature below reflects real implemented product behavior.",
    ctaPrimary: "Start Free or 15-Day Trial",
    ctaSecondary: "See Supported Countries",
    statusAvailable: "Available",
    statusPhased: "Phased (13 Markets)",
    noticeLabel: "Transparent Availability Notice:",
    noticeText: " Features, integrations, and country modules are labeled Available, Partner-Operated, or Planned. Only features marked Available for your workspace should be treated as production-ready. Validation does not replace independent tax or legal advice.",
    modules: [
      { title: "Structured Invoice Creation & Credit Notes", text: "Issue sequential EN 16931 invoices and TypeCode 381 credit notes in ZUGFeRD 2.3, Factur-X 1.07, XRechnung 3.0.2 (CII & UBL), and Peppol BIS 3.0." },
      { title: "Deterministic Pre-Send Validation & Repair", text: "Catch missing Leitweg-IDs (BR-DE-15), VAT breakdown mismatches (BR-CO-15), and malformed IBANs before delivery, with plain-language EN/DE/FR guidance." },
      { title: "Incoming Supplier E-Invoice Inbox (AP)", text: "Upload, parse, validate, detect duplicates, approve supplier bills, and preserve original supplier XML alongside parsed views." },
      { title: "Recurring Billing & Batch CSV Converter", text: "Automate monthly, quarterly, or annual invoice schedules and batch-convert CSV exports into validated PDF/A-3 + XML ZIP bundles." },
      { title: "Payments, Partial Settlements & AR Ageing", text: "Record SEPA transfers and partial payments, track paid vs. overdue invoices, and monitor receivables ageing buckets." },
      { title: "Workflow Automation Rules", text: "Configure organization-scoped automation triggers for pre-send validation gates, automatic accountant CC, and incoming approval holds." },
      { title: "GoBD Audit Hash-Chain & DATEV / FEC Exports", text: "Every workspace mutation is cryptographically linked in an append-only SHA-256 chain. Export DATEV EXTF v700, French FEC, and GoBD dossiers." },
      { title: "Delegated Accountant Portal & Team RBAC", text: "Grant time-bounded, revocable read/export access to external Steuerberater or finance reviewers with full access attestation." },
      { title: "Stripe, WooCommerce, REST API & TypeScript SDK", text: "HMAC-SHA256 verified Stripe & WooCommerce webhooks (with HPOS WordPress plugin), Bearer API keys, and official SDK." },
      { title: "Real-Time Analytics & VAT Reporting", text: "Track invoice trends, status distributions, VAT rate summaries, and country breakdowns directly from live workspace records." },
      { title: "Country Compliance Modules & Network Routing", text: "Core EU formats are live; national clearance networks (Peppol Access Points, French PDP, Polish KSeF, Italian SdI) are transparently labeled Partner-Operated or Planned.", phased: true },
      { title: "Multi-Tenant Security & GDPR Sovereignty", text: "Strict org-level isolation, AES-256-GCM secret encryption, scrypt auth, XXE XML defense, and self-service GDPR Art. 20 export & Art. 17 erasure." },
    ],
  },
  de: {
    badge: "Plattform-Funktionen",
    title: "Alles, was Ihr E-Rechnungs-Workflow braucht — vernetzt",
    desc: "Von der Prüfung ohne Datenspeicherung über ausgehende Automatisierung und eingehende Lieferantenfreigaben bis zu GoBD-konformen Steuerberater-Exporten — jede Funktion unten entspricht tatsächlich implementiertem Produktverhalten.",
    ctaPrimary: "Kostenlos oder 15 Tage testen",
    ctaSecondary: "Unterstützte Länder ansehen",
    statusAvailable: "Verfügbar",
    statusPhased: "Schrittweise (13 Märkte)",
    noticeLabel: "Transparenzhinweis zur Verfügbarkeit:",
    noticeText: " Funktionen, Integrationen und Ländermodule sind als Verfügbar, Partner-betrieben oder Geplant gekennzeichnet. Nur als Verfügbar markierte Funktionen sollten für Ihren Workspace als produktionsreif gelten. Die Validierung ersetzt keine unabhängige Steuer- oder Rechtsberatung.",
    modules: [
      { title: "Strukturierte Rechnungserstellung & Gutschriften", text: "Erstellen Sie fortlaufende EN-16931-Rechnungen und Gutschriften (TypeCode 381) in ZUGFeRD 2.3, Factur-X 1.07, XRechnung 3.0.2 (CII & UBL) und Peppol BIS 3.0." },
      { title: "Deterministische Prüfung & Reparatur vor dem Versand", text: "Erkennen Sie fehlende Leitweg-IDs (BR-DE-15), USt-Aufschlüsselungsfehler (BR-CO-15) und fehlerhafte IBANs vor dem Versand — mit verständlicher Anleitung auf EN/DE/FR." },
      { title: "Eingangsrechnungs-Posteingang für Lieferanten (AP)", text: "Hochladen, parsen, validieren, Dubletten erkennen, Lieferantenrechnungen freigeben und das originale Lieferanten-XML neben der geparsten Ansicht aufbewahren." },
      { title: "Wiederkehrende Abrechnung & Batch-CSV-Konverter", text: "Automatisieren Sie monatliche, vierteljährliche oder jährliche Rechnungszeitpläne und konvertieren Sie CSV-Exporte stapelweise in validierte PDF/A-3- + XML-ZIP-Bündel." },
      { title: "Zahlungen, Teilzahlungen & Forderungsalterung", text: "Erfassen Sie SEPA-Überweisungen und Teilzahlungen, verfolgen Sie bezahlte vs. überfällige Rechnungen und überwachen Sie die Alterung offener Forderungen." },
      { title: "Workflow-Automatisierungsregeln", text: "Konfigurieren Sie organisationsbezogene Auslöser für Prüf-Gates vor dem Versand, automatisches Steuerberater-CC und Freigabe-Halts bei Eingangsrechnungen." },
      { title: "GoBD-Audit-Hash-Kette & DATEV-/FEC-Exporte", text: "Jede Workspace-Änderung ist kryptografisch in einer nur anfügbaren SHA-256-Kette verknüpft. Exportieren Sie DATEV EXTF v700, französisches FEC und GoBD-Dossiers." },
      { title: "Delegiertes Steuerberater-Portal & Team-RBAC", text: "Gewähren Sie externen Steuerberatern oder Finanzprüfern zeitlich begrenzten, widerrufbaren Lese-/Export-Zugriff mit vollständigem Zugriffsnachweis." },
      { title: "Stripe, WooCommerce, REST-API & TypeScript-SDK", text: "HMAC-SHA256-verifizierte Stripe- & WooCommerce-Webhooks (mit HPOS-WordPress-Plugin), Bearer-API-Schlüssel und offizielles SDK." },
      { title: "Echtzeit-Analysen & USt-Berichte", text: "Verfolgen Sie Rechnungstrends, Statusverteilungen, USt-Satz-Zusammenfassungen und Länderaufschlüsselungen direkt aus den Live-Workspace-Daten." },
      { title: "Länder-Compliance-Module & Netzwerk-Routing", text: "Kern-EU-Formate sind live; nationale Clearing-Netze (Peppol Access Points, französisches PDP, polnisches KSeF, italienisches SdI) sind transparent als Partner-betrieben oder Geplant gekennzeichnet.", phased: true },
      { title: "Mandantensicherheit & DSGVO-Souveränität", text: "Strikte Isolation auf Organisationsebene, AES-256-GCM-Verschlüsselung, scrypt-Auth, XXE-XML-Abwehr sowie Self-Service-DSGVO-Art.-20-Export & Art.-17-Löschung." },
    ],
  },
  fr: {
    badge: "Capacités de la plateforme",
    title: "Tout ce dont votre flux de facturation électronique a besoin, connecté",
    desc: "De la validation sans conservation à l'automatisation sortante, aux approbations fournisseurs entrantes et aux exports comptables conformes GoBD — chaque fonctionnalité ci-dessous reflète un comportement produit réellement implémenté.",
    ctaPrimary: "Commencer gratuitement ou essai 15 jours",
    ctaSecondary: "Voir les pays pris en charge",
    statusAvailable: "Disponible",
    statusPhased: "Progressif (13 marchés)",
    noticeLabel: "Avis de disponibilité transparent :",
    noticeText: " Les fonctionnalités, intégrations et modules pays sont étiquetés Disponible, Opéré par un partenaire ou Planifié. Seules les fonctionnalités marquées Disponible pour votre espace de travail doivent être considérées comme prêtes pour la production. La validation ne remplace pas un conseil fiscal ou juridique indépendant.",
    modules: [
      { title: "Création structurée de factures & avoirs", text: "Émettez des factures EN 16931 séquentielles et des avoirs (TypeCode 381) en ZUGFeRD 2.3, Factur-X 1.07, XRechnung 3.0.2 (CII & UBL) et Peppol BIS 3.0." },
      { title: "Validation & réparation déterministes avant envoi", text: "Détectez les Leitweg-ID manquants (BR-DE-15), les écarts de ventilation de TVA (BR-CO-15) et les IBAN mal formés avant l'envoi, avec des explications claires en EN/DE/FR." },
      { title: "Boîte de réception des factures fournisseurs (AP)", text: "Importez, analysez, validez, détectez les doublons, approuvez les factures fournisseurs et conservez le XML fournisseur d'origine aux côtés des vues analysées." },
      { title: "Facturation récurrente & convertisseur CSV par lots", text: "Automatisez les échéanciers de factures mensuels, trimestriels ou annuels et convertissez par lots les exports CSV en bundles PDF/A-3 + ZIP XML validés." },
      { title: "Paiements, règlements partiels & vieillissement des créances", text: "Enregistrez les virements SEPA et paiements partiels, suivez les factures payées vs en retard et surveillez les tranches de vieillissement des créances." },
      { title: "Règles d'automatisation des flux", text: "Configurez des déclencheurs d'automatisation par organisation : contrôles de validation avant envoi, CC comptable automatique et mises en attente d'approbation entrante." },
      { title: "Chaîne d'audit GoBD & exports DATEV / FEC", text: "Chaque modification de l'espace de travail est liée cryptographiquement dans une chaîne SHA-256 en ajout seul. Exportez DATEV EXTF v700, le FEC français et les dossiers GoBD." },
      { title: "Portail comptable délégué & RBAC d'équipe", text: "Accordez à des Steuerberater externes ou à des réviseurs financiers un accès lecture/export limité dans le temps et révocable, avec attestation d'accès complète." },
      { title: "Stripe, WooCommerce, API REST & SDK TypeScript", text: "Webhooks Stripe & WooCommerce vérifiés HMAC-SHA256 (avec plugin WordPress HPOS), clés API Bearer et SDK officiel." },
      { title: "Analyses en temps réel & rapports de TVA", text: "Suivez les tendances des factures, les répartitions de statuts, les synthèses de taux de TVA et les ventilations par pays directement depuis les données en direct." },
      { title: "Modules de conformité pays & routage réseau", text: "Les formats UE de base sont actifs ; les réseaux de clearance nationaux (Peppol Access Points, PDP français, KSeF polonais, SdI italien) sont étiquetés de façon transparente Opéré par un partenaire ou Planifié.", phased: true },
      { title: "Sécurité multi-locataires & souveraineté RGPD", text: "Isolation stricte au niveau de l'organisation, chiffrement AES-256-GCM, auth scrypt, défense XXE XML et export RGPD Art. 20 & effacement Art. 17 en libre-service." },
    ],
  },
};

// ── About page ──
export interface AboutStrings {
  heroTitle: string; heroDesc: string;
  missionTitle: string; missionDesc: string; missionItems: string[];
  boundariesTag: string; boundariesTitle: string; boundariesDesc: string;
  groupTag: string; groupTitle: string;
  contractingLabel: string; contractingNote: string; relatedLabel: string;
  incorporationLabel: string; ntnLabel: string; ceoLabel: string; getInTouch: string;
}

export const ABOUT_STRINGS: Record<AppLocale, AboutStrings> = {
  en: {
    heroTitle: "Making European E-Invoicing Clear, Structured, and Manageable",
    heroDesc: "European markets are transitioning toward structured electronic invoicing — yet every country applies different technical formats, tax fields, validation rules, and transmission networks. NormInvoice brings these workflows together in one coherent, multi-tenant software platform.",
    missionTitle: "Our Mission & Product Focus",
    missionDesc: "Make digital invoicing accessible, transparent, and audit-ready for growing businesses, finance teams, and accountants — without forcing teams to stitch together fragile PDF hacks and spreadsheets.",
    missionItems: [
      "Deterministic EN 16931, ZUGFeRD 2.3, Factur-X 1.07 & XRechnung 3.0.2 engine",
      "Outgoing billing, incoming supplier inbox, recurring schedules & approvals",
      "Tamper-evident GoBD SHA-256 hash-chained audit trail & DATEV/FEC exports",
      "Transparent country status labels (Available, Partner-Operated, Planned)",
    ],
    boundariesTag: "Honest Software Boundaries",
    boundariesTitle: "A Software Company, Not a Tax Authority",
    boundariesDesc: "NormInvoice is a subscription-based software service. We are not a bank, payment institution, public tax authority, or government certification body. Where regulated network exchange (such as Peppol Access Points or national clearance platforms) is required, NormInvoice integrates with independent authorized providers rather than claiming unverified accreditation.",
    groupTag: "Corporate Group Structure",
    groupTitle: "The Trend&Brand Business Group",
    contractingLabel: "Contracting Entity",
    contractingNote: "The final merchant/contracting entity is confirmed in your order form, checkout summary, and Legal Notice.",
    relatedLabel: "Related Group Entity",
    incorporationLabel: "Incorporation", ntnLabel: "NTN", ceoLabel: "CEO", getInTouch: "Get in Touch",
  },
  de: {
    heroTitle: "Europäische E-Rechnung klar, strukturiert und beherrschbar machen",
    heroDesc: "Die europäischen Märkte stellen auf strukturierte elektronische Rechnungen um — doch jedes Land verwendet andere technische Formate, Steuerfelder, Prüfregeln und Übertragungsnetze. NormInvoice führt diese Abläufe in einer kohärenten, mandantenfähigen Software-Plattform zusammen.",
    missionTitle: "Unsere Mission & Produktfokus",
    missionDesc: "Digitale Rechnungsstellung für wachsende Unternehmen, Finanzteams und Steuerberater zugänglich, transparent und prüfungssicher machen — ohne dass Teams fragile PDF-Hacks und Tabellen zusammenflicken müssen.",
    missionItems: [
      "Deterministische Engine für EN 16931, ZUGFeRD 2.3, Factur-X 1.07 & XRechnung 3.0.2",
      "Ausgehende Abrechnung, Lieferanten-Posteingang, wiederkehrende Zeitpläne & Freigaben",
      "Manipulationssichere GoBD-SHA-256-Hash-Kette & DATEV-/FEC-Exporte",
      "Transparente Länder-Statuslabels (Verfügbar, Partner-betrieben, Geplant)",
    ],
    boundariesTag: "Ehrliche Software-Grenzen",
    boundariesTitle: "Ein Softwareunternehmen, keine Steuerbehörde",
    boundariesDesc: "NormInvoice ist ein abonnementbasierter Software-Dienst. Wir sind keine Bank, kein Zahlungsinstitut, keine öffentliche Steuerbehörde und keine staatliche Zertifizierungsstelle. Wo regulierter Netzwerk-Austausch (etwa Peppol Access Points oder nationale Clearing-Plattformen) erforderlich ist, integriert NormInvoice unabhängige autorisierte Anbieter, anstatt eine ungeprüfte Akkreditierung zu behaupten.",
    groupTag: "Konzernstruktur",
    groupTitle: "Die Trend&Brand-Unternehmensgruppe",
    contractingLabel: "Vertragspartner",
    contractingNote: "Der endgültige Händler/Vertragspartner wird in Ihrem Bestellformular, der Checkout-Zusammenfassung und im Impressum bestätigt.",
    relatedLabel: "Verbundenes Konzernunternehmen",
    incorporationLabel: "Registrierung", ntnLabel: "NTN", ceoLabel: "Geschäftsführer", getInTouch: "Kontakt aufnehmen",
  },
  fr: {
    heroTitle: "Rendre la facturation électronique européenne claire, structurée et gérable",
    heroDesc: "Les marchés européens passent à la facturation électronique structurée — mais chaque pays applique des formats techniques, champs fiscaux, règles de validation et réseaux de transmission différents. NormInvoice réunit ces flux dans une plateforme logicielle cohérente et multi-locataires.",
    missionTitle: "Notre mission & axe produit",
    missionDesc: "Rendre la facturation numérique accessible, transparente et prête pour l'audit pour les entreprises en croissance, les équipes financières et les comptables — sans forcer les équipes à bricoler des PDF fragiles et des tableurs.",
    missionItems: [
      "Moteur déterministe EN 16931, ZUGFeRD 2.3, Factur-X 1.07 & XRechnung 3.0.2",
      "Facturation sortante, boîte de réception fournisseurs, échéanciers récurrents & approbations",
      "Piste d'audit GoBD SHA-256 inviolable & exports DATEV/FEC",
      "Étiquettes de statut pays transparentes (Disponible, Opéré par un partenaire, Planifié)",
    ],
    boundariesTag: "Limites logicielles honnêtes",
    boundariesTitle: "Une société de logiciels, pas une administration fiscale",
    boundariesDesc: "NormInvoice est un service logiciel par abonnement. Nous ne sommes ni une banque, ni un établissement de paiement, ni une administration fiscale publique, ni un organisme de certification gouvernemental. Lorsqu'un échange réseau réglementé (comme les Peppol Access Points ou les plateformes de clearance nationales) est requis, NormInvoice s'intègre à des prestataires indépendants autorisés plutôt que de revendiquer une accréditation non vérifiée.",
    groupTag: "Structure du groupe",
    groupTitle: "Le groupe d'entreprises Trend&Brand",
    contractingLabel: "Entité contractante",
    contractingNote: "L'entité marchande/contractante finale est confirmée dans votre bon de commande, le récapitulatif de paiement et les mentions légales.",
    relatedLabel: "Entité liée du groupe",
    incorporationLabel: "Immatriculation", ntnLabel: "NTN", ceoLabel: "Dirigeant", getInTouch: "Nous contacter",
  },
};

// ── Contact page (form) ──
export interface ContactStrings {
  heroTitle: string; heroDesc: string;
  topicHelpTitle: string; topicHelp: { label: string; text: string }[];
  securityWarn: string;
  formTitle: string; formDesc: string; inquiryReceived: string;
  labelName: string; labelEmail: string; labelCompany: string; labelCountry: string; labelTopic: string; labelMessage: string;
  phName: string; phEmail: string; phCompany: string; phCountry: string; phMessage: string;
  optSales: string; optSupport: string; optBilling: string; optPrivacy: string; optPartners: string; optGeneral: string;
  marketingOptIn: string; privacyPre: string; privacyLink: string; privacyPost: string;
  send: string; sending: string; loading: string; couldNotSubmit: string; submissionFailed: string;
}

export const CONTACT_STRINGS: Record<AppLocale, ContactStrings> = {
  en: {
    heroTitle: "Contact Our Team",
    heroDesc: "Questions about subscription plans, European country support, integrations, billing, or privacy? Send us a message and we will review it directly.",
    topicHelpTitle: "Choose the Right Topic",
    topicHelp: [
      { label: "Sales & Plans:", text: "Plans (Starter, Solo, Business), pricing & country readiness." },
      { label: "Technical Support:", text: "Validation codes, imports, webhooks, and workspace setup." },
      { label: "Billing:", text: "Subscription invoices, plan changes, renewals, and refunds." },
      { label: "Privacy & Security:", text: "GDPR data requests, DPA execution, and security reports." },
      { label: "Partners:", text: "Accountants, ERPs, Peppol Access Points & developers." },
    ],
    securityWarn: "Never send passwords, API keys, or complete payment card numbers in this form.",
    formTitle: "Send a Message",
    formDesc: "Submissions are stored securely in our inquiry queue with a real tracking reference ID.",
    inquiryReceived: "Inquiry Received",
    labelName: "Full Name *", labelEmail: "Work Email *", labelCompany: "Company / Firm", labelCountry: "Country", labelTopic: "Topic *", labelMessage: "Message *",
    phName: "Anna Schmidt", phEmail: "finance@company.eu", phCompany: "Schmidt GmbH", phCountry: "Germany", phMessage: "Describe your invoicing workflow, target EU countries, or question...",
    optSales: "Sales & Plans", optSupport: "Technical Support", optBilling: "Billing & Subscriptions", optPrivacy: "Privacy & Security", optPartners: "Partners & Developers", optGeneral: "General Inquiry",
    marketingOptIn: "Optional: I would also like to receive occasional product updates and European compliance release notes by email.",
    privacyPre: "We use the details you submit to respond to your inquiry in line with our ", privacyLink: "Privacy Policy", privacyPost: ".",
    send: "Send Message", sending: "Sending Inquiry…", loading: "Loading contact form…", couldNotSubmit: "Could not submit your inquiry.", submissionFailed: "Submission failed.",
  },
  de: {
    heroTitle: "Kontaktieren Sie unser Team",
    heroDesc: "Fragen zu Abo-Tarifen, Länderunterstützung in Europa, Integrationen, Abrechnung oder Datenschutz? Senden Sie uns eine Nachricht und wir prüfen sie direkt.",
    topicHelpTitle: "Wählen Sie das richtige Thema",
    topicHelp: [
      { label: "Vertrieb & Tarife:", text: "Tarife (Starter, Solo, Business), Preise & Länderbereitschaft." },
      { label: "Technischer Support:", text: "Prüfcodes, Importe, Webhooks und Workspace-Einrichtung." },
      { label: "Abrechnung:", text: "Abo-Rechnungen, Tarifwechsel, Verlängerungen und Erstattungen." },
      { label: "Datenschutz & Sicherheit:", text: "DSGVO-Datenanfragen, AV-Vertragsabschluss und Sicherheitsmeldungen." },
      { label: "Partner:", text: "Steuerberater, ERPs, Peppol Access Points & Entwickler." },
    ],
    securityWarn: "Senden Sie in diesem Formular niemals Passwörter, API-Schlüssel oder vollständige Zahlungskartennummern.",
    formTitle: "Nachricht senden",
    formDesc: "Einsendungen werden sicher in unserer Anfrage-Warteschlange mit einer echten Tracking-Referenz-ID gespeichert.",
    inquiryReceived: "Anfrage erhalten",
    labelName: "Vollständiger Name *", labelEmail: "Geschäftliche E-Mail *", labelCompany: "Firma", labelCountry: "Land", labelTopic: "Thema *", labelMessage: "Nachricht *",
    phName: "Anna Schmidt", phEmail: "finanzen@firma.eu", phCompany: "Schmidt GmbH", phCountry: "Deutschland", phMessage: "Beschreiben Sie Ihren Rechnungs-Workflow, Ziel-EU-Länder oder Ihre Frage...",
    optSales: "Vertrieb & Tarife", optSupport: "Technischer Support", optBilling: "Abrechnung & Abos", optPrivacy: "Datenschutz & Sicherheit", optPartners: "Partner & Entwickler", optGeneral: "Allgemeine Anfrage",
    marketingOptIn: "Optional: Ich möchte zudem gelegentlich Produkt-Updates und europäische Compliance-Release-Notes per E-Mail erhalten.",
    privacyPre: "Wir verwenden die von Ihnen übermittelten Angaben, um Ihre Anfrage gemäß unserer ", privacyLink: "Datenschutzerklärung", privacyPost: " zu beantworten.",
    send: "Nachricht senden", sending: "Anfrage wird gesendet…", loading: "Kontaktformular wird geladen…", couldNotSubmit: "Ihre Anfrage konnte nicht übermittelt werden.", submissionFailed: "Übermittlung fehlgeschlagen.",
  },
  fr: {
    heroTitle: "Contactez notre équipe",
    heroDesc: "Des questions sur les offres d'abonnement, la prise en charge des pays européens, les intégrations, la facturation ou la confidentialité ? Envoyez-nous un message et nous l'examinerons directement.",
    topicHelpTitle: "Choisissez le bon sujet",
    topicHelp: [
      { label: "Ventes & offres :", text: "Offres (Starter, Solo, Business), tarifs & disponibilité par pays." },
      { label: "Support technique :", text: "Codes de validation, imports, webhooks et configuration de l'espace de travail." },
      { label: "Facturation :", text: "Factures d'abonnement, changements d'offre, renouvellements et remboursements." },
      { label: "Confidentialité & sécurité :", text: "Demandes RGPD, signature du DPA et rapports de sécurité." },
      { label: "Partenaires :", text: "Comptables, ERP, Peppol Access Points & développeurs." },
    ],
    securityWarn: "N'envoyez jamais de mots de passe, de clés API ou de numéros de carte de paiement complets dans ce formulaire.",
    formTitle: "Envoyer un message",
    formDesc: "Les soumissions sont stockées en toute sécurité dans notre file de demandes avec un véritable identifiant de suivi.",
    inquiryReceived: "Demande reçue",
    labelName: "Nom complet *", labelEmail: "E-mail professionnel *", labelCompany: "Société", labelCountry: "Pays", labelTopic: "Sujet *", labelMessage: "Message *",
    phName: "Anna Schmidt", phEmail: "finance@societe.eu", phCompany: "Schmidt GmbH", phCountry: "France", phMessage: "Décrivez votre flux de facturation, les pays de l'UE visés ou votre question...",
    optSales: "Ventes & offres", optSupport: "Support technique", optBilling: "Facturation & abonnements", optPrivacy: "Confidentialité & sécurité", optPartners: "Partenaires & développeurs", optGeneral: "Demande générale",
    marketingOptIn: "Facultatif : je souhaite aussi recevoir occasionnellement des mises à jour produit et des notes de version sur la conformité européenne par e-mail.",
    privacyPre: "Nous utilisons les informations que vous soumettez pour répondre à votre demande conformément à notre ", privacyLink: "Politique de confidentialité", privacyPost: ".",
    send: "Envoyer le message", sending: "Envoi de la demande…", loading: "Chargement du formulaire de contact…", couldNotSubmit: "Impossible de soumettre votre demande.", submissionFailed: "Échec de la soumission.",
  },
};

// ── Help center page ──
export interface HelpStrings {
  badge: string; title: string; desc: string;
  topics: { title: string; text: string }[];
  openGuide: string; supportTitle: string; supportPre: string; supportPost: string; contactSupport: string;
}

export const HELP_STRINGS: Record<AppLocale, HelpStrings> = {
  en: {
    badge: "Help Center", title: "How Can We Help?",
    desc: "Browse documentation for e-invoice creation, validation diagnostics, European country standards, integrations, and billing.",
    topics: [
      { title: "Getting Started", text: "Set up company profile, VAT ID, IBAN, numbering prefix, and team roles." },
      { title: "EN 16931 Validation Errors", text: "Plain-language explanations for 45+ BR-DE-*, BR-CO-*, and BR-FR-* rule codes." },
      { title: "Country Workflows & Formats", text: "Compare ZUGFeRD, Factur-X, XRechnung, Peppol BIS 3.0, and 13 EU markets." },
      { title: "Format Finder Tool", text: "Interactive decision guide to choose the right EU invoice standard." },
      { title: "API & Webhook Docs", text: "Connect Stripe, WooCommerce, Bearer API keys, and TypeScript SDK." },
      { title: "Plans, Trials & Billing", text: "Manage your Free plan, 15-day trial, paid upgrades, or cancellation." },
      { title: "Security, GDPR & Data Export", text: "Download Art. 20 exports, review our DPA, or inspect Subprocessor disclosures." },
    ],
    openGuide: "Open Guide", supportTitle: "Need Personalized Support?",
    supportPre: "Email ", supportPost: " with your organization name and invoice reference. Never include passwords or secret API keys.",
    contactSupport: "Contact Support",
  },
  de: {
    badge: "Hilfe-Center", title: "Wie können wir helfen?",
    desc: "Durchsuchen Sie die Dokumentation zu E-Rechnungserstellung, Prüfdiagnosen, europäischen Länderstandards, Integrationen und Abrechnung.",
    topics: [
      { title: "Erste Schritte", text: "Firmenprofil, USt-IdNr., IBAN, Nummernpräfix und Team-Rollen einrichten." },
      { title: "EN-16931-Prüffehler", text: "Verständliche Erklärungen für 45+ BR-DE-*, BR-CO-* und BR-FR-* Regelcodes." },
      { title: "Länder-Workflows & Formate", text: "Vergleichen Sie ZUGFeRD, Factur-X, XRechnung, Peppol BIS 3.0 und 13 EU-Märkte." },
      { title: "Format-Finder-Tool", text: "Interaktiver Leitfaden zur Wahl des richtigen EU-Rechnungsstandards." },
      { title: "API- & Webhook-Doku", text: "Stripe, WooCommerce, Bearer-API-Schlüssel und TypeScript-SDK anbinden." },
      { title: "Tarife, Tests & Abrechnung", text: "Verwalten Sie Ihren kostenlosen Tarif, den 15-Tage-Test, kostenpflichtige Upgrades oder die Kündigung." },
      { title: "Sicherheit, DSGVO & Datenexport", text: "Art.-20-Exporte herunterladen, unseren AV-Vertrag prüfen oder Unterauftragsverarbeiter einsehen." },
    ],
    openGuide: "Leitfaden öffnen", supportTitle: "Persönlichen Support benötigt?",
    supportPre: "Schreiben Sie an ", supportPost: " mit Ihrem Organisationsnamen und der Rechnungsreferenz. Geben Sie niemals Passwörter oder geheime API-Schlüssel an.",
    contactSupport: "Support kontaktieren",
  },
  fr: {
    badge: "Centre d'aide", title: "Comment pouvons-nous aider ?",
    desc: "Parcourez la documentation sur la création de factures électroniques, les diagnostics de validation, les normes par pays européen, les intégrations et la facturation.",
    topics: [
      { title: "Prise en main", text: "Configurez le profil de société, le numéro de TVA, l'IBAN, le préfixe de numérotation et les rôles d'équipe." },
      { title: "Erreurs de validation EN 16931", text: "Explications claires pour plus de 45 codes de règle BR-DE-*, BR-CO-* et BR-FR-*." },
      { title: "Flux & formats par pays", text: "Comparez ZUGFeRD, Factur-X, XRechnung, Peppol BIS 3.0 et 13 marchés de l'UE." },
      { title: "Outil Format Finder", text: "Guide de décision interactif pour choisir la bonne norme de facture de l'UE." },
      { title: "Docs API & Webhook", text: "Connectez Stripe, WooCommerce, les clés API Bearer et le SDK TypeScript." },
      { title: "Offres, essais & facturation", text: "Gérez votre offre gratuite, l'essai de 15 jours, les mises à niveau payantes ou l'annulation." },
      { title: "Sécurité, RGPD & export de données", text: "Téléchargez les exports Art. 20, consultez notre DPA ou inspectez les sous-traitants." },
    ],
    openGuide: "Ouvrir le guide", supportTitle: "Besoin d'un support personnalisé ?",
    supportPre: "Écrivez à ", supportPost: " en indiquant le nom de votre organisation et la référence de facture. N'incluez jamais de mots de passe ni de clés API secrètes.",
    contactSupport: "Contacter le support",
  },
};

// ── Security & Trust page ──
export interface SecurityStrings {
  heroBadge: string; heroTitle: string; heroDesc: string;
  cards: { title: string; points: string[] }[];
  reportTitle: string; reportPre: string; reportPost: string; privacyPolicy: string; reportIssue: string;
}

export const SECURITY_STRINGS: Record<AppLocale, SecurityStrings> = {
  en: {
    heroBadge: "Security & Trust Transparency",
    heroTitle: "Financial Data Deserves Thoughtful Protection",
    heroDesc: "NormInvoice is engineered around strict multi-tenant isolation, modern cryptography, tamper-evident audit logs, and defensive XML parsing — with honest reporting of implemented controls.",
    cards: [
      { title: "Access Control & Tenant Isolation", points: [
        "Strict organization-level (org_id) scoping enforced on every database query and API handler.",
        "Per-user random-salt scrypt password hashing + HMAC-SHA256 HttpOnly session cookies + immediate session revocation on password change.",
        "Role-based access controls (Owner, Admin, Accountant, Member) and separated Super-Admin authentication.",
      ] },
      { title: "Encryption & Secret Protection", points: [
        "AES-256-GCM encryption at rest for tenant Stripe and WooCommerce webhook secrets (masked in UI).",
        "SHA-256 hashed Bearer API keys — plaintext displayed once on creation and revocable immediately.",
        "HMAC-SHA256 webhook verification with 5-minute replay-attack protection.",
      ] },
      { title: "Document Integrity & XML Safety", points: [
        "Append-only SHA-256 hash-chained GoBD audit log per organization with live verification.",
        "XXE, DOCTYPE, and ENTITY XML injection blocked before parsing; Content-Disposition filename sanitization.",
        "OWASP HTTP security headers (CSP, X-Frame-Options: DENY, nosniff, CSRF origin guard) and self-hosted fonts.",
      ] },
      { title: "EU Hosting & Honest Claims", points: [
        "Compute and data hosted inside the EU — Germany (Frankfurt) region — keeping invoice data under EU jurisdiction.",
        "Transparent subprocessor register and international-transfer disclosures in our Privacy Policy.",
        "We publish only independently verifiable controls — no unverified ISO 27001 / SOC 2 badges or fabricated uptime figures.",
      ] },
    ],
    reportTitle: "Report a Security Vulnerability",
    reportPre: "Email ", reportPost: " with a concise technical report. Please do not access other users' data or run disruptive tests without written authorization.",
    privacyPolicy: "Privacy Policy", reportIssue: "Report Issue",
  },
  de: {
    heroBadge: "Sicherheits- & Vertrauens-Transparenz",
    heroTitle: "Finanzdaten verdienen durchdachten Schutz",
    heroDesc: "NormInvoice ist auf strikte Mandantentrennung, moderne Kryptografie, manipulationssichere Audit-Logs und defensives XML-Parsing ausgelegt — mit ehrlicher Darstellung der implementierten Kontrollen.",
    cards: [
      { title: "Zugriffskontrolle & Mandantentrennung", points: [
        "Strikte Begrenzung auf Organisationsebene (org_id) bei jeder Datenbankabfrage und jedem API-Handler.",
        "Pro Benutzer scrypt-Passwort-Hashing mit Zufalls-Salt + HMAC-SHA256-HttpOnly-Session-Cookies + sofortiger Session-Widerruf bei Passwortänderung.",
        "Rollenbasierte Zugriffskontrolle (Owner, Admin, Steuerberater, Mitglied) und getrennte Super-Admin-Authentifizierung.",
      ] },
      { title: "Verschlüsselung & Geheimnisschutz", points: [
        "AES-256-GCM-Verschlüsselung im Ruhezustand für Stripe- und WooCommerce-Webhook-Geheimnisse der Mandanten (in der UI maskiert).",
        "SHA-256-gehashte Bearer-API-Schlüssel — Klartext nur einmal bei Erstellung angezeigt und sofort widerrufbar.",
        "HMAC-SHA256-Webhook-Verifizierung mit 5-Minuten-Replay-Schutz.",
      ] },
      { title: "Dokumentenintegrität & XML-Sicherheit", points: [
        "Nur anfügbares, SHA-256-hash-verkettetes GoBD-Audit-Log je Organisation mit Live-Verifizierung.",
        "XXE-, DOCTYPE- und ENTITY-XML-Injektionen werden vor dem Parsen blockiert; Content-Disposition-Dateinamen-Bereinigung.",
        "OWASP-HTTP-Sicherheits-Header (CSP, X-Frame-Options: DENY, nosniff, CSRF-Origin-Schutz) und selbstgehostete Schriften.",
      ] },
      { title: "EU-Hosting & ehrliche Aussagen", points: [
        "Rechenleistung und Daten innerhalb der EU gehostet — Region Deutschland (Frankfurt) — sodass Rechnungsdaten der EU-Gerichtsbarkeit unterliegen.",
        "Transparentes Unterauftragsverarbeiter-Register und Offenlegung internationaler Übermittlungen in unserer Datenschutzerklärung.",
        "Wir veröffentlichen nur unabhängig überprüfbare Kontrollen — keine ungeprüften ISO-27001-/SOC-2-Badges oder erfundenen Uptime-Werte.",
      ] },
    ],
    reportTitle: "Sicherheitslücke melden",
    reportPre: "Schreiben Sie an ", reportPost: " mit einem prägnanten technischen Bericht. Bitte greifen Sie nicht auf die Daten anderer Nutzer zu und führen Sie keine störenden Tests ohne schriftliche Genehmigung durch.",
    privacyPolicy: "Datenschutzerklärung", reportIssue: "Problem melden",
  },
  fr: {
    heroBadge: "Transparence sécurité & confiance",
    heroTitle: "Les données financières méritent une protection réfléchie",
    heroDesc: "NormInvoice est conçu autour d'une isolation multi-locataires stricte, d'une cryptographie moderne, de journaux d'audit inviolables et d'une analyse XML défensive — avec un reporting honnête des contrôles implémentés.",
    cards: [
      { title: "Contrôle d'accès & isolation des locataires", points: [
        "Cloisonnement strict au niveau de l'organisation (org_id) appliqué à chaque requête de base de données et gestionnaire d'API.",
        "Hachage de mot de passe scrypt avec sel aléatoire par utilisateur + cookies de session HttpOnly HMAC-SHA256 + révocation immédiate de session au changement de mot de passe.",
        "Contrôles d'accès basés sur les rôles (Owner, Admin, Comptable, Membre) et authentification Super-Admin séparée.",
      ] },
      { title: "Chiffrement & protection des secrets", points: [
        "Chiffrement AES-256-GCM au repos des secrets de webhook Stripe et WooCommerce des locataires (masqués dans l'UI).",
        "Clés API Bearer hachées en SHA-256 — texte clair affiché une seule fois à la création et révocable immédiatement.",
        "Vérification de webhook HMAC-SHA256 avec protection anti-rejeu de 5 minutes.",
      ] },
      { title: "Intégrité des documents & sécurité XML", points: [
        "Journal d'audit GoBD en ajout seul, chaîné par hachage SHA-256 par organisation, avec vérification en direct.",
        "Injections XML XXE, DOCTYPE et ENTITY bloquées avant l'analyse ; assainissement du nom de fichier Content-Disposition.",
        "En-têtes de sécurité HTTP OWASP (CSP, X-Frame-Options: DENY, nosniff, garde d'origine CSRF) et polices auto-hébergées.",
      ] },
      { title: "Hébergement UE & déclarations honnêtes", points: [
        "Calcul et données hébergés dans l'UE — région Allemagne (Francfort) — gardant les données de facturation sous juridiction de l'UE.",
        "Registre transparent des sous-traitants et divulgation des transferts internationaux dans notre Politique de confidentialité.",
        "Nous ne publions que des contrôles vérifiables de façon indépendante — aucun badge ISO 27001 / SOC 2 non vérifié ni chiffre de disponibilité fabriqué.",
      ] },
    ],
    reportTitle: "Signaler une faille de sécurité",
    reportPre: "Écrivez à ", reportPost: " avec un rapport technique concis. Veuillez ne pas accéder aux données d'autres utilisateurs ni exécuter de tests perturbateurs sans autorisation écrite.",
    privacyPolicy: "Politique de confidentialité", reportIssue: "Signaler un problème",
  },
};

// ── Integrations page ──
export interface IntegrationsStrings {
  badge: string; title: string; desc: string;
  statusAvailable: string; statusPartner: string; authLabel: string; inspect: string;
  items: { name: string; category: string; auth: string; desc: string; partner?: boolean }[];
  ctaTitle: string; ctaDesc: string; ctaBtn: string;
}

export const INTEGRATIONS_STRINGS: Record<AppLocale, IntegrationsStrings> = {
  en: {
    badge: "Connector Directory", title: "Connect Invoicing to the Tools You Already Use",
    desc: "Every integration displays its real operational status, authentication mechanism, and scope — with zero silent financial actions.",
    statusAvailable: "Available", statusPartner: "Partner-Operated / Phased", authLabel: "Auth & Security:", inspect: "Inspect Integration Details",
    items: [
      { name: "Stripe E-Invoice Bridge", category: "Payments & Billing", auth: "Tenant-scoped HMAC-SHA256 webhook + 5-min replay protection", desc: "Convert finalized Stripe invoices and credit notes into validated ZUGFeRD / Factur-X / XRechnung files with BT-114 rounding reconciliation." },
      { name: "WooCommerce WordPress Plugin (v1.1.0)", category: "E-Commerce", auth: "HMAC-SHA256 signed webhook, HPOS-compatible, TLS verified", desc: "Automatically issue EN 16931 B2B e-invoices from completed WooCommerce orders with idempotency protection." },
      { name: "DATEV EXTF v700 & French DGFiP FEC", category: "Accounting Exports", auth: "Workspace RBAC / Delegated Accountant Portal", desc: "Export SKR03/SKR04 DATEV booking batches, French FEC ledgers, ZIP archives, and GoBD procedural dossiers." },
      { name: "REST API & @norminvoice/sdk", category: "Developers & ERP", auth: "SHA-256 hashed Bearer API keys with granular scopes", desc: "Validate XML/PDF, generate EN 16931 invoices, manage customers, and download exports programmatically." },
      { name: "Peppol Access Points & National Gateways", category: "Delivery Networks", auth: "External authorized provider credentials per tenant", desc: "Connect Belgian/Nordic Peppol BIS 3.0, French approved platforms (PDP), Polish KSeF, and Italian SdI through independent authorized providers.", partner: true },
    ],
    ctaTitle: "Need an ERP or country-gateway connector?", ctaDesc: "Tell us which ERP, accounting system, or Peppol provider your business relies on.", ctaBtn: "Request an Integration",
  },
  de: {
    badge: "Konnektor-Verzeichnis", title: "Verbinden Sie die Rechnungsstellung mit Ihren bestehenden Tools",
    desc: "Jede Integration zeigt ihren echten Betriebsstatus, den Authentifizierungsmechanismus und den Umfang — ohne stille Finanzaktionen.",
    statusAvailable: "Verfügbar", statusPartner: "Partner-betrieben / Schrittweise", authLabel: "Auth & Sicherheit:", inspect: "Integrationsdetails ansehen",
    items: [
      { name: "Stripe-E-Rechnungs-Bridge", category: "Zahlungen & Abrechnung", auth: "Mandantenbezogener HMAC-SHA256-Webhook + 5-Min-Replay-Schutz", desc: "Wandeln Sie finalisierte Stripe-Rechnungen und -Gutschriften in validierte ZUGFeRD-/Factur-X-/XRechnung-Dateien mit BT-114-Rundungsabgleich um." },
      { name: "WooCommerce-WordPress-Plugin (v1.1.0)", category: "E-Commerce", auth: "HMAC-SHA256-signierter Webhook, HPOS-kompatibel, TLS-verifiziert", desc: "Erstellen Sie automatisch EN-16931-B2B-E-Rechnungen aus abgeschlossenen WooCommerce-Bestellungen mit Idempotenzschutz." },
      { name: "DATEV EXTF v700 & französisches DGFiP FEC", category: "Buchhaltungs-Exporte", auth: "Workspace-RBAC / delegiertes Steuerberater-Portal", desc: "Exportieren Sie SKR03/SKR04-DATEV-Buchungsstapel, französische FEC-Journale, ZIP-Archive und GoBD-Verfahrensdossiers." },
      { name: "REST-API & @norminvoice/sdk", category: "Entwickler & ERP", auth: "SHA-256-gehashte Bearer-API-Schlüssel mit granularen Scopes", desc: "Validieren Sie XML/PDF, erstellen Sie EN-16931-Rechnungen, verwalten Sie Kunden und laden Sie Exporte programmatisch herunter." },
      { name: "Peppol Access Points & nationale Gateways", category: "Zustellnetze", auth: "Zugangsdaten externer autorisierter Anbieter je Mandant", desc: "Verbinden Sie belgisches/nordisches Peppol BIS 3.0, französische zugelassene Plattformen (PDP), polnisches KSeF und italienisches SdI über unabhängige autorisierte Anbieter.", partner: true },
    ],
    ctaTitle: "ERP- oder Länder-Gateway-Konnektor benötigt?", ctaDesc: "Sagen Sie uns, auf welches ERP, Buchhaltungssystem oder welchen Peppol-Anbieter Ihr Unternehmen setzt.", ctaBtn: "Integration anfragen",
  },
  fr: {
    badge: "Répertoire de connecteurs", title: "Connectez la facturation aux outils que vous utilisez déjà",
    desc: "Chaque intégration affiche son statut opérationnel réel, son mécanisme d'authentification et sa portée — sans aucune action financière silencieuse.",
    statusAvailable: "Disponible", statusPartner: "Opéré par un partenaire / Progressif", authLabel: "Auth & sécurité :", inspect: "Voir les détails de l'intégration",
    items: [
      { name: "Passerelle de facturation Stripe", category: "Paiements & facturation", auth: "Webhook HMAC-SHA256 par locataire + protection anti-rejeu 5 min", desc: "Convertissez les factures et avoirs Stripe finalisés en fichiers ZUGFeRD / Factur-X / XRechnung validés avec réconciliation d'arrondi BT-114." },
      { name: "Plugin WordPress WooCommerce (v1.1.0)", category: "E-commerce", auth: "Webhook signé HMAC-SHA256, compatible HPOS, TLS vérifié", desc: "Émettez automatiquement des factures électroniques B2B EN 16931 à partir des commandes WooCommerce terminées, avec protection d'idempotence." },
      { name: "DATEV EXTF v700 & FEC DGFiP français", category: "Exports comptables", auth: "RBAC de l'espace de travail / portail comptable délégué", desc: "Exportez des lots d'écritures DATEV SKR03/SKR04, des journaux FEC français, des archives ZIP et des dossiers de procédure GoBD." },
      { name: "API REST & @norminvoice/sdk", category: "Développeurs & ERP", auth: "Clés API Bearer hachées en SHA-256 avec portées granulaires", desc: "Validez des XML/PDF, générez des factures EN 16931, gérez les clients et téléchargez des exports par programmation." },
      { name: "Peppol Access Points & passerelles nationales", category: "Réseaux de livraison", auth: "Identifiants de prestataire autorisé externe par locataire", desc: "Connectez Peppol BIS 3.0 belge/nordique, les plateformes agréées françaises (PDP), le KSeF polonais et le SdI italien via des prestataires autorisés indépendants.", partner: true },
    ],
    ctaTitle: "Besoin d'un connecteur ERP ou passerelle pays ?", ctaDesc: "Dites-nous sur quel ERP, système comptable ou prestataire Peppol votre entreprise s'appuie.", ctaBtn: "Demander une intégration",
  },
};

// ── Solutions pages (small-business, finance-teams, accountants) ──
export interface SolutionPageStrings {
  badge: string; title: string; desc: string; cta1: string; cta2: string;
  cards: { title: string; text: string }[]; note?: string;
}
export interface SolutionsStrings {
  smallBusiness: SolutionPageStrings;
  financeTeams: SolutionPageStrings;
  accountants: SolutionPageStrings;
}

export const SOLUTIONS_STRINGS: Record<AppLocale, SolutionsStrings> = {
  en: {
    smallBusiness: {
      badge: "Solutions · Small Businesses & Solo Founders",
      title: "Spend Less Time Managing Invoices",
      desc: "Running a growing business means handling customers, due dates, VAT rules, and documentation without a full accounting department. NormInvoice simplifies daily invoicing with clear validation and guided workflows.",
      cta1: "Sign Up Free · 15-Day Trial", cta2: "View Plans (from €0)",
      cards: [
        { title: "Guided EN 16931 Creation", text: "Save buyers, VAT IDs, IBAN details, and service rates once. Generate valid ZUGFeRD, Factur-X, or XRechnung files in seconds." },
        { title: "Recurring & Payment Tracking", text: "Automate monthly retainers, monitor paid vs. overdue balances on your dashboard, and issue 1-click credit notes when needed." },
        { title: "Cross-Border Ready", text: "Support Kleinunternehmer § 19 UStG, EU Reverse Charge with VIES verification, and clean DATEV/FEC exports for your tax advisor." },
      ],
      note: "Note: NormInvoice provides structured invoicing software tools and technical validation, not individualized accounting or tax advice.",
    },
    financeTeams: {
      badge: "Solutions · Finance & Operations Teams",
      title: "One Workspace for Finance Operations",
      desc: "Organize outgoing and incoming invoices, manage exceptions, and track drafts, validations, approvals, deliveries, and payments as distinct, auditable lifecycle states.",
      cta1: "Start 15-Day Free Trial", cta2: "Discuss Your Workflow",
      cards: [
        { title: "Incoming Supplier AP Inbox", text: "Ingest supplier XML/PDF e-invoices, run automatic duplicate detection, inspect original XML vs. parsed lines, and enforce Owner/Admin approval gates." },
        { title: "Receivables, Payments & VAT Reports", text: "Record partial or full SEPA settlements, track 30/60+ day ageing buckets, and analyze monthly revenue, VAT categories, and country volume." },
        { title: "Role-Based Access & GoBD Integrity", text: "Enforce Owner, Admin, Member, and Accountant RBAC roles with every invoice, payment, and comment sealed in a SHA-256 hash chain." },
      ],
    },
    accountants: {
      badge: "Solutions · Accountants & Tax Advisors",
      title: "A Cleaner Handoff Between Businesses and Accountants",
      desc: "Eliminate scattered email PDFs, missing Leitweg-IDs, and unvalidated totals. Review client exception queues and download structured DATEV EXTF or French FEC ledgers in one portal.",
      cta1: "Discuss Accountant Partnerships", cta2: "Try Accountant Portal",
      cards: [
        { title: "Consent-Gated Multi-Client Access", text: "Clients grant time-bounded, revocable delegation to your firm email — every delegated review is attested in the client's audit trail." },
        { title: "DATEV EXTF & French FEC Exports", text: "Download SKR03/SKR04 DATEV EXTF v700 CSVs, DGFiP FEC files, complete XML/PDF ZIP archives, and generated GoBD dossiers." },
        { title: "Auto-CC & Exception Visibility", text: "Receive automatic copies of validated outgoing invoices and quickly spot overdue bills, pending AP approvals, or duplicate supplier uploads." },
      ],
    },
  },
  de: {
    smallBusiness: {
      badge: "Lösungen · Kleinunternehmen & Einzelgründer",
      title: "Weniger Zeit für die Rechnungsverwaltung",
      desc: "Ein wachsendes Unternehmen zu führen bedeutet, Kunden, Fälligkeiten, USt-Regeln und Dokumentation ohne eigene Buchhaltungsabteilung zu bewältigen. NormInvoice vereinfacht die tägliche Rechnungsstellung mit klarer Prüfung und geführten Abläufen.",
      cta1: "Kostenlos registrieren · 15-Tage-Test", cta2: "Tarife ansehen (ab 0 €)",
      cards: [
        { title: "Geführte EN-16931-Erstellung", text: "Käufer, USt-IdNrn., IBAN-Daten und Leistungssätze einmal speichern. Erzeugen Sie in Sekunden gültige ZUGFeRD-, Factur-X- oder XRechnung-Dateien." },
        { title: "Wiederkehrend & Zahlungsverfolgung", text: "Automatisieren Sie monatliche Pauschalen, überwachen Sie bezahlt vs. überfällig im Dashboard und erstellen Sie bei Bedarf Gutschriften mit einem Klick." },
        { title: "Bereit für den grenzüberschreitenden Verkehr", text: "Unterstützung für Kleinunternehmer § 19 UStG, EU-Reverse-Charge mit VIES-Prüfung und saubere DATEV-/FEC-Exporte für Ihren Steuerberater." },
      ],
      note: "Hinweis: NormInvoice stellt strukturierte Rechnungssoftware und technische Prüfung bereit, keine individuelle Buchhaltungs- oder Steuerberatung.",
    },
    financeTeams: {
      badge: "Lösungen · Finanz- & Operations-Teams",
      title: "Ein Workspace für den Finanzbetrieb",
      desc: "Organisieren Sie aus- und eingehende Rechnungen, verwalten Sie Ausnahmen und verfolgen Sie Entwürfe, Prüfungen, Freigaben, Zustellungen und Zahlungen als eigenständige, prüfbare Lebenszyklus-Zustände.",
      cta1: "15 Tage gratis testen", cta2: "Ihren Workflow besprechen",
      cards: [
        { title: "Lieferanten-Posteingang (AP)", text: "Importieren Sie Lieferanten-XML-/PDF-E-Rechnungen, nutzen Sie automatische Dublettenerkennung, prüfen Sie Original-XML vs. geparste Zeilen und erzwingen Sie Owner-/Admin-Freigaben." },
        { title: "Forderungen, Zahlungen & USt-Berichte", text: "Erfassen Sie Teil- oder Vollzahlungen per SEPA, verfolgen Sie 30/60+-Tage-Alterung und analysieren Sie Monatsumsatz, USt-Kategorien und Ländervolumen." },
        { title: "Rollenbasierter Zugriff & GoBD-Integrität", text: "Erzwingen Sie Owner-, Admin-, Mitglieds- und Steuerberater-RBAC-Rollen, wobei jede Rechnung, Zahlung und Kommentar in einer SHA-256-Hash-Kette versiegelt wird." },
      ],
    },
    accountants: {
      badge: "Lösungen · Steuerberater & -berater",
      title: "Eine sauberere Übergabe zwischen Unternehmen und Steuerberatern",
      desc: "Schluss mit verstreuten E-Mail-PDFs, fehlenden Leitweg-IDs und ungeprüften Summen. Prüfen Sie Mandanten-Ausnahme-Warteschlangen und laden Sie strukturierte DATEV-EXTF- oder französische FEC-Journale in einem Portal herunter.",
      cta1: "Steuerberater-Partnerschaften besprechen", cta2: "Steuerberater-Portal testen",
      cards: [
        { title: "Einwilligungsbasierter Mehrmandanten-Zugriff", text: "Mandanten gewähren Ihrer Kanzlei-E-Mail eine zeitlich begrenzte, widerrufbare Delegation — jede delegierte Prüfung wird im Audit-Trail des Mandanten nachgewiesen." },
        { title: "DATEV-EXTF- & französische FEC-Exporte", text: "Laden Sie SKR03/SKR04-DATEV-EXTF-v700-CSVs, DGFiP-FEC-Dateien, vollständige XML-/PDF-ZIP-Archive und erzeugte GoBD-Dossiers herunter." },
        { title: "Auto-CC & Ausnahmen-Übersicht", text: "Erhalten Sie automatische Kopien validierter ausgehender Rechnungen und erkennen Sie schnell überfällige Rechnungen, offene AP-Freigaben oder doppelte Lieferanten-Uploads." },
      ],
    },
  },
  fr: {
    smallBusiness: {
      badge: "Solutions · Petites entreprises & fondateurs solo",
      title: "Passez moins de temps à gérer vos factures",
      desc: "Diriger une entreprise en croissance implique de gérer clients, échéances, règles de TVA et documentation sans service comptable complet. NormInvoice simplifie la facturation quotidienne avec une validation claire et des flux guidés.",
      cta1: "Inscription gratuite · essai 15 jours", cta2: "Voir les offres (à partir de 0 €)",
      cards: [
        { title: "Création EN 16931 guidée", text: "Enregistrez une fois les acheteurs, numéros de TVA, IBAN et tarifs de prestation. Générez des fichiers ZUGFeRD, Factur-X ou XRechnung valides en quelques secondes." },
        { title: "Récurrent & suivi des paiements", text: "Automatisez les forfaits mensuels, suivez les soldes payés vs en retard sur votre tableau de bord et émettez des avoirs en 1 clic si nécessaire." },
        { title: "Prêt pour le transfrontalier", text: "Prise en charge du Kleinunternehmer § 19 UStG, de l'autoliquidation UE avec vérification VIES et d'exports DATEV/FEC propres pour votre conseiller fiscal." },
      ],
      note: "Remarque : NormInvoice fournit des outils logiciels de facturation structurée et une validation technique, et non un conseil comptable ou fiscal individualisé.",
    },
    financeTeams: {
      badge: "Solutions · Équipes finance & opérations",
      title: "Un espace de travail unique pour les opérations financières",
      desc: "Organisez les factures entrantes et sortantes, gérez les exceptions et suivez les brouillons, validations, approbations, livraisons et paiements comme des états de cycle de vie distincts et auditables.",
      cta1: "Démarrer l'essai de 15 jours", cta2: "Discuter de votre flux",
      cards: [
        { title: "Boîte de réception fournisseurs (AP)", text: "Intégrez les factures électroniques fournisseurs XML/PDF, exécutez une détection automatique des doublons, comparez le XML d'origine aux lignes analysées et imposez des approbations Owner/Admin." },
        { title: "Créances, paiements & rapports de TVA", text: "Enregistrez des règlements SEPA partiels ou complets, suivez les tranches de vieillissement 30/60+ jours et analysez le chiffre d'affaires mensuel, les catégories de TVA et le volume par pays." },
        { title: "Accès par rôle & intégrité GoBD", text: "Imposez les rôles RBAC Owner, Admin, Membre et Comptable, chaque facture, paiement et commentaire étant scellé dans une chaîne de hachage SHA-256." },
      ],
    },
    accountants: {
      badge: "Solutions · Comptables & conseillers fiscaux",
      title: "Une transmission plus propre entre entreprises et comptables",
      desc: "Finis les PDF éparpillés par e-mail, les Leitweg-ID manquants et les totaux non validés. Examinez les files d'exceptions clients et téléchargez des journaux DATEV EXTF ou FEC français structurés dans un seul portail.",
      cta1: "Discuter des partenariats comptables", cta2: "Essayer le portail comptable",
      cards: [
        { title: "Accès multi-clients avec consentement", text: "Les clients accordent à l'e-mail de votre cabinet une délégation limitée dans le temps et révocable — chaque revue déléguée est attestée dans la piste d'audit du client." },
        { title: "Exports DATEV EXTF & FEC français", text: "Téléchargez des CSV DATEV EXTF v700 SKR03/SKR04, des fichiers FEC DGFiP, des archives ZIP XML/PDF complètes et des dossiers GoBD générés." },
        { title: "Auto-CC & visibilité des exceptions", text: "Recevez des copies automatiques des factures sortantes validées et repérez rapidement les factures en retard, les approbations AP en attente ou les imports fournisseurs en double." },
      ],
    },
  },
};

// ── FAQ page ──
export interface FaqStrings {
  heroBadge: string; heroTitle: string; heroDesc: string;
  groups: { category: string; items: { q: string; a: string }[] }[];
  ctaTitle: string; ctaDesc: string; ctaBtn: string;
}

export const FAQ_STRINGS: Record<AppLocale, FaqStrings> = {
  en: {
    heroBadge: "Clear Answers", heroTitle: "Frequently Asked Questions",
    heroDesc: "Transparent details on NormInvoice capabilities, trials, pricing, and legal boundaries.",
    groups: [
      { category: "Product & Compliance", items: [
        { q: "What is NormInvoice?", a: "NormInvoice (Product of Trend&Brand) is a subscription-based software platform for creating, validating, receiving, archiving, and exporting European electronic invoices (EN 16931, ZUGFeRD 2.3, Factur-X 1.07, XRechnung 3.0.2 & Peppol BIS 3.0)." },
        { q: "Is NormInvoice a government agency or tax authority?", a: "No. NormInvoice is commercial SaaS software. We do not act as a bank, tax authority, or government-accredited clearance operator unless expressly authorized and verified." },
        { q: "Does a passed validation automatically make every invoice legally compliant?", a: "No. Technical validation checks your document against supported EN 16931 and national rulesets, but final tax treatment, VAT categorization, and recipient or gateway acceptance remain the responsibility of the issuer and their qualified tax advisor." },
        { q: "Which European countries are supported?", a: "See our live Countries & Standards page for all 13 European markets, where each country is clearly marked Available (Core), Partner-Operated, or Planned." },
      ] },
      { category: "Free Plan, 15-Day Trial & Subscriptions", items: [
        { q: "How do the Free plan and 15-day Free Trial work?", a: "New accounts receive a real database-tracked 15-day Free Trial with no credit card required (up to 15 finalized invoices and full workspace access). When the trial ends without a paid upgrade, your workspace moves cleanly to our ongoing €0 Free plan (up to 5 invoices/month) — you are never silently billed." },
        { q: "What does the Solo plan (€29/month) include?", a: "Solo (€29/month) unlocks up to 150 finalized e-invoices per month, recurring invoice schedules, incoming supplier inbox, automation rules, VIES VAT checks, reporting, and DATEV/FEC accounting exports." },
        { q: "Can I cancel my subscription online?", a: "Yes. Workspace owners and admins can cancel upcoming renewal directly from Settings > Billing & Quota at any time, or by emailing official@trendandbrands.com." },
      ] },
      { category: "Privacy, Security & Operations", items: [
        { q: "What happens to files uploaded to the free public validator?", a: "Public validator uploads are processed strictly in volatile RAM (zero-retention) and discarded immediately after your compliance report is generated." },
        { q: "Can I export all my company invoices and audit logs?", a: "Yes. You can export individual XML/PDF files, monthly ZIP archives, DATEV EXTF, French FEC ledgers, GoBD procedural dossiers, and full GDPR Art. 20 JSON exports at any time." },
        { q: "How do I contact NormInvoice?", a: "Email {email}, call {phone}, or submit the Contact form directly on this website." },
      ] },
    ],
    ctaTitle: "Still have a specific question?", ctaDesc: "Our team is happy to help clarify country support, integrations, or enterprise terms.", ctaBtn: "Contact Us →",
  },
  de: {
    heroBadge: "Klare Antworten", heroTitle: "Häufig gestellte Fragen",
    heroDesc: "Transparente Details zu NormInvoice-Funktionen, Tests, Preisen und rechtlichen Grenzen.",
    groups: [
      { category: "Produkt & Compliance", items: [
        { q: "Was ist NormInvoice?", a: "NormInvoice (ein Produkt von Trend&Brand) ist eine abonnementbasierte Software-Plattform zum Erstellen, Prüfen, Empfangen, Archivieren und Exportieren europäischer elektronischer Rechnungen (EN 16931, ZUGFeRD 2.3, Factur-X 1.07, XRechnung 3.0.2 & Peppol BIS 3.0)." },
        { q: "Ist NormInvoice eine Behörde oder Steuerbehörde?", a: "Nein. NormInvoice ist kommerzielle SaaS-Software. Wir handeln nicht als Bank, Steuerbehörde oder staatlich akkreditierter Clearing-Betreiber, sofern nicht ausdrücklich autorisiert und verifiziert." },
        { q: "Macht eine bestandene Prüfung jede Rechnung automatisch rechtskonform?", a: "Nein. Die technische Prüfung vergleicht Ihr Dokument mit den unterstützten EN-16931- und nationalen Regelwerken, doch die endgültige steuerliche Behandlung, USt-Kategorisierung und die Annahme durch Empfänger oder Gateway liegen in der Verantwortung des Ausstellers und seines qualifizierten Steuerberaters." },
        { q: "Welche europäischen Länder werden unterstützt?", a: "Auf unserer aktuellen Seite „Länder & Standards“ finden Sie alle 13 europäischen Märkte, wobei jedes Land klar als Verfügbar (Kern), Partner-betrieben oder Geplant gekennzeichnet ist." },
      ] },
      { category: "Kostenloser Tarif, 15-Tage-Test & Abos", items: [
        { q: "Wie funktionieren der kostenlose Tarif und der 15-Tage-Test?", a: "Neue Konten erhalten einen echten, datenbankgestützten 15-Tage-Test ohne Kreditkarte (bis zu 15 finalisierte Rechnungen und voller Workspace-Zugriff). Endet der Test ohne kostenpflichtiges Upgrade, wechselt Ihr Workspace sauber in unseren dauerhaften 0-€-Tarif (bis zu 5 Rechnungen/Monat) — es wird nie still abgebucht." },
        { q: "Was beinhaltet der Solo-Tarif (29 €/Monat)?", a: "Solo (29 €/Monat) schaltet bis zu 150 finalisierte E-Rechnungen pro Monat, wiederkehrende Rechnungszeitpläne, Lieferanten-Posteingang, Automatisierungsregeln, VIES-USt-Prüfungen, Berichte und DATEV-/FEC-Buchhaltungsexporte frei." },
        { q: "Kann ich mein Abo online kündigen?", a: "Ja. Workspace-Eigentümer und -Admins können die anstehende Verlängerung jederzeit direkt unter Einstellungen > Abrechnung & Kontingent kündigen oder per E-Mail an official@trendandbrands.com." },
      ] },
      { category: "Datenschutz, Sicherheit & Betrieb", items: [
        { q: "Was passiert mit Dateien, die in den kostenlosen öffentlichen Validator hochgeladen werden?", a: "Uploads im öffentlichen Validator werden ausschließlich im flüchtigen RAM verarbeitet (keine Speicherung) und sofort nach Erstellung Ihres Prüfberichts verworfen." },
        { q: "Kann ich alle meine Firmenrechnungen und Audit-Logs exportieren?", a: "Ja. Sie können jederzeit einzelne XML-/PDF-Dateien, monatliche ZIP-Archive, DATEV EXTF, französische FEC-Journale, GoBD-Verfahrensdossiers und vollständige DSGVO-Art.-20-JSON-Exporte exportieren." },
        { q: "Wie kontaktiere ich NormInvoice?", a: "Schreiben Sie an {email}, rufen Sie {phone} an oder senden Sie das Kontaktformular direkt auf dieser Website." },
      ] },
    ],
    ctaTitle: "Noch eine konkrete Frage?", ctaDesc: "Unser Team hilft gerne, Länderunterstützung, Integrationen oder Enterprise-Konditionen zu klären.", ctaBtn: "Kontakt aufnehmen →",
  },
  fr: {
    heroBadge: "Des réponses claires", heroTitle: "Questions fréquentes",
    heroDesc: "Des détails transparents sur les capacités de NormInvoice, les essais, les tarifs et les limites légales.",
    groups: [
      { category: "Produit & conformité", items: [
        { q: "Qu'est-ce que NormInvoice ?", a: "NormInvoice (un produit de Trend&Brand) est une plateforme logicielle par abonnement pour créer, valider, recevoir, archiver et exporter des factures électroniques européennes (EN 16931, ZUGFeRD 2.3, Factur-X 1.07, XRechnung 3.0.2 & Peppol BIS 3.0)." },
        { q: "NormInvoice est-il une administration ou une autorité fiscale ?", a: "Non. NormInvoice est un logiciel SaaS commercial. Nous n'agissons pas comme une banque, une autorité fiscale ou un opérateur de clearance accrédité par l'État, sauf autorisation et vérification expresses." },
        { q: "Une validation réussie rend-elle automatiquement chaque facture conforme sur le plan légal ?", a: "Non. La validation technique vérifie votre document par rapport aux jeux de règles EN 16931 et nationaux pris en charge, mais le traitement fiscal final, la catégorisation de la TVA et l'acceptation par le destinataire ou la passerelle restent de la responsabilité de l'émetteur et de son conseiller fiscal qualifié." },
        { q: "Quels pays européens sont pris en charge ?", a: "Consultez notre page « Pays & normes » à jour pour les 13 marchés européens, où chaque pays est clairement marqué Disponible (cœur), Opéré par un partenaire ou Planifié." },
      ] },
      { category: "Offre gratuite, essai 15 jours & abonnements", items: [
        { q: "Comment fonctionnent l'offre gratuite et l'essai gratuit de 15 jours ?", a: "Les nouveaux comptes bénéficient d'un véritable essai gratuit de 15 jours suivi en base de données, sans carte bancaire (jusqu'à 15 factures finalisées et accès complet à l'espace de travail). À la fin de l'essai sans mise à niveau payante, votre espace passe proprement à notre offre gratuite permanente à 0 € (jusqu'à 5 factures/mois) — vous n'êtes jamais facturé en silence." },
        { q: "Que comprend l'offre Solo (29 €/mois) ?", a: "Solo (29 €/mois) débloque jusqu'à 150 factures électroniques finalisées par mois, des échéanciers récurrents, la boîte de réception fournisseurs, des règles d'automatisation, les contrôles TVA VIES, les rapports et les exports comptables DATEV/FEC." },
        { q: "Puis-je annuler mon abonnement en ligne ?", a: "Oui. Les propriétaires et administrateurs d'espace de travail peuvent annuler le renouvellement à venir à tout moment depuis Paramètres > Facturation & quota, ou en écrivant à official@trendandbrands.com." },
      ] },
      { category: "Confidentialité, sécurité & exploitation", items: [
        { q: "Qu'advient-il des fichiers importés dans le validateur public gratuit ?", a: "Les imports du validateur public sont traités strictement en mémoire vive volatile (aucune conservation) et supprimés immédiatement après la génération de votre rapport de conformité." },
        { q: "Puis-je exporter toutes les factures et journaux d'audit de mon entreprise ?", a: "Oui. Vous pouvez exporter à tout moment des fichiers XML/PDF individuels, des archives ZIP mensuelles, DATEV EXTF, des journaux FEC français, des dossiers de procédure GoBD et des exports JSON RGPD Art. 20 complets." },
        { q: "Comment contacter NormInvoice ?", a: "Écrivez à {email}, appelez le {phone}, ou soumettez le formulaire de contact directement sur ce site." },
      ] },
    ],
    ctaTitle: "Vous avez encore une question précise ?", ctaDesc: "Notre équipe se fera un plaisir de clarifier la prise en charge des pays, les intégrations ou les conditions entreprise.", ctaBtn: "Nous contacter →",
  },
};

// ── Login / Sign-up (auth) page translations ──
export interface AuthStrings {
  pillars: { title: string; sub: string }[];
  heroTitle: string;
  heroSub: string;
  freePlanAvailable: string;
  trial15: string;
  isolationNote: string;
  tabLogin: string;
  tabSignup: string;
  headingLogin: string;
  headingRegister: string;
  subNext: string;
  subLogin: string;
  subRegister: string;
  fullName: string;
  fullNamePlaceholder: string;
  companyName: string;
  companyNamePlaceholder: string;
  primaryCountry: string;
  countryLabels: Record<string, string>;
  emailLabel: string;
  emailPlaceholder: string;
  passwordLabel: string;
  passwordPlaceholderRegister: string;
  passwordPlaceholderLogin: string;
  showPassword: string;
  hidePassword: string;
  rememberMe: string;
  forgotPassword: string;
  termsPre: string;
  termsTos: string;
  termsMid1: string;
  termsPrivacy: string;
  termsMid2: string;
  termsDpa: string;
  termsPost: string;
  marketingOptIn: string;
  twoFactorCode: string;
  twoFactorPlaceholder: string;
  twoFactorHint: string;
  btnWait: string;
  btnVerifyLogin: string;
  btnLogin: string;
  btnCreate: string;
  freePlanPill: string;
  newHere: string;
  createAccount: string;
  haveAccount: string;
  logInSwitch: string;
  demoBtn: string;
  demoNote: string;
  loadingAuth: string;
  errAcceptTerms: string;
  errAuthFailed: string;
  errAuthError: string;
  errDemoFailed: string;
}

export const AUTH_STRINGS: Record<AppLocale, AuthStrings> = {
  en: {
    pillars: [
      { title: "Create & Send Electronic Invoices", sub: "EN 16931, ZUGFeRD 2.3, Factur-X & XRechnung" },
      { title: "Manage Invoices & Payments", sub: "Outgoing billing, supplier inbox & AR tracking" },
      { title: "Stay Compliant with EU Requirements", sub: "Pre-send validation & GoBD SHA-256 audit logs" },
      { title: "Track Reports & Business Insights", sub: "Real-time trends, VAT breakdowns & DATEV/FEC" },
    ],
    heroTitle: "Welcome to NormInvoice",
    heroSub: "Create, send, receive, and manage electronic invoices with a simple, compliant, and modern European platform.",
    freePlanAvailable: "Free plan available",
    trial15: "15-day free trial",
    isolationNote: "Every organization workspace is strictly isolated. No credit card is required to start your 15-day trial.",
    tabLogin: "Log in",
    tabSignup: "Sign up",
    headingLogin: "Log in to NormInvoice",
    headingRegister: "Create your workspace",
    subNext: "Please sign in to continue to your requested workspace page.",
    subLogin: "Access your invoices, compliance reports, and business workspace.",
    subRegister: "Starts immediately with a real 15-day free trial — no credit card needed.",
    fullName: "Full name",
    fullNamePlaceholder: "Anna Schmidt",
    companyName: "Company name",
    companyNamePlaceholder: "Schmidt GmbH",
    primaryCountry: "Primary country",
    countryLabels: {
      DE: "Germany (ZUGFeRD / XRechnung)",
      BE: "Belgium (Peppol BIS 3.0)",
      FR: "France (Factur-X 1.07)",
      PL: "Poland (KSeF)",
      IT: "Italy (FatturaPA)",
      ES: "Spain",
      NL: "Netherlands",
      AT: "Austria",
      GB: "United Kingdom",
    },
    emailLabel: "Email address",
    emailPlaceholder: "Enter your work email",
    passwordLabel: "Password",
    passwordPlaceholderRegister: "Min. 8 chars (letters + numbers)",
    passwordPlaceholderLogin: "Enter your password",
    showPassword: "Show password",
    hidePassword: "Hide password",
    rememberMe: "Remember me",
    forgotPassword: "Forgot password?",
    termsPre: "I agree to the ",
    termsTos: "Terms of Service",
    termsMid1: ", acknowledge the ",
    termsPrivacy: "Privacy Policy",
    termsMid2: ", and accept the ",
    termsDpa: "DPA",
    termsPost: ".",
    marketingOptIn: "Optional: Send me product updates and European e-invoicing compliance news.",
    twoFactorCode: "Two-factor code",
    twoFactorPlaceholder: "6-digit code or backup code",
    twoFactorHint: "Enter the code from your authenticator app, or a one-time backup code.",
    btnWait: "Please wait…",
    btnVerifyLogin: "Verify & log in",
    btnLogin: "Log in",
    btnCreate: "Create Account",
    freePlanPill: "Free plan available · 15-day free trial",
    newHere: "New to NormInvoice?",
    createAccount: "Create an account",
    haveAccount: "Already have an account?",
    logInSwitch: "Log in",
    demoBtn: "Explore Demo Workspace (Sample Data)",
    demoNote: "Separate sample organization. Your registered company workspace is always 100% private.",
    loadingAuth: "Loading authentication…",
    errAcceptTerms: "Please accept the Terms of Service and acknowledge the Privacy Policy to continue.",
    errAuthFailed: "Authentication failed",
    errAuthError: "Authentication error",
    errDemoFailed: "Demo login failed",
  },
  de: {
    pillars: [
      { title: "E-Rechnungen erstellen & versenden", sub: "EN 16931, ZUGFeRD 2.3, Factur-X & XRechnung" },
      { title: "Rechnungen & Zahlungen verwalten", sub: "Ausgangsrechnungen, Lieferanten-Eingang & Forderungen" },
      { title: "EU-Vorgaben einhalten", sub: "Validierung vor dem Versand & GoBD-SHA-256-Audit-Logs" },
      { title: "Berichte & Geschäftskennzahlen verfolgen", sub: "Echtzeit-Trends, USt.-Aufschlüsselung & DATEV/FEC" },
    ],
    heroTitle: "Willkommen bei NormInvoice",
    heroSub: "Erstellen, versenden, empfangen und verwalten Sie E-Rechnungen mit einer einfachen, konformen und modernen europäischen Plattform.",
    freePlanAvailable: "Kostenloser Tarif verfügbar",
    trial15: "15 Tage kostenlos testen",
    isolationNote: "Jeder Organisations-Workspace ist strikt isoliert. Für den Start Ihrer 15-tägigen Testphase ist keine Kreditkarte erforderlich.",
    tabLogin: "Anmelden",
    tabSignup: "Registrieren",
    headingLogin: "Bei NormInvoice anmelden",
    headingRegister: "Ihren Workspace erstellen",
    subNext: "Bitte melden Sie sich an, um zur gewünschten Workspace-Seite fortzufahren.",
    subLogin: "Greifen Sie auf Ihre Rechnungen, Compliance-Berichte und Ihren Geschäfts-Workspace zu.",
    subRegister: "Startet sofort mit einer echten 15-tägigen kostenlosen Testphase — keine Kreditkarte nötig.",
    fullName: "Vollständiger Name",
    fullNamePlaceholder: "Anna Schmidt",
    companyName: "Firmenname",
    companyNamePlaceholder: "Schmidt GmbH",
    primaryCountry: "Hauptland",
    countryLabels: {
      DE: "Deutschland (ZUGFeRD / XRechnung)",
      BE: "Belgien (Peppol BIS 3.0)",
      FR: "Frankreich (Factur-X 1.07)",
      PL: "Polen (KSeF)",
      IT: "Italien (FatturaPA)",
      ES: "Spanien",
      NL: "Niederlande",
      AT: "Österreich",
      GB: "Vereinigtes Königreich",
    },
    emailLabel: "E-Mail-Adresse",
    emailPlaceholder: "Geschäftliche E-Mail eingeben",
    passwordLabel: "Passwort",
    passwordPlaceholderRegister: "Mind. 8 Zeichen (Buchstaben + Zahlen)",
    passwordPlaceholderLogin: "Passwort eingeben",
    showPassword: "Passwort anzeigen",
    hidePassword: "Passwort verbergen",
    rememberMe: "Angemeldet bleiben",
    forgotPassword: "Passwort vergessen?",
    termsPre: "Ich stimme den ",
    termsTos: "Nutzungsbedingungen",
    termsMid1: " zu, erkenne die ",
    termsPrivacy: "Datenschutzerklärung",
    termsMid2: " an und akzeptiere den ",
    termsDpa: "AVV",
    termsPost: ".",
    marketingOptIn: "Optional: Senden Sie mir Produkt-Updates und Neuigkeiten zur europäischen E-Rechnungs-Compliance.",
    twoFactorCode: "Zwei-Faktor-Code",
    twoFactorPlaceholder: "6-stelliger Code oder Backup-Code",
    twoFactorHint: "Geben Sie den Code aus Ihrer Authenticator-App oder einen einmaligen Backup-Code ein.",
    btnWait: "Bitte warten…",
    btnVerifyLogin: "Prüfen & anmelden",
    btnLogin: "Anmelden",
    btnCreate: "Konto erstellen",
    freePlanPill: "Kostenloser Tarif · 15 Tage kostenlos testen",
    newHere: "Neu bei NormInvoice?",
    createAccount: "Konto erstellen",
    haveAccount: "Sie haben bereits ein Konto?",
    logInSwitch: "Anmelden",
    demoBtn: "Demo-Workspace erkunden (Beispieldaten)",
    demoNote: "Separate Beispielorganisation. Ihr registrierter Firmen-Workspace bleibt stets 100 % privat.",
    loadingAuth: "Authentifizierung wird geladen…",
    errAcceptTerms: "Bitte akzeptieren Sie die Nutzungsbedingungen und bestätigen Sie die Datenschutzerklärung, um fortzufahren.",
    errAuthFailed: "Authentifizierung fehlgeschlagen",
    errAuthError: "Authentifizierungsfehler",
    errDemoFailed: "Demo-Anmeldung fehlgeschlagen",
  },
  fr: {
    pillars: [
      { title: "Créer & envoyer des factures électroniques", sub: "EN 16931, ZUGFeRD 2.3, Factur-X & XRechnung" },
      { title: "Gérer les factures & paiements", sub: "Facturation sortante, boîte fournisseurs & suivi des créances" },
      { title: "Rester conforme aux exigences de l'UE", sub: "Validation avant envoi & journaux d'audit GoBD SHA-256" },
      { title: "Suivre rapports & indicateurs d'activité", sub: "Tendances en temps réel, ventilation TVA & DATEV/FEC" },
    ],
    heroTitle: "Bienvenue sur NormInvoice",
    heroSub: "Créez, envoyez, recevez et gérez vos factures électroniques avec une plateforme européenne simple, conforme et moderne.",
    freePlanAvailable: "Offre gratuite disponible",
    trial15: "Essai gratuit de 15 jours",
    isolationNote: "Chaque espace d'organisation est strictement isolé. Aucune carte bancaire n'est requise pour démarrer votre essai de 15 jours.",
    tabLogin: "Se connecter",
    tabSignup: "S'inscrire",
    headingLogin: "Se connecter à NormInvoice",
    headingRegister: "Créez votre espace de travail",
    subNext: "Veuillez vous connecter pour continuer vers la page demandée.",
    subLogin: "Accédez à vos factures, rapports de conformité et espace de travail.",
    subRegister: "Démarre immédiatement avec un vrai essai gratuit de 15 jours — sans carte bancaire.",
    fullName: "Nom complet",
    fullNamePlaceholder: "Anna Schmidt",
    companyName: "Nom de l'entreprise",
    companyNamePlaceholder: "Schmidt GmbH",
    primaryCountry: "Pays principal",
    countryLabels: {
      DE: "Allemagne (ZUGFeRD / XRechnung)",
      BE: "Belgique (Peppol BIS 3.0)",
      FR: "France (Factur-X 1.07)",
      PL: "Pologne (KSeF)",
      IT: "Italie (FatturaPA)",
      ES: "Espagne",
      NL: "Pays-Bas",
      AT: "Autriche",
      GB: "Royaume-Uni",
    },
    emailLabel: "Adresse e-mail",
    emailPlaceholder: "Saisissez votre e-mail professionnel",
    passwordLabel: "Mot de passe",
    passwordPlaceholderRegister: "Min. 8 caractères (lettres + chiffres)",
    passwordPlaceholderLogin: "Saisissez votre mot de passe",
    showPassword: "Afficher le mot de passe",
    hidePassword: "Masquer le mot de passe",
    rememberMe: "Se souvenir de moi",
    forgotPassword: "Mot de passe oublié ?",
    termsPre: "J'accepte les ",
    termsTos: "Conditions de service",
    termsMid1: ", je reconnais la ",
    termsPrivacy: "Politique de confidentialité",
    termsMid2: " et j'accepte le ",
    termsDpa: "DPA",
    termsPost: ".",
    marketingOptIn: "Facultatif : envoyez-moi les mises à jour produit et l'actualité de la conformité à la facturation électronique européenne.",
    twoFactorCode: "Code à deux facteurs",
    twoFactorPlaceholder: "Code à 6 chiffres ou code de secours",
    twoFactorHint: "Saisissez le code de votre application d'authentification ou un code de secours à usage unique.",
    btnWait: "Veuillez patienter…",
    btnVerifyLogin: "Vérifier & se connecter",
    btnLogin: "Se connecter",
    btnCreate: "Créer un compte",
    freePlanPill: "Offre gratuite · essai gratuit de 15 jours",
    newHere: "Nouveau sur NormInvoice ?",
    createAccount: "Créer un compte",
    haveAccount: "Vous avez déjà un compte ?",
    logInSwitch: "Se connecter",
    demoBtn: "Explorer l'espace démo (données d'exemple)",
    demoNote: "Organisation d'exemple distincte. Votre espace d'entreprise enregistré reste toujours 100 % privé.",
    loadingAuth: "Chargement de l'authentification…",
    errAcceptTerms: "Veuillez accepter les Conditions de service et reconnaître la Politique de confidentialité pour continuer.",
    errAuthFailed: "Échec de l'authentification",
    errAuthError: "Erreur d'authentification",
    errDemoFailed: "Échec de la connexion démo",
  },
};

// ── Onboarding (first-run workspace setup) translations ──
export interface OnboardingStrings {
  welcome: (name: string) => string;
  title: string;
  subtitle: string;
  steps: [string, string, string];
  // Step 1 — company & tax
  legalName: string;
  managingDirector: string;
  registrationId: string;
  street: string;
  postalCode: string;
  city: string;
  country: string;
  vatId: string;
  checkVies: string;
  taxNumber: string;
  kleinunternehmer: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  continue: string;
  // Step 2 — banking & numbering
  iban: string;
  ibanValid: string;
  ibanInvalid: string;
  bic: string;
  accountHolder: string;
  invoicePrefix: string;
  creditNotePrefix: string;
  nextSeq: string;
  firstInvoice: string;
  paymentTerms: string;
  defaultFormat: string;
  fmtZugferd: string;
  fmtFacturx: string;
  fmtXrechnungCii: string;
  fmtXrechnungUbl: string;
  fmtPeppol: string;
  back: string;
  saveFinish: string;
  saving: string;
  // Step 3 — connect & start
  ready: string;
  chooseFirst: string;
  cardInvoiceTitle: string;
  cardInvoiceText: string;
  cardStripeTitle: string;
  cardStripeText: string;
  cardWooTitle: string;
  cardWooText: string;
  auditNote: string;
  goDashboard: string;
  // validation + errors
  vLegalName: string;
  vAddress: string;
  vVatOrTax: string;
  vContactEmail: string;
  vIbanChecksum: string;
  vPrefix: string;
  saveError: string;
}

export const ONBOARDING_STRINGS: Record<AppLocale, OnboardingStrings> = {
  en: {
    welcome: (n) => (n ? `Welcome, ${n}` : "Welcome"),
    title: "Set up your e-invoicing workspace",
    subtitle: "These details appear on every invoice and are required by EN 16931. You can change them later in Settings.",
    steps: ["Company & tax", "Banking & numbering", "Connect & start"],
    legalName: "Company legal name (BT-27) *",
    managingDirector: "Managing director (Geschäftsführer)",
    registrationId: "Commercial register (e.g. HRB 12345 B)",
    street: "Street & number *",
    postalCode: "Postal code *",
    city: "City *",
    country: "Country *",
    vatId: "EU VAT ID (BT-31)",
    checkVies: "Check VIES",
    taxNumber: "Tax number / Steuernummer (BT-32)",
    kleinunternehmer: "Small business exemption (Kleinunternehmer § 19 UStG) — invoices without VAT",
    contactName: "Billing contact name (BG-6)",
    contactPhone: "Contact phone",
    contactEmail: "Contact email *",
    continue: "Continue →",
    iban: "IBAN (BT-84)",
    ibanValid: "✓ Valid IBAN checksum (ISO 13616)",
    ibanInvalid: "✗ Invalid IBAN checksum",
    bic: "BIC (BT-86)",
    accountHolder: "Account holder",
    invoicePrefix: "Invoice number prefix",
    creditNotePrefix: "Credit note prefix",
    nextSeq: "Next sequence number",
    firstInvoice: "First invoice:",
    paymentTerms: "Payment terms (days)",
    defaultFormat: "Default e-invoice format",
    fmtZugferd: "ZUGFeRD 2.3 — PDF + XML (Germany B2B)",
    fmtFacturx: "Factur-X 1.07 — PDF + XML (France)",
    fmtXrechnungCii: "XRechnung 3.0.2 CII (German public sector)",
    fmtXrechnungUbl: "XRechnung 3.0.2 UBL (German public sector)",
    fmtPeppol: "Peppol BIS 3.0 (Belgium / EU network)",
    back: "← Back",
    saveFinish: "Save & finish setup",
    saving: "Saving…",
    ready: "Your workspace is ready",
    chooseFirst: "Choose how you want to create your first compliant e-invoice:",
    cardInvoiceTitle: "Create an invoice",
    cardInvoiceText: "Manual invoice builder with live validation.",
    cardStripeTitle: "Connect Stripe",
    cardStripeText: "Auto-convert Stripe invoices via webhook.",
    cardWooTitle: "Connect WooCommerce",
    cardWooText: "Install our plugin & paste your secret.",
    auditNote: "Setup recorded in your GoBD audit trail.",
    goDashboard: "Go to dashboard",
    vLegalName: "Company legal name is required.",
    vAddress: "Full business address is required (EN 16931 BG-5).",
    vVatOrTax: "Provide a VAT ID or a national tax number (BT-31 / BT-32).",
    vContactEmail: "Contact email is required.",
    vIbanChecksum: "This IBAN fails the ISO 13616 checksum. Please check for typos.",
    vPrefix: "Invoice number prefix is required.",
    saveError: "Could not save",
  },
  de: {
    welcome: (n) => (n ? `Willkommen, ${n}` : "Willkommen"),
    title: "Richten Sie Ihren E-Rechnungs-Workspace ein",
    subtitle: "Diese Angaben erscheinen auf jeder Rechnung und sind nach EN 16931 erforderlich. Sie können sie später in den Einstellungen ändern.",
    steps: ["Unternehmen & Steuer", "Bank & Nummernkreis", "Verbinden & starten"],
    legalName: "Gesetzlicher Firmenname (BT-27) *",
    managingDirector: "Geschäftsführer",
    registrationId: "Handelsregister (z. B. HRB 12345 B)",
    street: "Straße & Hausnummer *",
    postalCode: "PLZ *",
    city: "Stadt *",
    country: "Land *",
    vatId: "USt-IdNr. (BT-31)",
    checkVies: "VIES prüfen",
    taxNumber: "Steuernummer (BT-32)",
    kleinunternehmer: "Kleinunternehmerregelung (§ 19 UStG) — Rechnungen ohne USt.",
    contactName: "Name des Rechnungskontakts (BG-6)",
    contactPhone: "Telefon",
    contactEmail: "Kontakt-E-Mail *",
    continue: "Weiter →",
    iban: "IBAN (BT-84)",
    ibanValid: "✓ Gültige IBAN-Prüfsumme (ISO 13616)",
    ibanInvalid: "✗ Ungültige IBAN-Prüfsumme",
    bic: "BIC (BT-86)",
    accountHolder: "Kontoinhaber",
    invoicePrefix: "Rechnungsnummer-Präfix",
    creditNotePrefix: "Gutschrift-Präfix",
    nextSeq: "Nächste laufende Nummer",
    firstInvoice: "Erste Rechnung:",
    paymentTerms: "Zahlungsziel (Tage)",
    defaultFormat: "Standard-E-Rechnungsformat",
    fmtZugferd: "ZUGFeRD 2.3 — PDF + XML (Deutschland B2B)",
    fmtFacturx: "Factur-X 1.07 — PDF + XML (Frankreich)",
    fmtXrechnungCii: "XRechnung 3.0.2 CII (deutscher öffentlicher Sektor)",
    fmtXrechnungUbl: "XRechnung 3.0.2 UBL (deutscher öffentlicher Sektor)",
    fmtPeppol: "Peppol BIS 3.0 (Belgien / EU-Netzwerk)",
    back: "← Zurück",
    saveFinish: "Speichern & Einrichtung abschließen",
    saving: "Speichern…",
    ready: "Ihr Workspace ist bereit",
    chooseFirst: "Wählen Sie, wie Sie Ihre erste konforme E-Rechnung erstellen möchten:",
    cardInvoiceTitle: "Rechnung erstellen",
    cardInvoiceText: "Manueller Rechnungs-Builder mit Live-Validierung.",
    cardStripeTitle: "Stripe verbinden",
    cardStripeText: "Stripe-Rechnungen automatisch per Webhook umwandeln.",
    cardWooTitle: "WooCommerce verbinden",
    cardWooText: "Unser Plugin installieren & Ihr Geheimnis einfügen.",
    auditNote: "Einrichtung in Ihrem GoBD-Audit-Trail erfasst.",
    goDashboard: "Zum Dashboard",
    vLegalName: "Der gesetzliche Firmenname ist erforderlich.",
    vAddress: "Die vollständige Geschäftsadresse ist erforderlich (EN 16931 BG-5).",
    vVatOrTax: "Geben Sie eine USt-IdNr. oder eine nationale Steuernummer an (BT-31 / BT-32).",
    vContactEmail: "Die Kontakt-E-Mail ist erforderlich.",
    vIbanChecksum: "Diese IBAN besteht die ISO-13616-Prüfsumme nicht. Bitte auf Tippfehler prüfen.",
    vPrefix: "Das Rechnungsnummer-Präfix ist erforderlich.",
    saveError: "Konnte nicht gespeichert werden",
  },
  fr: {
    welcome: (n) => (n ? `Bienvenue, ${n}` : "Bienvenue"),
    title: "Configurez votre espace de facturation électronique",
    subtitle: "Ces informations figurent sur chaque facture et sont requises par la norme EN 16931. Vous pourrez les modifier plus tard dans les Paramètres.",
    steps: ["Entreprise & TVA", "Banque & numérotation", "Connecter & démarrer"],
    legalName: "Raison sociale (BT-27) *",
    managingDirector: "Gérant / Directeur général",
    registrationId: "Registre du commerce (ex. RCS 123 456 789)",
    street: "Rue & numéro *",
    postalCode: "Code postal *",
    city: "Ville *",
    country: "Pays *",
    vatId: "N° de TVA intracommunautaire (BT-31)",
    checkVies: "Vérifier VIES",
    taxNumber: "Numéro fiscal / SIRET (BT-32)",
    kleinunternehmer: "Franchise en base de TVA — factures sans TVA",
    contactName: "Nom du contact de facturation (BG-6)",
    contactPhone: "Téléphone",
    contactEmail: "E-mail de contact *",
    continue: "Continuer →",
    iban: "IBAN (BT-84)",
    ibanValid: "✓ Somme de contrôle IBAN valide (ISO 13616)",
    ibanInvalid: "✗ Somme de contrôle IBAN invalide",
    bic: "BIC (BT-86)",
    accountHolder: "Titulaire du compte",
    invoicePrefix: "Préfixe de numéro de facture",
    creditNotePrefix: "Préfixe d'avoir",
    nextSeq: "Prochain numéro séquentiel",
    firstInvoice: "Première facture :",
    paymentTerms: "Délai de paiement (jours)",
    defaultFormat: "Format d'e-facture par défaut",
    fmtZugferd: "ZUGFeRD 2.3 — PDF + XML (Allemagne B2B)",
    fmtFacturx: "Factur-X 1.07 — PDF + XML (France)",
    fmtXrechnungCii: "XRechnung 3.0.2 CII (secteur public allemand)",
    fmtXrechnungUbl: "XRechnung 3.0.2 UBL (secteur public allemand)",
    fmtPeppol: "Peppol BIS 3.0 (Belgique / réseau UE)",
    back: "← Retour",
    saveFinish: "Enregistrer & terminer la configuration",
    saving: "Enregistrement…",
    ready: "Votre espace est prêt",
    chooseFirst: "Choisissez comment créer votre première e-facture conforme :",
    cardInvoiceTitle: "Créer une facture",
    cardInvoiceText: "Générateur de factures manuel avec validation en direct.",
    cardStripeTitle: "Connecter Stripe",
    cardStripeText: "Convertir automatiquement les factures Stripe via webhook.",
    cardWooTitle: "Connecter WooCommerce",
    cardWooText: "Installez notre plugin & collez votre secret.",
    auditNote: "Configuration enregistrée dans votre piste d'audit GoBD.",
    goDashboard: "Aller au tableau de bord",
    vLegalName: "La raison sociale est requise.",
    vAddress: "L'adresse complète de l'entreprise est requise (EN 16931 BG-5).",
    vVatOrTax: "Indiquez un n° de TVA ou un numéro fiscal national (BT-31 / BT-32).",
    vContactEmail: "L'e-mail de contact est requis.",
    vIbanChecksum: "Cet IBAN échoue à la somme de contrôle ISO 13616. Vérifiez les fautes de frappe.",
    vPrefix: "Le préfixe de numéro de facture est requis.",
    saveError: "Enregistrement impossible",
  },
};

// ── Reports / analytics page ──
export interface ReportsStrings {
  loading: string;
  title: string;
  subtitle: string;
  exportCsv: string;
  exportJson: string;
  datevFec: string;
  kpiInvoiced: string;
  kpiInvoicedSub: (n: number) => string;
  kpiCollected: string;
  kpiCollectedSub: string;
  kpiOutstanding: string;
  kpiOutstandingSub: string;
  kpiCompliance: string;
  kpiComplianceSub: (n: number) => string;
  ageingTitle: string;
  ageingDesc: string;
  ageCurrent: string;
  age1to30: string;
  age31to60: string;
  age60plus: string;
  payablesLine: (unpaid: string, count: number, pending: number) => string;
  byCountryTitle: string;
  noInvoices: string;
  invoiceCount: (n: number) => string;
  vatTitle: string;
  noVat: string;
  thCategory: string;
  thRate: string;
  thNet: string;
  thVat: string;
}

export const REPORTS_STRINGS: Record<AppLocale, ReportsStrings> = {
  en: {
    loading: "Computing real-time financial & compliance analytics…",
    title: "Financial, Receivables Ageing & VAT Analytics",
    subtitle: "100% live metrics computed directly from your organization's GoBD-archived invoices and incoming payables.",
    exportCsv: "Export CSV",
    exportJson: "Export JSON",
    datevFec: "DATEV / FEC",
    kpiInvoiced: "Total Invoiced (Valid)",
    kpiInvoicedSub: (n) => `${n} finalized docs`,
    kpiCollected: "Collected (Paid)",
    kpiCollectedSub: "Settled invoices",
    kpiOutstanding: "Outstanding Receivables",
    kpiOutstandingSub: "Awaiting payment",
    kpiCompliance: "First-Pass Compliance Rate",
    kpiComplianceSub: (n) => `${n}% delivered to buyers`,
    ageingTitle: "Receivables Overdue Ageing",
    ageingDesc: "Unpaid outgoing invoices grouped by days past due date (BT-9).",
    ageCurrent: "Current / Not Due",
    age1to30: "1–30 Days Overdue",
    age31to60: "31–60 Days Overdue",
    age60plus: "60+ Days Overdue",
    payablesLine: (unpaid, count, pending) => `${unpaid} unpaid across ${count} archived supplier document(s) (${pending} pending approval).`,
    byCountryTitle: "Revenue & Volume by Buyer Country",
    noInvoices: "No finalized invoices yet.",
    invoiceCount: (n) => `${n} invoice(s)`,
    vatTitle: "VAT Breakdown Summary (UStVA / Steuerberater Overview)",
    noVat: "No VAT breakdown data yet.",
    thCategory: "EN 16931 Category",
    thRate: "Rate",
    thNet: "Net Base (BT-116)",
    thVat: "VAT Amount (BT-117)",
  },
  de: {
    loading: "Finanz- & Compliance-Analysen werden in Echtzeit berechnet…",
    title: "Finanzen, Forderungsalterung & USt.-Analysen",
    subtitle: "100 % Live-Kennzahlen, direkt aus den GoBD-archivierten Rechnungen und Eingangsverbindlichkeiten Ihrer Organisation berechnet.",
    exportCsv: "CSV exportieren",
    exportJson: "JSON exportieren",
    datevFec: "DATEV / FEC",
    kpiInvoiced: "Gesamt fakturiert (gültig)",
    kpiInvoicedSub: (n) => `${n} finalisierte Belege`,
    kpiCollected: "Vereinnahmt (bezahlt)",
    kpiCollectedSub: "Beglichene Rechnungen",
    kpiOutstanding: "Offene Forderungen",
    kpiOutstandingSub: "Warten auf Zahlung",
    kpiCompliance: "Konformitätsquote beim ersten Durchlauf",
    kpiComplianceSub: (n) => `${n}% an Käufer zugestellt`,
    ageingTitle: "Alterung überfälliger Forderungen",
    ageingDesc: "Unbezahlte Ausgangsrechnungen, gruppiert nach Tagen über Fälligkeit (BT-9).",
    ageCurrent: "Aktuell / nicht fällig",
    age1to30: "1–30 Tage überfällig",
    age31to60: "31–60 Tage überfällig",
    age60plus: "60+ Tage überfällig",
    payablesLine: (unpaid, count, pending) => `${unpaid} unbezahlt über ${count} archivierte Lieferantenbelege (${pending} zur Freigabe ausstehend).`,
    byCountryTitle: "Umsatz & Volumen nach Käuferland",
    noInvoices: "Noch keine finalisierten Rechnungen.",
    invoiceCount: (n) => `${n} Rechnung(en)`,
    vatTitle: "USt.-Aufschlüsselung (UStVA / Steuerberater-Übersicht)",
    noVat: "Noch keine USt.-Aufschlüsselungsdaten.",
    thCategory: "EN-16931-Kategorie",
    thRate: "Satz",
    thNet: "Nettobasis (BT-116)",
    thVat: "USt.-Betrag (BT-117)",
  },
  fr: {
    loading: "Calcul des analyses financières & de conformité en temps réel…",
    title: "Analyses financières, âge des créances & TVA",
    subtitle: "Indicateurs 100 % en direct, calculés directement à partir des factures archivées GoBD et des dettes fournisseurs de votre organisation.",
    exportCsv: "Exporter CSV",
    exportJson: "Exporter JSON",
    datevFec: "DATEV / FEC",
    kpiInvoiced: "Total facturé (valide)",
    kpiInvoicedSub: (n) => `${n} documents finalisés`,
    kpiCollected: "Encaissé (payé)",
    kpiCollectedSub: "Factures réglées",
    kpiOutstanding: "Créances en attente",
    kpiOutstandingSub: "En attente de paiement",
    kpiCompliance: "Taux de conformité au premier passage",
    kpiComplianceSub: (n) => `${n}% livrés aux acheteurs`,
    ageingTitle: "Âge des créances échues",
    ageingDesc: "Factures sortantes impayées regroupées par jours de retard (BT-9).",
    ageCurrent: "À jour / non échu",
    age1to30: "1–30 jours de retard",
    age31to60: "31–60 jours de retard",
    age60plus: "60+ jours de retard",
    payablesLine: (unpaid, count, pending) => `${unpaid} impayés sur ${count} document(s) fournisseur archivé(s) (${pending} en attente d'approbation).`,
    byCountryTitle: "Chiffre d'affaires & volume par pays acheteur",
    noInvoices: "Aucune facture finalisée pour le moment.",
    invoiceCount: (n) => `${n} facture(s)`,
    vatTitle: "Récapitulatif TVA (UStVA / vue comptable)",
    noVat: "Aucune donnée de ventilation TVA pour le moment.",
    thCategory: "Catégorie EN 16931",
    thRate: "Taux",
    thNet: "Base nette (BT-116)",
    thVat: "Montant TVA (BT-117)",
  },
};

// ── Exports / GoBD audit center ──
export interface ExportsStrings {
  title: string;
  subtitle: string;
  chainVerified: (n: number) => string;
  chainBroken: (id: number | null) => string;
  downloadVerfahren: string;
  paramsTitle: string;
  paramsDesc: string;
  fromDate: string;
  toDate: string;
  chartOfAccounts: string;
  beraternummer: string;
  mandantennummer: string;
  archiveTitle: string;
  archiveDesc: string;
  archiveBtn: string;
  datevTitle: string;
  datevDesc: string;
  datevBtn: (skr: string) => string;
  fecTitle: string;
  fecDesc: string;
  fecBtn: string;
  gobdTitle: string;
  gobdDesc: string;
  gobdBtn: string;
}

export const EXPORTS_STRINGS: Record<AppLocale, ExportsStrings> = {
  en: {
    title: "Accountant Exports & GoBD Audit Center",
    subtitle: "Generate tax-advisor-ready German DATEV EXTF, French DGFiP FEC, complete PDF+XML archive bundles, and GoBD procedural documentation.",
    chainVerified: (n) => `GoBD SHA-256 Audit Hash-Chain VERIFIED (${n} tamper-evident events in your organization)`,
    chainBroken: (id) => `Hash-chain mismatch detected at event #${id}`,
    downloadVerfahren: "Download Verfahrensdokumentation",
    paramsTitle: "Export Period & Accounting Parameters",
    paramsDesc: "All exports below are strictly scoped to your organization and exclude DRAFT invoices.",
    fromDate: "From Date",
    toDate: "To Date",
    chartOfAccounts: "German Chart of Accounts",
    beraternummer: "DATEV Beraternummer",
    mandantennummer: "DATEV Mandantennummer",
    archiveTitle: "Complete Accountant Archive (.zip)",
    archiveDesc: "One-click bundle containing all validated Hybrid PDF/A-3 + XML files in the selected period, DATEV EXTF, French FEC, and a SHA-256 GoBD Integrity Manifest.",
    archiveBtn: "Download Complete Archive ZIP",
    datevTitle: "German DATEV EXTF v700 (Buchungsstapel)",
    datevDesc: "Formula-injection-hardened CSV formatted for direct import into DATEV Unternehmen Online & Kanzlei-Rechnungswesen.",
    datevBtn: (skr) => `Download DATEV EXTF (${skr})`,
    fecTitle: "French DGFiP FEC (Art. L47 A-I LPF)",
    fecDesc: "18-column tab-separated Fichier des Écritures Comptables compliant with French tax audit formatting.",
    fecBtn: "Download French FEC (.txt)",
    gobdTitle: "GoBD Verfahrensdokumentation (BEG IV)",
    gobdDesc: "Auto-populated technical procedural documentation for German tax audits (§ 147 AO), stamped with your live SHA-256 audit chain head.",
    gobdBtn: "Download GoBD Dossier (.md)",
  },
  de: {
    title: "Steuerberater-Exporte & GoBD-Audit-Center",
    subtitle: "Erstellen Sie steuerberaterfertige DATEV-EXTF-Dateien, französische DGFiP-FEC, vollständige PDF+XML-Archivpakete und GoBD-Verfahrensdokumentation.",
    chainVerified: (n) => `GoBD-SHA-256-Audit-Hashkette VERIFIZIERT (${n} manipulationssichere Ereignisse in Ihrer Organisation)`,
    chainBroken: (id) => `Hashketten-Abweichung bei Ereignis #${id} erkannt`,
    downloadVerfahren: "Verfahrensdokumentation herunterladen",
    paramsTitle: "Exportzeitraum & Buchhaltungsparameter",
    paramsDesc: "Alle Exporte unten sind streng auf Ihre Organisation beschränkt und schließen ENTWURF-Rechnungen aus.",
    fromDate: "Von (Datum)",
    toDate: "Bis (Datum)",
    chartOfAccounts: "Deutscher Kontenrahmen",
    beraternummer: "DATEV-Beraternummer",
    mandantennummer: "DATEV-Mandantennummer",
    archiveTitle: "Vollständiges Steuerberater-Archiv (.zip)",
    archiveDesc: "Ein-Klick-Paket mit allen validierten Hybrid-PDF/A-3- + XML-Dateien im gewählten Zeitraum, DATEV EXTF, französischem FEC und einem SHA-256-GoBD-Integritätsmanifest.",
    archiveBtn: "Vollständiges Archiv-ZIP herunterladen",
    datevTitle: "Deutscher DATEV EXTF v700 (Buchungsstapel)",
    datevDesc: "Gegen Formelinjektion gehärtete CSV zum direkten Import in DATEV Unternehmen Online & Kanzlei-Rechnungswesen.",
    datevBtn: (skr) => `DATEV EXTF herunterladen (${skr})`,
    fecTitle: "Französischer DGFiP FEC (Art. L47 A-I LPF)",
    fecDesc: "18-spaltiges, tabulatorgetrenntes Fichier des Écritures Comptables, konform mit dem französischen Steuerprüfungsformat.",
    fecBtn: "Französischen FEC herunterladen (.txt)",
    gobdTitle: "GoBD-Verfahrensdokumentation (BEG IV)",
    gobdDesc: "Automatisch erstellte technische Verfahrensdokumentation für deutsche Steuerprüfungen (§ 147 AO), gestempelt mit dem aktuellen Kopf Ihrer SHA-256-Audit-Kette.",
    gobdBtn: "GoBD-Dossier herunterladen (.md)",
  },
  fr: {
    title: "Exports comptables & centre d'audit GoBD",
    subtitle: "Générez des fichiers DATEV EXTF allemands, des FEC DGFiP français, des archives PDF+XML complètes et la documentation procédurale GoBD, prêts pour l'expert-comptable.",
    chainVerified: (n) => `Chaîne de hachage d'audit GoBD SHA-256 VÉRIFIÉE (${n} événements infalsifiables dans votre organisation)`,
    chainBroken: (id) => `Rupture de la chaîne de hachage détectée à l'événement n°${id}`,
    downloadVerfahren: "Télécharger la Verfahrensdokumentation",
    paramsTitle: "Période d'export & paramètres comptables",
    paramsDesc: "Tous les exports ci-dessous sont strictement limités à votre organisation et excluent les factures en BROUILLON.",
    fromDate: "Date de début",
    toDate: "Date de fin",
    chartOfAccounts: "Plan comptable allemand",
    beraternummer: "Numéro de conseiller DATEV",
    mandantennummer: "Numéro de client DATEV",
    archiveTitle: "Archive comptable complète (.zip)",
    archiveDesc: "Paquet en un clic contenant tous les fichiers hybrides PDF/A-3 + XML validés de la période, DATEV EXTF, FEC français et un manifeste d'intégrité GoBD SHA-256.",
    archiveBtn: "Télécharger l'archive complète ZIP",
    datevTitle: "DATEV EXTF v700 allemand (Buchungsstapel)",
    datevDesc: "CSV durci contre l'injection de formules, formaté pour l'import direct dans DATEV Unternehmen Online & Kanzlei-Rechnungswesen.",
    datevBtn: (skr) => `Télécharger DATEV EXTF (${skr})`,
    fecTitle: "FEC DGFiP français (Art. L47 A-I LPF)",
    fecDesc: "Fichier des Écritures Comptables de 18 colonnes séparées par tabulation, conforme au format d'audit fiscal français.",
    fecBtn: "Télécharger le FEC français (.txt)",
    gobdTitle: "Verfahrensdokumentation GoBD (BEG IV)",
    gobdDesc: "Documentation procédurale technique auto-remplie pour les contrôles fiscaux allemands (§ 147 AO), horodatée avec la tête de votre chaîne d'audit SHA-256 en direct.",
    gobdBtn: "Télécharger le dossier GoBD (.md)",
  },
};

// ── Recurring invoices page ──
export interface RecurringStrings {
  title: string;
  subtitle: string;
  newSchedule: string;
  toastCreated: (title: string) => string;
  toastCreateFailed: string;
  toastIssued: (num: string) => string;
  toastRunFailed: string;
  confirmDelete: (title: string) => string;
  formTitle: string;
  fScheduleTitle: string;
  fCustomer: string;
  selectCustomer: string;
  fFrequency: string;
  freqMonthly: string;
  freqQuarterly: string;
  freqYearly: string;
  fNextDate: string;
  fLineDesc: string;
  qty: string;
  netPrice: string;
  vatPct: string;
  cancel: string;
  saveSchedule: string;
  listTitle: (n: number) => string;
  loadingSchedules: string;
  emptyTitle: string;
  emptyText: string;
  createFirst: string;
  thSchedule: string;
  thCadence: string;
  thAmount: string;
  thStatus: string;
  thActions: string;
  nextLabel: string;
  issuedTimes: (n: number) => string;
  statusActive: string;
  statusPaused: string;
  issueNow: string;
  pause: string;
  resume: string;
  del: string;
}

export const RECURRING_STRINGS: Record<AppLocale, RecurringStrings> = {
  en: {
    title: "Recurring E-Invoices",
    subtitle: "Automate monthly, quarterly, or annual EN 16931 retainers with sequential numbering and GoBD archiving.",
    newSchedule: "New recurring schedule",
    toastCreated: (t) => `Created recurring schedule "${t}".`,
    toastCreateFailed: "Failed to create schedule",
    toastIssued: (n) => `Issued recurring invoice ${n}!`,
    toastRunFailed: "Run failed",
    confirmDelete: (t) => `Delete recurring schedule "${t}"?`,
    formTitle: "New Recurring Schedule",
    fScheduleTitle: "Schedule Title *",
    fCustomer: "Customer *",
    selectCustomer: "Select customer…",
    fFrequency: "Frequency",
    freqMonthly: "Monthly",
    freqQuarterly: "Quarterly",
    freqYearly: "Yearly",
    fNextDate: "Next Issue Date",
    fLineDesc: "Line Item Description *",
    qty: "Qty",
    netPrice: "Net Price (€)",
    vatPct: "VAT %",
    cancel: "Cancel",
    saveSchedule: "Save schedule",
    listTitle: (n) => `Active & Paused Schedules (${n})`,
    loadingSchedules: "Loading schedules…",
    emptyTitle: "No recurring schedules yet",
    emptyText: "Set up a monthly retainer or subscription schedule to generate compliant e-invoices in one click.",
    createFirst: "Create first schedule",
    thSchedule: "Schedule / Customer",
    thCadence: "Cadence & Next Date",
    thAmount: "Amount (Net)",
    thStatus: "Status",
    thActions: "Actions",
    nextLabel: "Next",
    issuedTimes: (n) => `Issued ${n} time(s)`,
    statusActive: "Active",
    statusPaused: "Paused",
    issueNow: "Issue now",
    pause: "Pause",
    resume: "Resume",
    del: "Delete",
  },
  de: {
    title: "Wiederkehrende E-Rechnungen",
    subtitle: "Automatisieren Sie monatliche, vierteljährliche oder jährliche EN-16931-Daueraufträge mit fortlaufender Nummerierung und GoBD-Archivierung.",
    newSchedule: "Neuer wiederkehrender Plan",
    toastCreated: (t) => `Wiederkehrender Plan „${t}“ erstellt.`,
    toastCreateFailed: "Plan konnte nicht erstellt werden",
    toastIssued: (n) => `Wiederkehrende Rechnung ${n} ausgestellt!`,
    toastRunFailed: "Ausführung fehlgeschlagen",
    confirmDelete: (t) => `Wiederkehrenden Plan „${t}“ löschen?`,
    formTitle: "Neuer wiederkehrender Plan",
    fScheduleTitle: "Plantitel *",
    fCustomer: "Kunde *",
    selectCustomer: "Kunde auswählen…",
    fFrequency: "Häufigkeit",
    freqMonthly: "Monatlich",
    freqQuarterly: "Vierteljährlich",
    freqYearly: "Jährlich",
    fNextDate: "Nächstes Ausstellungsdatum",
    fLineDesc: "Positionsbeschreibung *",
    qty: "Menge",
    netPrice: "Nettopreis (€)",
    vatPct: "USt. %",
    cancel: "Abbrechen",
    saveSchedule: "Plan speichern",
    listTitle: (n) => `Aktive & pausierte Pläne (${n})`,
    loadingSchedules: "Pläne werden geladen…",
    emptyTitle: "Noch keine wiederkehrenden Pläne",
    emptyText: "Richten Sie einen monatlichen Dauerauftrag oder Abonnementplan ein, um konforme E-Rechnungen mit einem Klick zu erstellen.",
    createFirst: "Ersten Plan erstellen",
    thSchedule: "Plan / Kunde",
    thCadence: "Rhythmus & nächstes Datum",
    thAmount: "Betrag (netto)",
    thStatus: "Status",
    thActions: "Aktionen",
    nextLabel: "Nächste",
    issuedTimes: (n) => `${n}-mal ausgestellt`,
    statusActive: "Aktiv",
    statusPaused: "Pausiert",
    issueNow: "Jetzt ausstellen",
    pause: "Pausieren",
    resume: "Fortsetzen",
    del: "Löschen",
  },
  fr: {
    title: "E-factures récurrentes",
    subtitle: "Automatisez les forfaits EN 16931 mensuels, trimestriels ou annuels avec numérotation séquentielle et archivage GoBD.",
    newSchedule: "Nouvelle planification récurrente",
    toastCreated: (t) => `Planification récurrente « ${t} » créée.`,
    toastCreateFailed: "Échec de la création de la planification",
    toastIssued: (n) => `Facture récurrente ${n} émise !`,
    toastRunFailed: "Échec de l'exécution",
    confirmDelete: (t) => `Supprimer la planification récurrente « ${t} » ?`,
    formTitle: "Nouvelle planification récurrente",
    fScheduleTitle: "Titre de la planification *",
    fCustomer: "Client *",
    selectCustomer: "Sélectionner un client…",
    fFrequency: "Fréquence",
    freqMonthly: "Mensuelle",
    freqQuarterly: "Trimestrielle",
    freqYearly: "Annuelle",
    fNextDate: "Prochaine date d'émission",
    fLineDesc: "Description de la ligne *",
    qty: "Qté",
    netPrice: "Prix net (€)",
    vatPct: "TVA %",
    cancel: "Annuler",
    saveSchedule: "Enregistrer la planification",
    listTitle: (n) => `Planifications actives & en pause (${n})`,
    loadingSchedules: "Chargement des planifications…",
    emptyTitle: "Aucune planification récurrente",
    emptyText: "Configurez un forfait mensuel ou un abonnement pour générer des e-factures conformes en un clic.",
    createFirst: "Créer la première planification",
    thSchedule: "Planification / Client",
    thCadence: "Cadence & prochaine date",
    thAmount: "Montant (net)",
    thStatus: "Statut",
    thActions: "Actions",
    nextLabel: "Prochaine",
    issuedTimes: (n) => `Émise ${n} fois`,
    statusActive: "Active",
    statusPaused: "En pause",
    issueNow: "Émettre maintenant",
    pause: "Mettre en pause",
    resume: "Reprendre",
    del: "Supprimer",
  },
};

// ── Automations page ──
export interface AutomationsStrings {
  title: string;
  subtitle: string;
  loading: string;
  toastToggled: (name: string, enabled: boolean) => string;
  toastUpdateFailed: string;
  toastRunResult: (name: string, outcome: string, detail: string) => string;
  toastRunFailed: string;
  executions: string;
  lastPrefix: string;
  simulate: string;
  simulateTitle: string;
  runNow: string;
  runNowTitle: string;
  enableFirst: string;
  enabledBtn: string;
  pausedBtn: string;
  runHistoryTitle: string;
  runHistoryDesc: string;
  noRuns: string;
  simulated: string;
  simLabel: string;
  dryRunSuffix: string;
  wouldAffect: (n: number) => string;
  dueLabel: string;
  overdueShort: (d: number) => string;
}

export const AUTOMATIONS_STRINGS: Record<AppLocale, AutomationsStrings> = {
  en: {
    title: "Workflow Automations & Compliance Gates",
    subtitle: "Event-driven rules for pre-send validation, accountant CC dispatch, incoming approvals, and overdue follow-ups. Simulate any rule before running it; every run is logged.",
    loading: "Loading automation rules…",
    toastToggled: (name, en) => `${name} ${en ? "enabled" : "paused"} (GoBD audit logged).`,
    toastUpdateFailed: "Failed to update automation",
    toastRunResult: (name, outcome, detail) => `${name}: ${outcome} — ${detail}`,
    toastRunFailed: "Automation run failed",
    executions: "Executions:",
    lastPrefix: "last",
    simulate: "Simulate",
    simulateTitle: "Dry-run: preview without executing",
    runNow: "Run now",
    runNowTitle: "Execute now",
    enableFirst: "Enable the rule first",
    enabledBtn: "Enabled ✓",
    pausedBtn: "Paused — Enable",
    runHistoryTitle: "Run history",
    runHistoryDesc: "Every simulation and execution is recorded.",
    noRuns: "No automation runs yet. Use Simulate or Run now above.",
    simulated: "SIMULATED",
    simLabel: "Simulation",
    dryRunSuffix: "dry-run (nothing was executed)",
    wouldAffect: (n) => `Would affect (${n})`,
    dueLabel: "due",
    overdueShort: (d) => `${d}d overdue`,
  },
  de: {
    title: "Workflow-Automatisierungen & Compliance-Gates",
    subtitle: "Ereignisgesteuerte Regeln für Validierung vor dem Versand, Steuerberater-CC-Versand, Eingangsfreigaben und Mahnungen. Simulieren Sie jede Regel vor der Ausführung; jede Ausführung wird protokolliert.",
    loading: "Automatisierungsregeln werden geladen…",
    toastToggled: (name, en) => `${name} ${en ? "aktiviert" : "pausiert"} (GoBD-Audit protokolliert).`,
    toastUpdateFailed: "Automatisierung konnte nicht aktualisiert werden",
    toastRunResult: (name, outcome, detail) => `${name}: ${outcome} — ${detail}`,
    toastRunFailed: "Automatisierungslauf fehlgeschlagen",
    executions: "Ausführungen:",
    lastPrefix: "zuletzt",
    simulate: "Simulieren",
    simulateTitle: "Probelauf: Vorschau ohne Ausführung",
    runNow: "Jetzt ausführen",
    runNowTitle: "Jetzt ausführen",
    enableFirst: "Aktivieren Sie zuerst die Regel",
    enabledBtn: "Aktiviert ✓",
    pausedBtn: "Pausiert — aktivieren",
    runHistoryTitle: "Ausführungsverlauf",
    runHistoryDesc: "Jede Simulation und Ausführung wird aufgezeichnet.",
    noRuns: "Noch keine Automatisierungsläufe. Nutzen Sie oben „Simulieren“ oder „Jetzt ausführen“.",
    simulated: "SIMULIERT",
    simLabel: "Simulation",
    dryRunSuffix: "Probelauf (nichts wurde ausgeführt)",
    wouldAffect: (n) => `Betroffen wären (${n})`,
    dueLabel: "fällig",
    overdueShort: (d) => `${d} T überfällig`,
  },
  fr: {
    title: "Automatisations de flux & contrôles de conformité",
    subtitle: "Règles événementielles pour la validation avant envoi, l'envoi en copie au comptable, les approbations entrantes et les relances. Simulez chaque règle avant de l'exécuter ; chaque exécution est journalisée.",
    loading: "Chargement des règles d'automatisation…",
    toastToggled: (name, en) => `${name} ${en ? "activée" : "mise en pause"} (audit GoBD journalisé).`,
    toastUpdateFailed: "Échec de la mise à jour de l'automatisation",
    toastRunResult: (name, outcome, detail) => `${name} : ${outcome} — ${detail}`,
    toastRunFailed: "Échec de l'exécution de l'automatisation",
    executions: "Exécutions :",
    lastPrefix: "dernière",
    simulate: "Simuler",
    simulateTitle: "Simulation : aperçu sans exécution",
    runNow: "Exécuter maintenant",
    runNowTitle: "Exécuter maintenant",
    enableFirst: "Activez d'abord la règle",
    enabledBtn: "Activée ✓",
    pausedBtn: "En pause — activer",
    runHistoryTitle: "Historique des exécutions",
    runHistoryDesc: "Chaque simulation et exécution est enregistrée.",
    noRuns: "Aucune exécution d'automatisation. Utilisez « Simuler » ou « Exécuter maintenant » ci-dessus.",
    simulated: "SIMULÉ",
    simLabel: "Simulation",
    dryRunSuffix: "simulation (rien n'a été exécuté)",
    wouldAffect: (n) => `Affecterait (${n})`,
    dueLabel: "échéance",
    overdueShort: (d) => `${d} j de retard`,
  },
};

// ── Compliance hub page ──
export interface ComplianceStrings {
  title: string;
  subtitle: string;
  routeTitle: string;
  routeDesc: string;
  issuerCountry: string;
  buyerCountry: string;
  scenario: string;
  scB2B: string;
  scB2G: string;
  scB2C: string;
  sendReady: string;
  partnerGate: string;
  statusLive: string;
  statusPartner: string;
  statusRoadmap: string;
  rulesetLine: (version: string, years: number) => string;
  mandateTitle: string;
  supportedFormats: string;
  deliveryNetwork: string;
  mandatoryFields: string;
  peppolTitle: string;
  peppolDesc: string;
  countryFilter: string;
  allPeppol: string;
  companyNameVat: string;
  searchBtn: string;
  peppolError: string;
  sourceLine: (source: string, n: number) => string;
  acceptsBis: string;
  registered: string;
}

export const COMPLIANCE_STRINGS: Record<AppLocale, ComplianceStrings> = {
  en: {
    title: "13-Market European Compliance Hub & Peppol Network",
    subtitle: "One shared EN 16931 engine backed by versioned 13-country rulesets. Unsupported countries are never falsely marked send-ready.",
    routeTitle: "Transaction-Aware Compliance Route Resolver",
    routeDesc: "Resolves required format, ruleset version, and send-readiness from Seller Country, Buyer Country, and Scenario.",
    issuerCountry: "Issuer Country",
    buyerCountry: "Buyer Country",
    scenario: "Transaction Scenario",
    scB2B: "B2B (Business-to-Business)",
    scB2G: "B2G (Public Sector / Gov)",
    scB2C: "B2C (Consumer)",
    sendReady: "✓ Send-Ready (LIVE)",
    partnerGate: "⚠ Partner / Roadmap Gate",
    statusLive: "Live",
    statusPartner: "Partner",
    statusRoadmap: "Roadmap",
    rulesetLine: (v, y) => `Active Ruleset: ${v} · Statutory Retention: ${y} years`,
    mandateTitle: "Regulatory Mandate Timeline",
    supportedFormats: "Supported Formats",
    deliveryNetwork: "Delivery Network & Exports",
    mandatoryFields: "Mandatory Country Fields & Business Terms",
    peppolTitle: "OpenPeppol Participant Lookup",
    peppolDesc: "Verify if a Belgian, German, Dutch, or EU buyer is registered on the live OpenPeppol four-corner network.",
    countryFilter: "Country Filter",
    allPeppol: "All Peppol Countries",
    companyNameVat: "Company Name, VAT, or Enterprise ID",
    searchBtn: "Search OpenPeppol Directory",
    peppolError: "Peppol lookup failed",
    sourceLine: (s, n) => `Source: ${s} · ${n} result(s)`,
    acceptsBis: "✓ Accepts Peppol BIS 3.0 Invoice",
    registered: "Registered",
  },
  de: {
    title: "Europäisches Compliance-Zentrum (13 Märkte) & Peppol-Netzwerk",
    subtitle: "Eine gemeinsame EN-16931-Engine mit versionierten Regelwerken für 13 Länder. Nicht unterstützte Länder werden nie fälschlich als versandbereit markiert.",
    routeTitle: "Transaktionsbewusster Compliance-Routen-Resolver",
    routeDesc: "Ermittelt das erforderliche Format, die Regelwerksversion und die Versandbereitschaft aus Verkäuferland, Käuferland und Szenario.",
    issuerCountry: "Ausstellerland",
    buyerCountry: "Käuferland",
    scenario: "Transaktionsszenario",
    scB2B: "B2B (Business-to-Business)",
    scB2G: "B2G (öffentlicher Sektor / Behörde)",
    scB2C: "B2C (Verbraucher)",
    sendReady: "✓ Versandbereit (LIVE)",
    partnerGate: "⚠ Partner- / Roadmap-Gate",
    statusLive: "Live",
    statusPartner: "Partner",
    statusRoadmap: "Roadmap",
    rulesetLine: (v, y) => `Aktives Regelwerk: ${v} · Gesetzliche Aufbewahrung: ${y} Jahre`,
    mandateTitle: "Zeitplan der gesetzlichen Pflicht",
    supportedFormats: "Unterstützte Formate",
    deliveryNetwork: "Liefernetzwerk & Exporte",
    mandatoryFields: "Pflichtfelder & Geschäftsbegriffe des Landes",
    peppolTitle: "OpenPeppol-Teilnehmersuche",
    peppolDesc: "Prüfen Sie, ob ein belgischer, deutscher, niederländischer oder EU-Käufer im Live-OpenPeppol-Vier-Ecken-Netzwerk registriert ist.",
    countryFilter: "Länderfilter",
    allPeppol: "Alle Peppol-Länder",
    companyNameVat: "Firmenname, USt-IdNr. oder Unternehmens-ID",
    searchBtn: "OpenPeppol-Verzeichnis durchsuchen",
    peppolError: "Peppol-Suche fehlgeschlagen",
    sourceLine: (s, n) => `Quelle: ${s} · ${n} Ergebnis(se)`,
    acceptsBis: "✓ Akzeptiert Peppol-BIS-3.0-Rechnung",
    registered: "Registriert",
  },
  fr: {
    title: "Centre de conformité européen (13 marchés) & réseau Peppol",
    subtitle: "Un moteur EN 16931 commun, adossé à des jeux de règles versionnés pour 13 pays. Les pays non pris en charge ne sont jamais indiqués à tort comme prêts à l'envoi.",
    routeTitle: "Résolveur de route de conformité selon la transaction",
    routeDesc: "Détermine le format requis, la version du jeu de règles et l'aptitude à l'envoi à partir du pays du vendeur, du pays de l'acheteur et du scénario.",
    issuerCountry: "Pays émetteur",
    buyerCountry: "Pays acheteur",
    scenario: "Scénario de transaction",
    scB2B: "B2B (entreprise à entreprise)",
    scB2G: "B2G (secteur public / administration)",
    scB2C: "B2C (consommateur)",
    sendReady: "✓ Prêt à l'envoi (LIVE)",
    partnerGate: "⚠ Partenaire / feuille de route",
    statusLive: "Live",
    statusPartner: "Partenaire",
    statusRoadmap: "Feuille de route",
    rulesetLine: (v, y) => `Jeu de règles actif : ${v} · Conservation légale : ${y} ans`,
    mandateTitle: "Calendrier de l'obligation réglementaire",
    supportedFormats: "Formats pris en charge",
    deliveryNetwork: "Réseau de livraison & exports",
    mandatoryFields: "Champs obligatoires du pays & termes métier",
    peppolTitle: "Recherche de participant OpenPeppol",
    peppolDesc: "Vérifiez si un acheteur belge, allemand, néerlandais ou de l'UE est enregistré sur le réseau OpenPeppol à quatre coins en direct.",
    countryFilter: "Filtre par pays",
    allPeppol: "Tous les pays Peppol",
    companyNameVat: "Nom d'entreprise, TVA ou identifiant d'entreprise",
    searchBtn: "Rechercher dans l'annuaire OpenPeppol",
    peppolError: "Échec de la recherche Peppol",
    sourceLine: (s, n) => `Source : ${s} · ${n} résultat(s)`,
    acceptsBis: "✓ Accepte la facture Peppol BIS 3.0",
    registered: "Enregistré",
  },
};

// ── Batch CSV converter page ──
export interface BatchStrings {
  badge: string;
  title: string;
  subtitle: string;
  loadSample: string;
  downloadTemplate: string;
  uploadCsv: string;
  uploadHint: string;
  rawCsvInput: string;
  validating: string;
  validateRows: string;
  pastePlaceholder: string;
  errSampleFailed: string;
  errParse: string;
  errPreviewFailed: string;
  errZipFailed: string;
  errZipExport: string;
  previewTitle: (n: number) => string;
  validLabel: (n: number) => string;
  haltedLabel: (n: number) => string;
  building: string;
  downloadZip: (n: number) => string;
  thRow: string;
  thInvoice: string;
  thBuyer: string;
  thProfile: string;
  thGross: string;
  thStatus: string;
  readyForZip: string;
  failed: string;
}

export const BATCH_STRINGS: Record<AppLocale, BatchStrings> = {
  en: {
    badge: "Bulk E-Invoicing Engine",
    title: "CSV Batch E-Invoice Converter & DATEV ZIP Bundler",
    subtitle: "Upload your monthly Excel or CSV export (comma or European semicolon format with decimal commas) → validate every row against EN 16931 → download all ZUGFeRD PDF/A-3 + XRechnung XML files + DATEV EXTF CSV in one ZIP.",
    loadSample: "Load 4-Row EU Sample CSV",
    downloadTemplate: "Download Template CSV",
    uploadCsv: "Upload .CSV File",
    uploadHint: "Supports semicolon (;) or comma (,) delimiters & European decimal commas (149,50)",
    rawCsvInput: "Raw CSV Input",
    validating: "Validating...",
    validateRows: "Validate Rows",
    pastePlaceholder: "Paste European CSV rows here or click 'Load 4-Row EU Sample CSV' above...",
    errSampleFailed: "Failed to load sample",
    errParse: "CSV parse error",
    errPreviewFailed: "Preview failed",
    errZipFailed: "ZIP generation failed",
    errZipExport: "ZIP export error",
    previewTitle: (n) => `Batch Validation Preview (${n} rows)`,
    validLabel: (n) => `${n} Valid`,
    haltedLabel: (n) => `${n} Halted (Skipped in ZIP, sent to Repair Queue)`,
    building: "Building PDF/A-3 + XML + DATEV ZIP...",
    downloadZip: (n) => `Download ${n} E-Invoices + DATEV (.zip)`,
    thRow: "Row",
    thInvoice: "Invoice",
    thBuyer: "Buyer",
    thProfile: "Profile",
    thGross: "Gross",
    thStatus: "EN 16931 Status",
    readyForZip: "Ready for ZIP",
    failed: "Failed",
  },
  de: {
    badge: "Massen-E-Rechnungs-Engine",
    title: "CSV-Stapel-E-Rechnungskonverter & DATEV-ZIP-Bündler",
    subtitle: "Laden Sie Ihren monatlichen Excel- oder CSV-Export hoch (Komma- oder europäisches Semikolon-Format mit Dezimalkommas) → validieren Sie jede Zeile gegen EN 16931 → laden Sie alle ZUGFeRD-PDF/A-3- + XRechnung-XML-Dateien + DATEV-EXTF-CSV in einem ZIP herunter.",
    loadSample: "4-zeiliges EU-Beispiel-CSV laden",
    downloadTemplate: "Vorlagen-CSV herunterladen",
    uploadCsv: ".CSV-Datei hochladen",
    uploadHint: "Unterstützt Semikolon- (;) oder Komma- (,) Trennzeichen & europäische Dezimalkommas (149,50)",
    rawCsvInput: "Roh-CSV-Eingabe",
    validating: "Wird validiert...",
    validateRows: "Zeilen validieren",
    pastePlaceholder: "Europäische CSV-Zeilen hier einfügen oder oben „4-zeiliges EU-Beispiel-CSV laden“ klicken...",
    errSampleFailed: "Beispiel konnte nicht geladen werden",
    errParse: "CSV-Parsing-Fehler",
    errPreviewFailed: "Vorschau fehlgeschlagen",
    errZipFailed: "ZIP-Erstellung fehlgeschlagen",
    errZipExport: "ZIP-Export-Fehler",
    previewTitle: (n) => `Stapel-Validierungsvorschau (${n} Zeilen)`,
    validLabel: (n) => `${n} gültig`,
    haltedLabel: (n) => `${n} gestoppt (im ZIP übersprungen, in die Reparatur-Warteschlange gesendet)`,
    building: "PDF/A-3 + XML + DATEV-ZIP wird erstellt...",
    downloadZip: (n) => `${n} E-Rechnungen + DATEV herunterladen (.zip)`,
    thRow: "Zeile",
    thInvoice: "Rechnung",
    thBuyer: "Käufer",
    thProfile: "Profil",
    thGross: "Brutto",
    thStatus: "EN-16931-Status",
    readyForZip: "Bereit für ZIP",
    failed: "Fehlgeschlagen",
  },
  fr: {
    badge: "Moteur d'e-facturation en masse",
    title: "Convertisseur d'e-factures CSV par lot & archiveur ZIP DATEV",
    subtitle: "Importez votre export mensuel Excel ou CSV (format à virgule ou point-virgule européen avec virgules décimales) → validez chaque ligne selon EN 16931 → téléchargez tous les fichiers ZUGFeRD PDF/A-3 + XML XRechnung + CSV DATEV EXTF dans un seul ZIP.",
    loadSample: "Charger un CSV d'exemple UE (4 lignes)",
    downloadTemplate: "Télécharger le CSV modèle",
    uploadCsv: "Importer un fichier .CSV",
    uploadHint: "Prend en charge les séparateurs point-virgule (;) ou virgule (,) & les virgules décimales européennes (149,50)",
    rawCsvInput: "Entrée CSV brute",
    validating: "Validation...",
    validateRows: "Valider les lignes",
    pastePlaceholder: "Collez ici des lignes CSV européennes ou cliquez sur « Charger un CSV d'exemple UE » ci-dessus...",
    errSampleFailed: "Échec du chargement de l'exemple",
    errParse: "Erreur d'analyse CSV",
    errPreviewFailed: "Échec de l'aperçu",
    errZipFailed: "Échec de la génération du ZIP",
    errZipExport: "Erreur d'export ZIP",
    previewTitle: (n) => `Aperçu de validation du lot (${n} lignes)`,
    validLabel: (n) => `${n} valides`,
    haltedLabel: (n) => `${n} arrêtées (ignorées dans le ZIP, envoyées à la file de réparation)`,
    building: "Création du ZIP PDF/A-3 + XML + DATEV...",
    downloadZip: (n) => `Télécharger ${n} e-factures + DATEV (.zip)`,
    thRow: "Ligne",
    thInvoice: "Facture",
    thBuyer: "Acheteur",
    thProfile: "Profil",
    thGross: "Brut",
    thStatus: "Statut EN 16931",
    readyForZip: "Prêt pour le ZIP",
    failed: "Échec",
  },
};

// ── Accountant / tax-advisor workspace page ──
export interface AccountantStrings {
  title: string;
  subtitle: string;
  toastReviewFailed: string;
  toastGranted: string;
  toastGrantFailed: string;
  confirmRevoke: string;
  toastRevoked: string;
  clientsTitle: (n: number) => string;
  clientsDesc: string;
  loadingDelegations: string;
  emptyTitle: string;
  emptyText: string;
  scopeWord: string;
  gobdOk: string;
  gobdCheck: string;
  statInvoiced: string;
  statOpen: string;
  statFirstPass: string;
  clientMeta: (out: number, inc: number, until: string) => string;
  openReview: string;
  grantTitle: string;
  grantDesc: string;
  fAccountantEmail: string;
  fFirmName: string;
  fScope: string;
  scopeReadExport: string;
  scopeFull: string;
  fValidityDays: string;
  grantBtn: string;
  thAdvisor: string;
  thScope: string;
  thExpires: string;
  thStatus: string;
  thAction: string;
  statusRevoked: string;
  statusActive: string;
  revokeBtn: string;
  reviewQueueLabel: string;
  consentUntil: string;
  gobdChainWord: string;
  gobdVerifiedWord: string;
  gobdNeedsCheck: string;
  readOnlyNote: (name: string) => string;
  allClear: string;
  allClearSub: string;
  outgoingSection: string;
  incomingSection: string;
}

export const ACCOUNTANT_STRINGS: Record<AppLocale, AccountantStrings> = {
  en: {
    title: "Accountant & Tax Advisor Workspace",
    subtitle: "Manage time-bounded, revocable Steuerberater / Expert-comptable delegations with explicit consent scopes and multi-client visibility.",
    toastReviewFailed: "Could not open client review",
    toastGranted: "Time-bounded accountant delegation granted and logged in GoBD audit chain.",
    toastGrantFailed: "Failed to grant delegation",
    confirmRevoke: "Revoke this external accountant's access immediately?",
    toastRevoked: "Delegation revoked.",
    clientsTitle: (n) => `Client Companies Delegated to Me (${n})`,
    clientsDesc: "Shows only client organizations that granted your email active, non-expired consent.",
    loadingDelegations: "Loading delegations…",
    emptyTitle: "No external client delegations assigned to your account",
    emptyText: "When a client company grants your email delegated access, their live compliance readiness, VAT totals, and GoBD chain status will appear here.",
    scopeWord: "Scope:",
    gobdOk: "GoBD OK",
    gobdCheck: "Check",
    statInvoiced: "Invoiced",
    statOpen: "Open",
    statFirstPass: "1st-Pass Valid",
    clientMeta: (out, inc, until) => `${out} outgoing · ${inc} incoming · Consent valid until ${until}`,
    openReview: "Open review queue",
    grantTitle: "Grant Delegated Access to Your Tax Advisor",
    grantDesc: "Your accountant can review compliance & download DATEV/FEC without owning your workspace. Revoke anytime.",
    fAccountantEmail: "Accountant Email *",
    fFirmName: "Firm / Advisor Name",
    fScope: "Permission Scope",
    scopeReadExport: "Read & DATEV/FEC Export",
    scopeFull: "Full Bookkeeping & Approvals",
    fValidityDays: "Consent Validity (Days)",
    grantBtn: "Grant Access",
    thAdvisor: "Advisor",
    thScope: "Scope",
    thExpires: "Expires",
    thStatus: "Status",
    thAction: "Action",
    statusRevoked: "Revoked",
    statusActive: "Active",
    revokeBtn: "Revoke",
    reviewQueueLabel: "Review queue",
    consentUntil: "Consent until",
    gobdChainWord: "GoBD chain",
    gobdVerifiedWord: "verified",
    gobdNeedsCheck: "needs check",
    readOnlyNote: (name) => `Read-only, consent-scoped view. This access was recorded in ${name}'s audit chain.`,
    allClear: "All clear — nothing needs attention.",
    allClearSub: "No blocked, overdue, duplicate or unapproved documents.",
    outgoingSection: "Outgoing invoices needing attention",
    incomingSection: "Incoming supplier invoices needing attention",
  },
  de: {
    title: "Steuerberater-Arbeitsbereich",
    subtitle: "Verwalten Sie zeitlich begrenzte, widerrufbare Steuerberater-/Expert-comptable-Delegationen mit expliziten Einwilligungsbereichen und Mehrmandanten-Übersicht.",
    toastReviewFailed: "Mandantenprüfung konnte nicht geöffnet werden",
    toastGranted: "Zeitlich begrenzte Steuerberater-Delegation erteilt und in der GoBD-Audit-Kette protokolliert.",
    toastGrantFailed: "Delegation konnte nicht erteilt werden",
    confirmRevoke: "Zugriff dieses externen Steuerberaters sofort widerrufen?",
    toastRevoked: "Delegation widerrufen.",
    clientsTitle: (n) => `Mir delegierte Mandanten (${n})`,
    clientsDesc: "Zeigt nur Mandantenorganisationen, die Ihrer E-Mail eine aktive, nicht abgelaufene Einwilligung erteilt haben.",
    loadingDelegations: "Delegationen werden geladen…",
    emptyTitle: "Ihrem Konto sind keine externen Mandantendelegationen zugewiesen",
    emptyText: "Sobald ein Mandant Ihrer E-Mail delegierten Zugriff gewährt, erscheinen hier dessen Live-Compliance-Bereitschaft, USt.-Summen und GoBD-Kettenstatus.",
    scopeWord: "Bereich:",
    gobdOk: "GoBD OK",
    gobdCheck: "Prüfen",
    statInvoiced: "Fakturiert",
    statOpen: "Offen",
    statFirstPass: "Gültig (1. Lauf)",
    clientMeta: (out, inc, until) => `${out} ausgehend · ${inc} eingehend · Einwilligung gültig bis ${until}`,
    openReview: "Prüf-Warteschlange öffnen",
    grantTitle: "Delegierten Zugriff für Ihren Steuerberater gewähren",
    grantDesc: "Ihr Steuerberater kann die Compliance prüfen & DATEV/FEC herunterladen, ohne Ihren Workspace zu besitzen. Jederzeit widerrufbar.",
    fAccountantEmail: "Steuerberater-E-Mail *",
    fFirmName: "Kanzlei- / Beratername",
    fScope: "Berechtigungsbereich",
    scopeReadExport: "Lesen & DATEV/FEC-Export",
    scopeFull: "Vollständige Buchhaltung & Freigaben",
    fValidityDays: "Einwilligungsdauer (Tage)",
    grantBtn: "Zugriff gewähren",
    thAdvisor: "Berater",
    thScope: "Bereich",
    thExpires: "Läuft ab",
    thStatus: "Status",
    thAction: "Aktion",
    statusRevoked: "Widerrufen",
    statusActive: "Aktiv",
    revokeBtn: "Widerrufen",
    reviewQueueLabel: "Prüf-Warteschlange",
    consentUntil: "Einwilligung bis",
    gobdChainWord: "GoBD-Kette",
    gobdVerifiedWord: "verifiziert",
    gobdNeedsCheck: "muss geprüft werden",
    readOnlyNote: (name) => `Schreibgeschützte, einwilligungsbeschränkte Ansicht. Dieser Zugriff wurde in der Audit-Kette von ${name} erfasst.`,
    allClear: "Alles erledigt — nichts erfordert Aufmerksamkeit.",
    allClearSub: "Keine blockierten, überfälligen, doppelten oder nicht freigegebenen Belege.",
    outgoingSection: "Ausgangsrechnungen, die Aufmerksamkeit erfordern",
    incomingSection: "Eingehende Lieferantenrechnungen, die Aufmerksamkeit erfordern",
  },
  fr: {
    title: "Espace comptable & expert-comptable",
    subtitle: "Gérez des délégations Steuerberater / expert-comptable limitées dans le temps et révocables, avec des portées de consentement explicites et une visibilité multi-clients.",
    toastReviewFailed: "Impossible d'ouvrir la revue du client",
    toastGranted: "Délégation comptable limitée dans le temps accordée et journalisée dans la chaîne d'audit GoBD.",
    toastGrantFailed: "Échec de l'octroi de la délégation",
    confirmRevoke: "Révoquer immédiatement l'accès de ce comptable externe ?",
    toastRevoked: "Délégation révoquée.",
    clientsTitle: (n) => `Entreprises clientes déléguées à moi (${n})`,
    clientsDesc: "N'affiche que les organisations clientes ayant accordé à votre e-mail un consentement actif et non expiré.",
    loadingDelegations: "Chargement des délégations…",
    emptyTitle: "Aucune délégation client externe attribuée à votre compte",
    emptyText: "Lorsqu'une entreprise cliente accorde un accès délégué à votre e-mail, son état de conformité en direct, ses totaux de TVA et l'état de sa chaîne GoBD apparaîtront ici.",
    scopeWord: "Portée :",
    gobdOk: "GoBD OK",
    gobdCheck: "Vérifier",
    statInvoiced: "Facturé",
    statOpen: "En cours",
    statFirstPass: "Valide (1er passage)",
    clientMeta: (out, inc, until) => `${out} sortantes · ${inc} entrantes · Consentement valable jusqu'au ${until}`,
    openReview: "Ouvrir la file de revue",
    grantTitle: "Accorder un accès délégué à votre expert-comptable",
    grantDesc: "Votre comptable peut vérifier la conformité & télécharger DATEV/FEC sans posséder votre espace. Révocable à tout moment.",
    fAccountantEmail: "E-mail du comptable *",
    fFirmName: "Nom du cabinet / conseiller",
    fScope: "Portée des autorisations",
    scopeReadExport: "Lecture & export DATEV/FEC",
    scopeFull: "Comptabilité complète & approbations",
    fValidityDays: "Durée du consentement (jours)",
    grantBtn: "Accorder l'accès",
    thAdvisor: "Conseiller",
    thScope: "Portée",
    thExpires: "Expire",
    thStatus: "Statut",
    thAction: "Action",
    statusRevoked: "Révoquée",
    statusActive: "Active",
    revokeBtn: "Révoquer",
    reviewQueueLabel: "File de revue",
    consentUntil: "Consentement jusqu'au",
    gobdChainWord: "Chaîne GoBD",
    gobdVerifiedWord: "vérifiée",
    gobdNeedsCheck: "à vérifier",
    readOnlyNote: (name) => `Vue en lecture seule, limitée au consentement. Cet accès a été enregistré dans la chaîne d'audit de ${name}.`,
    allClear: "Tout est en ordre — rien ne nécessite d'attention.",
    allClearSub: "Aucun document bloqué, en retard, en double ou non approuvé.",
    outgoingSection: "Factures sortantes nécessitant une attention",
    incomingSection: "Factures fournisseurs entrantes nécessitant une attention",
  },
};

// ── Public payment page (buyer-facing, server-rendered in the issuer's locale) ──
export interface PayStrings {
  invalidTitle: string;
  invalidText: string;
  creditNote: string;
  invoice: string;
  paid: string;
  amountDue: string;
  due: string;
  billedTo: string;
  total: string;
  alreadyPaid: string;
  settledMsg: string;
  payNowScan: string;
  scanHint: string;
  scanUnavailable: string;
  orBankTransfer: string;
  reference: string;
  beneficiary: string;
  qrAlt: string;
  securedBy: string;
}

export const PAY_STRINGS: Record<AppLocale, PayStrings> = {
  en: {
    invalidTitle: "Payment link invalid or expired",
    invalidText: "This payment link is not valid. Please ask the sender for an up-to-date link.",
    creditNote: "Credit Note",
    invoice: "Invoice",
    paid: "Paid ✓",
    amountDue: "Amount due",
    due: "Due",
    billedTo: "Billed to",
    total: "Total",
    alreadyPaid: "Already paid",
    settledMsg: "This invoice has been settled in full. Thank you.",
    payNowScan: "Pay now — scan to pay",
    scanHint: "Open your banking app and scan to pre-fill a SEPA transfer.",
    scanUnavailable: "Scan-to-pay is available for EUR invoices with a bank account on file. Please use the bank details below.",
    orBankTransfer: "Or pay by bank transfer",
    reference: "Reference",
    beneficiary: "Beneficiary",
    qrAlt: "SEPA GiroCode payment QR",
    securedBy: "Secured by NormInvoice — Product of Trend&Brand. Payment is made directly to the biller's bank account; NormInvoice never holds your funds.",
  },
  de: {
    invalidTitle: "Zahlungslink ungültig oder abgelaufen",
    invalidText: "Dieser Zahlungslink ist nicht gültig. Bitte fordern Sie beim Absender einen aktuellen Link an.",
    creditNote: "Gutschrift",
    invoice: "Rechnung",
    paid: "Bezahlt ✓",
    amountDue: "Fälliger Betrag",
    due: "Fällig",
    billedTo: "Rechnung an",
    total: "Gesamt",
    alreadyPaid: "Bereits bezahlt",
    settledMsg: "Diese Rechnung ist vollständig beglichen. Vielen Dank.",
    payNowScan: "Jetzt bezahlen — zum Bezahlen scannen",
    scanHint: "Öffnen Sie Ihre Banking-App und scannen Sie, um eine SEPA-Überweisung vorauszufüllen.",
    scanUnavailable: "Scan-to-pay ist für EUR-Rechnungen mit hinterlegtem Bankkonto verfügbar. Bitte nutzen Sie die Bankdaten unten.",
    orBankTransfer: "Oder per Banküberweisung zahlen",
    reference: "Verwendungszweck",
    beneficiary: "Begünstigter",
    qrAlt: "SEPA-GiroCode-Zahlungs-QR",
    securedBy: "Gesichert durch NormInvoice — ein Produkt von Trend&Brand. Die Zahlung erfolgt direkt auf das Bankkonto des Rechnungsstellers; NormInvoice hält niemals Ihr Geld.",
  },
  fr: {
    invalidTitle: "Lien de paiement invalide ou expiré",
    invalidText: "Ce lien de paiement n'est pas valide. Veuillez demander un lien à jour à l'expéditeur.",
    creditNote: "Avoir",
    invoice: "Facture",
    paid: "Payé ✓",
    amountDue: "Montant dû",
    due: "Échéance",
    billedTo: "Facturé à",
    total: "Total",
    alreadyPaid: "Déjà payé",
    settledMsg: "Cette facture a été intégralement réglée. Merci.",
    payNowScan: "Payer maintenant — scanner pour payer",
    scanHint: "Ouvrez votre application bancaire et scannez pour préremplir un virement SEPA.",
    scanUnavailable: "Le paiement par scan est disponible pour les factures en EUR avec un compte bancaire enregistré. Veuillez utiliser les coordonnées bancaires ci-dessous.",
    orBankTransfer: "Ou payer par virement bancaire",
    reference: "Référence",
    beneficiary: "Bénéficiaire",
    qrAlt: "QR de paiement SEPA GiroCode",
    securedBy: "Sécurisé par NormInvoice — un produit de Trend&Brand. Le paiement est effectué directement sur le compte bancaire de l'émetteur ; NormInvoice ne détient jamais vos fonds.",
  },
};

// ── Auth-flow pages (forgot / reset password, verify email) ──
export interface AuthFlowStrings {
  loadingFallback: string;
  // forgot-password
  fTitle: string;
  fDesc: string;
  fReqProcessed: string;
  fDevLink: string;
  fOpenResetForm: string;
  fReturnLogin: string;
  fWorkEmail: string;
  fSending: string;
  fSendLink: string;
  fBackLogin: string;
  fReqFailed: string;
  fCouldNotSend: string;
  // reset-password
  rTitle: string;
  rMissingToken: string;
  rRequestNew: string;
  rUpdated: string;
  rContinueLogin: string;
  rNewPassword: string;
  rConfirm: string;
  rPwMismatch: string;
  rResetFailed: string;
  rFailed: string;
  rUpdateBtn: string;
  // verify-email
  vVerifying: string;
  vMissingToken: string;
  vFailed: string;
  vInvalid: string;
  vVerified: string;
  vTitleOk: string;
  vTitleLoading: string;
  vTitleErr: string;
  vContinueWorkspace: string;
}

export const AUTHFLOW_STRINGS: Record<AppLocale, AuthFlowStrings> = {
  en: {
    loadingFallback: "Loading…",
    fTitle: "Reset your password",
    fDesc: "Enter your account email and we will generate a single-use password reset link valid for 60 minutes.",
    fReqProcessed: "Reset Request Processed",
    fDevLink: "Local dev link:",
    fOpenResetForm: "Open Reset Form →",
    fReturnLogin: "Return to Log in",
    fWorkEmail: "Work Email Address",
    fSending: "Sending…",
    fSendLink: "Send Reset Link",
    fBackLogin: "← Back to Log in",
    fReqFailed: "Request failed",
    fCouldNotSend: "Could not send reset link",
    rTitle: "Choose a new password",
    rMissingToken: "Missing password reset token. Please request a fresh reset link.",
    rRequestNew: "Request New Reset Link",
    rUpdated: "Password Updated",
    rContinueLogin: "Continue to Log in →",
    rNewPassword: "New Password (min 8 chars, letters + numbers)",
    rConfirm: "Confirm New Password",
    rPwMismatch: "Passwords do not match.",
    rResetFailed: "Password reset failed",
    rFailed: "Reset failed",
    rUpdateBtn: "Update Password",
    vVerifying: "Verifying your email address…",
    vMissingToken: "Missing verification token.",
    vFailed: "Verification failed",
    vInvalid: "Invalid or expired verification link.",
    vVerified: "Email verified.",
    vTitleOk: "Email Verified",
    vTitleLoading: "Verifying…",
    vTitleErr: "Verification Failed",
    vContinueWorkspace: "Continue to Workspace →",
  },
  de: {
    loadingFallback: "Wird geladen…",
    fTitle: "Passwort zurücksetzen",
    fDesc: "Geben Sie Ihre Konto-E-Mail ein, und wir erstellen einen einmaligen Link zum Zurücksetzen des Passworts, der 60 Minuten gültig ist.",
    fReqProcessed: "Zurücksetzungsanfrage verarbeitet",
    fDevLink: "Lokaler Dev-Link:",
    fOpenResetForm: "Zurücksetzungsformular öffnen →",
    fReturnLogin: "Zurück zur Anmeldung",
    fWorkEmail: "Geschäftliche E-Mail-Adresse",
    fSending: "Wird gesendet…",
    fSendLink: "Zurücksetzungslink senden",
    fBackLogin: "← Zurück zur Anmeldung",
    fReqFailed: "Anfrage fehlgeschlagen",
    fCouldNotSend: "Zurücksetzungslink konnte nicht gesendet werden",
    rTitle: "Neues Passwort wählen",
    rMissingToken: "Kein Token zum Zurücksetzen des Passworts. Bitte fordern Sie einen neuen Link an.",
    rRequestNew: "Neuen Zurücksetzungslink anfordern",
    rUpdated: "Passwort aktualisiert",
    rContinueLogin: "Weiter zur Anmeldung →",
    rNewPassword: "Neues Passwort (mind. 8 Zeichen, Buchstaben + Zahlen)",
    rConfirm: "Neues Passwort bestätigen",
    rPwMismatch: "Die Passwörter stimmen nicht überein.",
    rResetFailed: "Passwort-Zurücksetzung fehlgeschlagen",
    rFailed: "Zurücksetzung fehlgeschlagen",
    rUpdateBtn: "Passwort aktualisieren",
    vVerifying: "Ihre E-Mail-Adresse wird verifiziert…",
    vMissingToken: "Verifizierungs-Token fehlt.",
    vFailed: "Verifizierung fehlgeschlagen",
    vInvalid: "Ungültiger oder abgelaufener Verifizierungslink.",
    vVerified: "E-Mail verifiziert.",
    vTitleOk: "E-Mail verifiziert",
    vTitleLoading: "Wird verifiziert…",
    vTitleErr: "Verifizierung fehlgeschlagen",
    vContinueWorkspace: "Weiter zum Workspace →",
  },
  fr: {
    loadingFallback: "Chargement…",
    fTitle: "Réinitialiser votre mot de passe",
    fDesc: "Saisissez l'e-mail de votre compte et nous générerons un lien de réinitialisation à usage unique valable 60 minutes.",
    fReqProcessed: "Demande de réinitialisation traitée",
    fDevLink: "Lien de dév local :",
    fOpenResetForm: "Ouvrir le formulaire de réinitialisation →",
    fReturnLogin: "Retour à la connexion",
    fWorkEmail: "Adresse e-mail professionnelle",
    fSending: "Envoi…",
    fSendLink: "Envoyer le lien de réinitialisation",
    fBackLogin: "← Retour à la connexion",
    fReqFailed: "Échec de la demande",
    fCouldNotSend: "Impossible d'envoyer le lien de réinitialisation",
    rTitle: "Choisir un nouveau mot de passe",
    rMissingToken: "Jeton de réinitialisation manquant. Veuillez demander un nouveau lien.",
    rRequestNew: "Demander un nouveau lien",
    rUpdated: "Mot de passe mis à jour",
    rContinueLogin: "Continuer vers la connexion →",
    rNewPassword: "Nouveau mot de passe (min. 8 caractères, lettres + chiffres)",
    rConfirm: "Confirmer le nouveau mot de passe",
    rPwMismatch: "Les mots de passe ne correspondent pas.",
    rResetFailed: "Échec de la réinitialisation du mot de passe",
    rFailed: "Échec de la réinitialisation",
    rUpdateBtn: "Mettre à jour le mot de passe",
    vVerifying: "Vérification de votre adresse e-mail…",
    vMissingToken: "Jeton de vérification manquant.",
    vFailed: "Échec de la vérification",
    vInvalid: "Lien de vérification invalide ou expiré.",
    vVerified: "E-mail vérifié.",
    vTitleOk: "E-mail vérifié",
    vTitleLoading: "Vérification…",
    vTitleErr: "Échec de la vérification",
    vContinueWorkspace: "Continuer vers l'espace →",
  },
};
