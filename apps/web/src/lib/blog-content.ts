export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  tags: string[];
  sections: Array<{ heading: string; body: string }>;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "eu-e-invoicing-mandate-2026-complete-guide",
    title: "EU E-Invoicing Mandate 2026: Complete Guide to Compliance Deadlines",
    metaTitle: "EU E-Invoicing Mandate 2026 — Deadlines, Formats & Compliance Guide",
    description:
      "Everything businesses need to know about the EU e-invoicing mandates rolling out in 2026: Belgium Peppol B2B, France PPF/PDP, Poland KSeF, and the ViDA framework. Country-by-country deadlines and required formats.",
    publishedAt: "2026-11-15",
    updatedAt: "2026-12-01",
    readingTime: "8 min",
    tags: ["EU e-invoicing", "mandate", "compliance", "ViDA", "2026"],
    sections: [
      {
        heading: "2026: The Year E-Invoicing Goes Mandatory Across Europe",
        body: "The European Union's VAT in the Digital Age (ViDA) directive is reshaping how businesses exchange invoices. Starting in 2026, multiple EU member states are enforcing mandatory electronic invoicing for B2B transactions. This isn't optional — non-compliance risks fines, rejected invoices, and broken supply chains.\n\nUnder ViDA, member states can mandate domestic B2B e-invoicing without requesting EU permission (effective since April 2025). The EU-wide cross-border B2B e-invoicing mandate arrives on 1 July 2030, but individual countries are moving much faster.",
      },
      {
        heading: "Belgium: Peppol B2B Mandate — 1 January 2026",
        body: "Belgium was the first to act. From 1 January 2026, all Belgian-registered VAT taxpayers must send and receive B2B invoices through the Peppol network using EN 16931-compliant structured formats (UBL or CII). Paper invoices and plain PDF attachments are no longer legally valid for domestic B2B transactions.\n\nNormInvoice supports Peppol BIS 3.0 natively, so Belgian businesses can generate compliant invoices directly from the workspace and route them through a configured Peppol access point.",
      },
      {
        heading: "France: PPF/PDP Reform — 1 September 2026",
        body: "France's domestic B2B e-invoicing and e-reporting obligations take effect on 1 September 2026. Businesses must issue structured invoices through the public PPF (Portail Public de Facturation) or certified PDP (Plateforme de Dématérialisation Partenaire) platforms.\n\nThe required format is Factur-X (the Franco-German hybrid of ZUGFeRD) based on the EN 16931 standard. NormInvoice generates Factur-X 1.07 hybrid PDF/A-3b documents with embedded CII XML, fully compliant with the French reform.",
      },
      {
        heading: "Poland: KSeF Clearance System — February/April 2026",
        body: "Poland's Krajowy System e-Faktur (KSeF) is a clearance-model system where invoices must be submitted to the tax authority before delivery to the buyer. Large taxpayers are required to use KSeF from 1 February 2026, with other VAT-registered businesses following on 1 April 2026.\n\nNormInvoice transparently labels KSeF as a 'Partner-Operated' gateway, meaning compliance requires a certified KSeF connector. The platform generates EN 16931-compliant structured data that can feed into KSeF-certified integrations.",
      },
      {
        heading: "Germany: Phased E-Invoicing 2025–2028",
        body: "Germany's approach is phased. Since 1 January 2025, all businesses must be able to receive structured e-invoices (ZUGFeRD, XRechnung, or other EN 16931-compliant formats). The obligation to issue e-invoices phases in:\n\n• 2027: Companies with annual turnover above €800,000 must issue structured e-invoices\n• 2028: All remaining businesses must issue structured e-invoices\n\nNormInvoice supports both ZUGFeRD 2.3 (hybrid PDF/A-3b + CII XML) and XRechnung 3.0.2 (pure UBL/CII XML), with GoBD-compliant SHA-256 hash-chained archiving.",
      },
      {
        heading: "What Format Should You Use?",
        body: "The answer depends on your trading partners and country:\n\n• Germany B2B: ZUGFeRD 2.3 (hybrid PDF+XML) — widely accepted and human-readable\n• Germany B2G: XRechnung 3.0.2 (pure XML) — required for public sector invoices\n• France: Factur-X 1.07 (hybrid PDF+XML) — the French implementation of ZUGFeRD\n• Belgium/Netherlands/Austria: Peppol BIS 3.0 (UBL XML) — mandatory for Peppol network\n• Cross-border EU: Peppol BIS 3.0 — the emerging EU default for B2B\n\nAll formats are based on EN 16931, the European norm for semantic invoice data. NormInvoice uses a single canonical EN 16931 engine to generate any of these formats from one invoice.",
      },
      {
        heading: "How to Prepare: 5 Steps for Compliance",
        body: "1. Audit your current invoicing process — identify which invoices go to which countries\n2. Choose an e-invoicing platform that supports EN 16931 and your target formats\n3. Set up your seller profile with VAT ID, legal entity details, and bank information\n4. Test with a small batch of invoices using the platform's validator\n5. Train your team and configure automated workflows for recurring invoices\n\nNormInvoice offers a free plan to get started and a 15-day trial of the full platform, so you can validate your setup before committing.",
      },
    ],
  },
  {
    slug: "zugferd-vs-xrechnung-vs-factur-x",
    title: "ZUGFeRD vs XRechnung vs Factur-X: Which E-Invoice Format to Use",
    metaTitle: "ZUGFeRD vs XRechnung vs Factur-X — Differences, Use Cases & Comparison 2026",
    description:
      "Detailed comparison of ZUGFeRD, XRechnung, and Factur-X e-invoicing formats. When to use each format, technical differences, and which is required for German B2B, B2G, French, and Peppol invoicing.",
    publishedAt: "2026-11-20",
    updatedAt: "2026-12-01",
    readingTime: "6 min",
    tags: ["ZUGFeRD", "XRechnung", "Factur-X", "format comparison", "EN 16931"],
    sections: [
      {
        heading: "Three Formats, One Standard: EN 16931",
        body: "ZUGFeRD, XRechnung, and Factur-X are all based on the European standard EN 16931 for electronic invoices. They share the same semantic data model — the difference is in how the data is packaged and delivered.\n\nThink of EN 16931 as the language, and ZUGFeRD/XRechnung/Factur-X as different dialects. Any EN 16931-compliant system can read the data from any of these formats, but each has specific use cases where it's preferred or required.",
      },
      {
        heading: "ZUGFeRD: The Hybrid Standard for German B2B",
        body: "ZUGFeRD (Zentraler User Guide des Forums elektronische Rechnung Deutschland) is a hybrid format that embeds structured CII XML data inside a human-readable PDF/A-3b document. The current version is ZUGFeRD 2.3.\n\nAdvantages:\n• Recipients can read the PDF visually even without e-invoicing software\n• The embedded XML contains the full machine-readable invoice data\n• Widely accepted by German accounting software (DATEV, Lexware, etc.)\n• GoBD-compliant when properly archived\n\nUse ZUGFeRD for: German B2B invoices, especially when recipients may not have dedicated e-invoicing software.",
      },
      {
        heading: "XRechnung: Pure XML for German Public Sector",
        body: "XRechnung is Germany's national implementation of EN 16931, specified as a pure XML format (either UBL or CII syntax). The current version is XRechnung 3.0.2.\n\nAdvantages:\n• Required by all German public sector entities since 2020\n• Lightweight — no PDF overhead, just structured data\n• Integrates cleanly with Peppol delivery networks\n\nUse XRechnung for: Invoices to German federal, state, and local government entities. Also suitable for B2B when both parties have EN 16931-compatible systems.",
      },
      {
        heading: "Factur-X: The Franco-German Hybrid",
        body: "Factur-X is the French implementation of the ZUGFeRD standard, jointly developed by France (FNFE-MPE) and Germany (FeRD). Factur-X 1.07 is technically identical to ZUGFeRD 2.3 at the COMFORT and EN 16931 profiles.\n\nAdvantages:\n• Required for France's 2026 B2B e-invoicing mandate\n• Same hybrid PDF/A-3b + CII XML approach as ZUGFeRD\n• Recognized by French tax authorities and PPF/PDP platforms\n\nUse Factur-X for: Invoices to French businesses, or cross-border Franco-German trade.",
      },
      {
        heading: "Quick Comparison Table",
        body: "| Feature | ZUGFeRD 2.3 | XRechnung 3.0.2 | Factur-X 1.07 |\n|---------|-------------|-----------------|---------------|\n| Format | PDF/A-3b + CII XML | Pure UBL/CII XML | PDF/A-3b + CII XML |\n| Standard | EN 16931 | EN 16931 | EN 16931 |\n| Human-readable | Yes (PDF) | No (XML only) | Yes (PDF) |\n| German B2B | Recommended | Accepted | Accepted |\n| German B2G | No | Required | No |\n| France 2026 | No | No | Required |\n| Peppol | Via UBL conversion | Native | Via UBL conversion |\n\nNormInvoice generates all three formats from a single canonical EN 16931 invoice, so you can send the right format to each recipient without re-entering data.",
      },
    ],
  },
  {
    slug: "germany-e-invoicing-mandate-2025-2028",
    title: "Germany E-Invoicing Mandate 2025–2028: Timeline, Formats & Requirements",
    metaTitle: "Germany E-Invoicing Mandate 2025–2028 — E-Rechnung Pflicht Timeline & Guide",
    description:
      "Complete guide to Germany's e-invoicing mandate (E-Rechnungspflicht): 2025 receiving obligation, 2027–2028 issuance requirements, ZUGFeRD vs XRechnung, GoBD archiving, and DATEV export compliance.",
    publishedAt: "2026-11-25",
    updatedAt: "2026-12-01",
    readingTime: "7 min",
    tags: ["Germany", "e-rechnung", "mandate", "ZUGFeRD", "XRechnung", "GoBD"],
    sections: [
      {
        heading: "Germany's E-Invoicing Timeline at a Glance",
        body: "Germany is implementing mandatory e-invoicing in three phases:\n\n• 1 January 2025: All businesses must accept structured e-invoices (receiving mandate)\n• 1 January 2027: Businesses with >€800,000 annual turnover must issue e-invoices\n• 1 January 2028: All remaining businesses must issue e-invoices\n\nThis means that since 2025, your business has been legally required to process incoming ZUGFeRD and XRechnung invoices — even if you're a sole proprietor. The issuance obligation follows based on company size.",
      },
      {
        heading: "What Counts as a Valid E-Invoice in Germany?",
        body: "Under the German Wachstumschancengesetz (Growth Opportunities Act), a valid e-invoice must be a structured electronic format that complies with EN 16931. This includes:\n\n• ZUGFeRD 2.x (COMFORT profile or above)\n• XRechnung (any current version)\n• Any other EN 16931-compliant structured format\n\nPlain PDF invoices sent by email are NOT valid e-invoices. They lack the structured data that accounting software and tax authorities need for automated processing.",
      },
      {
        heading: "GoBD Compliance: Archiving E-Invoices Correctly",
        body: "German tax law (GoBD — Grundsätze zur ordnungsmäßigen Führung und Aufbewahrung von Büchern) requires that electronic invoices be archived in their original digital format for 10 years. Key requirements:\n\n• Invoices must be stored in the format they were received (not printed to PDF)\n• A tamper-evident audit trail must exist (hash-chaining, timestamps)\n• The archive must be searchable and accessible for tax audits\n\nNormInvoice includes a GoBD-compliant SHA-256 hash-chained archive that meets these requirements automatically.",
      },
      {
        heading: "DATEV Export: Working with Your Tax Advisor",
        body: "Most German businesses work with a Steuerberater (tax advisor) who uses DATEV software. To make the transition smooth, your e-invoicing platform should export data in DATEV EXTF format.\n\nNormInvoice generates DATEV-compatible exports directly from the workspace, so your Steuerberater can import your invoicing data without manual re-entry.",
      },
      {
        heading: "Getting Started: NormInvoice for German E-Invoicing",
        body: "NormInvoice is built for the German e-invoicing mandate from the ground up:\n\n• Generate ZUGFeRD 2.3 and XRechnung 3.0.2 from a single invoice\n• Validate against EN 16931 + BR-DE-* business rules before sending\n• Archive with GoBD hash-chained SHA-256 audit trail\n• Export to DATEV EXTF for your Steuerberater\n• Free plan available — start with €0/month\n\nSign up and create your first compliant e-invoice in under 5 minutes.",
      },
    ],
  },
  {
    slug: "france-e-invoicing-ppf-2026",
    title: "France E-Invoicing Reform 2026: PPF, PDP & Factur-X Compliance Guide",
    metaTitle: "France E-Invoicing 2026 — Factur-X, PPF/PDP Reform & Compliance Guide",
    description:
      "Guide to France's mandatory B2B e-invoicing and e-reporting obligations starting September 2026. Covers PPF, PDP platforms, Factur-X format requirements, and how to prepare.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-12-01",
    readingTime: "6 min",
    tags: ["France", "facturation électronique", "PPF", "PDP", "Factur-X", "2026"],
    sections: [
      {
        heading: "France's E-Invoicing Obligation: September 2026",
        body: "France's mandatory B2B e-invoicing and e-reporting obligations take effect on 1 September 2026 for all VAT-registered businesses. This reform is one of the most ambitious in Europe, requiring both structured invoicing and real-time reporting to tax authorities.\n\nThe reform applies to all domestic B2B transactions between French-registered businesses. Cross-border transactions follow separate reporting rules.",
      },
      {
        heading: "PPF vs PDP: Choosing Your Platform",
        body: "French businesses must route their e-invoices through one of two types of platforms:\n\n• PPF (Portail Public de Facturation): The free government-operated public portal\n• PDP (Plateforme de Dématérialisation Partenaire): Certified private platforms that offer additional features\n\nBoth must accept and transmit Factur-X invoices compliant with EN 16931. The choice depends on your volume and needs — small businesses may start with PPF, while larger operations typically prefer a PDP for automation and integration.",
      },
      {
        heading: "Factur-X: The Required Format",
        body: "France requires Factur-X (the French implementation of ZUGFeRD) for its e-invoicing mandate. Factur-X 1.07 creates a hybrid document: a human-readable PDF/A-3b with embedded CII XML containing the structured invoice data.\n\nNormInvoice generates Factur-X 1.07 documents at the EN 16931 profile level, which satisfies the French requirements. The embedded XML includes all mandatory fields for the PPF/PDP submission.",
      },
      {
        heading: "E-Reporting: Beyond E-Invoicing",
        body: "France's reform goes beyond e-invoicing with mandatory e-reporting (déclaration de données de transaction). This requires businesses to report transaction data to the tax authority for:\n\n• B2C transactions\n• Cross-border B2B transactions\n• Transactions with non-established businesses\n\nThis real-time reporting enables the tax authority to pre-fill VAT returns and detect fraud. NormInvoice's compliance engine tracks these reporting categories.",
      },
    ],
  },
  {
    slug: "belgium-peppol-b2b-mandate-2026",
    title: "Belgium Peppol B2B E-Invoicing Mandate 2026: What You Need to Know",
    metaTitle: "Belgium Peppol B2B E-Invoicing Mandate 2026 — Compliance Guide",
    description:
      "Belgium's mandatory B2B e-invoicing through Peppol took effect January 2026. This guide covers the Peppol network requirements, EN 16931 format compliance, and how to set up.",
    publishedAt: "2026-11-30",
    updatedAt: "2026-12-01",
    readingTime: "5 min",
    tags: ["Belgium", "Peppol", "B2B mandate", "EN 16931", "2026"],
    sections: [
      {
        heading: "Belgium: First EU Country with Peppol B2B Mandate",
        body: "Belgium became the first EU member state to mandate B2B e-invoicing through the Peppol network, effective 1 January 2026. All Belgian VAT-registered taxpayers must now send and receive structured electronic invoices for domestic B2B transactions.\n\nThis mandate builds on Belgium's earlier B2G (business-to-government) e-invoicing requirement, extending the obligation to all business-to-business transactions.",
      },
      {
        heading: "Peppol Network: How It Works",
        body: "Peppol (Pan-European Public Procurement Online) is a secure, standardized network for exchanging business documents. It works like email — your business registers with a Peppol access point, and you can send structured invoices to any other registered participant.\n\nKey concepts:\n• Peppol ID: Your business identifier on the network (usually based on your VAT number)\n• Access Point: A certified provider that connects you to the Peppol network\n• SMP/SML: The lookup directories that route invoices to the right recipient\n• BIS 3.0: The invoicing specification based on EN 16931 (UBL syntax)",
      },
      {
        heading: "Format Requirements: Peppol BIS 3.0",
        body: "Belgian e-invoices must use the Peppol BIS (Business Interoperability Specification) 3.0 format, which is an EN 16931-compliant UBL 2.1 XML document.\n\nNormInvoice generates Peppol BIS 3.0 invoices natively. When configured with a Peppol access point provider (like Storecove or Billit), invoices can be submitted directly to the Peppol network from the workspace.",
      },
    ],
  },
  {
    slug: "en-16931-explained",
    title: "EN 16931 Explained: The European E-Invoice Standard Made Simple",
    metaTitle: "EN 16931 Explained — The European E-Invoice Standard for Businesses",
    description:
      "What is EN 16931? A plain-language explanation of the European standard for electronic invoicing, its data model, syntax bindings (UBL, CII), and why it matters for your business.",
    publishedAt: "2026-11-10",
    updatedAt: "2026-12-01",
    readingTime: "5 min",
    tags: ["EN 16931", "standard", "e-invoicing", "UBL", "CII"],
    sections: [
      {
        heading: "What Is EN 16931?",
        body: "EN 16931 is the European standard for the semantic data model of electronic invoices. Published by the European Committee for Standardization (CEN), it defines what data an electronic invoice must contain and how that data is structured.\n\nIn simple terms: EN 16931 is the agreed-upon 'language' for invoices across all EU member states. It ensures that an invoice created in Germany can be understood by a system in France, Belgium, or any other EU country.",
      },
      {
        heading: "The Semantic Data Model",
        body: "EN 16931 defines about 160 business terms (BT) grouped into business groups (BG). These cover:\n\n• Invoice metadata (number, date, type, currency)\n• Seller and buyer identification (name, address, VAT ID)\n• Payment terms and instructions\n• Line items with descriptions, quantities, prices, and tax\n• Tax summaries and totals\n• Attachments and notes\n\nEach business term has a clear definition, cardinality (required/optional/conditional), and data type. This standardization eliminates the ambiguity that plagued paper invoicing.",
      },
      {
        heading: "Syntax Bindings: UBL and CII",
        body: "EN 16931 is syntax-agnostic — it defines the data model, not the file format. Two official XML syntaxes implement the standard:\n\n• UBL 2.1 (Universal Business Language): Used by XRechnung and Peppol BIS 3.0\n• CII (Cross-Industry Invoice): Used by ZUGFeRD and Factur-X\n\nBoth syntaxes carry the same semantic data. NormInvoice works with both — generating UBL for XRechnung/Peppol and CII for ZUGFeRD/Factur-X, all from a single canonical EN 16931 invoice.",
      },
      {
        heading: "Why EN 16931 Matters for Your Business",
        body: "EN 16931 compliance is now mandatory across the EU. If your business issues or receives invoices in Europe, you need EN 16931-compliant software. The benefits:\n\n• Legal compliance: Meet mandates in Germany (2025–2028), France (2026), Belgium (2026), and upcoming EU-wide ViDA requirements\n• Automation: Structured data enables automated invoice processing, matching, and payment\n• Interoperability: One format works across borders and with any compliant trading partner\n• Audit readiness: Structured data with validation reports provides clear audit trails",
      },
    ],
  },
  {
    slug: "peppol-e-invoicing-guide",
    title: "Peppol E-Invoicing: A Complete Guide for European Businesses",
    metaTitle: "Peppol E-Invoicing Guide — Network, Access Points & BIS 3.0 Explained",
    description:
      "Complete guide to Peppol e-invoicing for businesses: how the network works, finding an access point, Peppol BIS 3.0 format, and which EU countries require it.",
    publishedAt: "2026-11-05",
    updatedAt: "2026-12-01",
    readingTime: "6 min",
    tags: ["Peppol", "e-invoicing", "access point", "BIS 3.0", "EU"],
    sections: [
      {
        heading: "What Is Peppol?",
        body: "Peppol (Pan-European Public Procurement Online) is the EU's standard network for exchanging electronic business documents. Originally designed for government procurement, it's now the backbone of B2B e-invoicing in multiple EU countries.\n\nPeppol works like a postal system for invoices: you connect through a certified access point, and your invoices are routed securely to any other participant on the network worldwide.",
      },
      {
        heading: "How Peppol Delivery Works",
        body: "The Peppol 4-corner model:\n\n1. Sender (Corner 1): Your business creates an invoice\n2. Sender's Access Point (Corner 2): Your AP transmits the invoice to the Peppol network\n3. Receiver's Access Point (Corner 3): The recipient's AP receives the invoice\n4. Receiver (Corner 4): The recipient processes the invoice\n\nThe network uses SML (Service Metadata Locator) and SMP (Service Metadata Publisher) to route documents to the correct access point based on the recipient's Peppol ID.",
      },
      {
        heading: "Peppol BIS 3.0: The Invoice Format",
        body: "Peppol BIS (Business Interoperability Specification) 3.0 is the standard invoice format on the Peppol network. It's based on UBL 2.1 XML with EN 16931 semantic data.\n\nNormInvoice generates Peppol BIS 3.0 invoices natively. When you configure a Peppol access point provider, invoices can be submitted directly to the network from NormInvoice.",
      },
      {
        heading: "Which EU Countries Require Peppol?",
        body: "Peppol is required or recommended in many EU countries:\n\n• Belgium: Mandatory for all B2B since January 2026\n• Netherlands: Mandatory for B2G, recommended for B2B\n• Norway: Mandatory for B2G and large B2B\n• Italy: Used alongside SdI for cross-border invoices\n• Germany: Accepted for B2G (alongside XRechnung) and growing B2B adoption\n\nWith ViDA, Peppol is expected to become the EU's default cross-border B2B invoicing network.",
      },
    ],
  },
  {
    slug: "gobd-compliance-e-invoicing",
    title: "GoBD Compliance for E-Invoicing: Archiving Requirements Explained",
    metaTitle: "GoBD Compliance for E-Invoicing — German Archiving Requirements 2026",
    description:
      "How to meet Germany's GoBD archiving requirements for electronic invoices. Covers hash-chaining, 10-year retention, audit trails, and DATEV export compliance.",
    publishedAt: "2026-11-08",
    updatedAt: "2026-12-01",
    readingTime: "5 min",
    tags: ["GoBD", "archiving", "compliance", "Germany", "DATEV"],
    sections: [
      {
        heading: "What Is GoBD?",
        body: "GoBD (Grundsätze zur ordnungsmäßigen Führung und Aufbewahrung von Büchern, Aufzeichnungen und Unterlagen in elektronischer Form sowie zum Datenzugriff) are Germany's principles for proper bookkeeping and data retention.\n\nFor e-invoicing, GoBD means: every electronic invoice must be archived in its original digital format, with a tamper-evident audit trail, for at least 10 years. Printing an e-invoice to paper and filing it is not compliant.",
      },
      {
        heading: "Key GoBD Requirements for E-Invoices",
        body: "1. Original format retention: Store invoices in the format received (XML, PDF/A-3b)\n2. Tamper evidence: Use hash-chaining or digital signatures to prove data hasn't been altered\n3. Searchability: The archive must support structured searches by date, amount, sender\n4. Accessibility: Tax auditors must be able to access and export data on request\n5. Process documentation: Document your invoice processing workflows\n\nNormInvoice's GoBD archive uses SHA-256 hash-chaining: each invoice's hash includes the previous invoice's hash, creating an unbroken chain that proves no invoice has been modified or deleted.",
      },
      {
        heading: "DATEV Integration: Bridging to Your Tax Advisor",
        body: "German businesses typically work with a Steuerberater (tax advisor) who uses DATEV software. GoBD compliance requires that your invoicing data can be exported in a format your tax advisor can process.\n\nNormInvoice exports data in DATEV EXTF format, so your Steuerberater can import bookings directly without manual re-entry. This also satisfies the GoBD requirement for structured data access during tax audits.",
      },
    ],
  },
  {
    slug: "vida-vat-digital-age-eu",
    title: "ViDA: How the EU's VAT in the Digital Age Will Transform E-Invoicing",
    metaTitle: "ViDA — EU VAT in the Digital Age: E-Invoicing Impact & Timeline",
    description:
      "The EU's VAT in the Digital Age (ViDA) directive explained: what changes for businesses, the 2030 cross-border e-invoicing mandate, and how to prepare today.",
    publishedAt: "2026-11-12",
    updatedAt: "2026-12-01",
    readingTime: "5 min",
    tags: ["ViDA", "EU", "VAT", "digital age", "e-invoicing", "2030"],
    sections: [
      {
        heading: "What Is ViDA?",
        body: "ViDA (VAT in the Digital Age) is the European Commission's initiative to modernize VAT rules for the digital economy. Its three pillars are:\n\n1. Digital Reporting Requirements (DRR): Mandatory structured e-invoicing for intra-EU B2B transactions\n2. Platform Economy: VAT obligations for digital platforms\n3. Single VAT Registration: Simplified cross-border VAT compliance\n\nFor businesses, the biggest impact is the first pillar: mandatory cross-border B2B e-invoicing using EN 16931-compliant formats, with real-time reporting to tax authorities.",
      },
      {
        heading: "Key ViDA Dates",
        body: "• April 2025: Member states can mandate domestic B2B e-invoicing without EU permission\n• July 2030: Mandatory intra-EU B2B e-invoicing with structured reporting\n• 2030–2035: Progressive rollout of real-time digital reporting\n\nWhile 2030 may seem far off, the domestic mandates already in force (Germany, France, Belgium, Poland) mean businesses need to act now. Building EN 16931 compliance today prepares you for both domestic and future cross-border requirements.",
      },
      {
        heading: "Preparing for ViDA with NormInvoice",
        body: "NormInvoice is built on the EN 16931 standard that ViDA will mandate for cross-border invoicing. By adopting NormInvoice now, you:\n\n• Meet current domestic mandates (DE, FR, BE, etc.)\n• Build processes that scale to cross-border requirements\n• Maintain compliance as ViDA requirements evolve\n• Keep a single platform for all EU invoicing needs\n\nStart with a free plan and grow as your compliance needs expand.",
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getAllBlogSlugs(): string[] {
  return BLOG_POSTS.map((p) => p.slug);
}
