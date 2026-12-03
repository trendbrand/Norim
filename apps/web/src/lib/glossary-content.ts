export interface GlossaryTerm {
  slug: string;
  term: string;
  shortDef: string;
  fullDef: string;
  relatedTerms: string[];
  seeAlso: string[];
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    slug: "zugferd",
    term: "ZUGFeRD",
    shortDef: "A German hybrid e-invoicing format that embeds structured CII XML data inside a PDF/A-3b document, based on the EN 16931 standard.",
    fullDef: "ZUGFeRD (Zentraler User Guide des Forums elektronische Rechnung Deutschland) is a hybrid electronic invoicing format developed by the Forum elektronische Rechnung Deutschland (FeRD). It combines a human-readable PDF/A-3b document with machine-readable CII (Cross-Industry Invoice) XML data embedded as an attachment.\n\nThe current version is ZUGFeRD 2.3, which is fully compliant with the European standard EN 16931. ZUGFeRD supports multiple compliance profiles: MINIMUM, BASIC WL, BASIC, COMFORT (EN 16931), and EXTENDED. For Germany's e-invoicing mandate, the COMFORT/EN 16931 profile or above is required.\n\nZUGFeRD is the recommended format for German B2B e-invoicing because it's both human-readable (the PDF) and machine-processable (the XML). It's technically identical to Factur-X at the EN 16931 profile level, making it compatible with French e-invoicing requirements as well.",
    relatedTerms: ["factur-x", "en-16931", "xrechnung"],
    seeAlso: ["/blog/zugferd-vs-xrechnung-vs-factur-x", "/blog/germany-e-invoicing-mandate-2025-2028"],
  },
  {
    slug: "xrechnung",
    term: "XRechnung",
    shortDef: "Germany's national e-invoicing standard — a pure XML format based on EN 16931, mandatory for invoices to German public sector entities.",
    fullDef: "XRechnung is Germany's national implementation of the European standard EN 16931 for electronic invoicing. Unlike ZUGFeRD (which is a hybrid PDF+XML), XRechnung is a pure XML format using either UBL 2.1 or CII syntax.\n\nThe current version is XRechnung 3.0.2. It has been mandatory for all invoices to German federal government entities since November 2020, and most German states now require it for their public sector invoicing as well.\n\nXRechnung is maintained by KoSIT (Koordinierungsstelle für IT-Standards) and includes additional German business rules (BR-DE-*) on top of the EN 16931 base rules. These rules enforce requirements specific to the German tax and legal framework, such as the mandatory inclusion of the Leitweg-ID for public sector invoices.\n\nFor B2B invoicing, XRechnung is accepted but not required — ZUGFeRD is often preferred because it includes a human-readable PDF. However, XRechnung integrates cleanly with the Peppol delivery network.",
    relatedTerms: ["zugferd", "en-16931", "peppol"],
    seeAlso: ["/blog/zugferd-vs-xrechnung-vs-factur-x", "/tools/zugferd-vs-xrechnung"],
  },
  {
    slug: "factur-x",
    term: "Factur-X",
    shortDef: "The Franco-German hybrid e-invoice format (PDF/A-3b + CII XML), required for France's 2026 B2B e-invoicing mandate. Technically identical to ZUGFeRD at the EN 16931 profile.",
    fullDef: "Factur-X is a hybrid electronic invoicing format jointly developed by France (FNFE-MPE) and Germany (FeRD). Like ZUGFeRD, it embeds structured CII XML data inside a human-readable PDF/A-3b document.\n\nThe current version is Factur-X 1.07, which shares the same technical specification as ZUGFeRD 2.3 at the COMFORT and EN 16931 profiles. This means a Factur-X 1.07 invoice and a ZUGFeRD 2.3 invoice at the same profile are technically identical and interchangeable.\n\nFactur-X is the required format for France's B2B e-invoicing mandate taking effect 1 September 2026. French businesses must issue structured invoices through the PPF (Portail Public de Facturation) or certified PDP (Plateforme de Dématérialisation Partenaire) platforms.\n\nFactur-X supports the same profiles as ZUGFeRD: MINIMUM, BASIC WL, BASIC, COMFORT (EN 16931), and EXTENDED. For the French mandate, the EN 16931 profile is the standard requirement.",
    relatedTerms: ["zugferd", "en-16931"],
    seeAlso: ["/blog/france-e-invoicing-ppf-2026", "/blog/zugferd-vs-xrechnung-vs-factur-x"],
  },
  {
    slug: "en-16931",
    term: "EN 16931",
    shortDef: "The European standard for electronic invoice semantic data models. All EU e-invoicing formats (ZUGFeRD, XRechnung, Factur-X, Peppol BIS) are based on it.",
    fullDef: "EN 16931 is the European standard that defines the semantic data model for electronic invoices. Published by the European Committee for Standardization (CEN) in 2017, it establishes what data an electronic invoice must contain and how that data is structured.\n\nEN 16931 defines approximately 160 business terms (BT) grouped into business groups (BG), covering all aspects of an invoice: metadata, parties, payment terms, line items, taxes, and totals. It's syntax-agnostic — it defines the data model, not the file format.\n\nTwo official XML syntax bindings implement EN 16931:\n• UBL 2.1 (Universal Business Language): Used by XRechnung and Peppol BIS 3.0\n• CII (Cross-Industry Invoice): Used by ZUGFeRD and Factur-X\n\nAll EU e-invoicing mandates require EN 16931 compliance, making it the universal standard for electronic invoicing across Europe. The standard is complemented by country-specific business rules (BR-DE-* for Germany, BR-FR-* for France) that add national requirements.",
    relatedTerms: ["zugferd", "xrechnung", "factur-x", "peppol"],
    seeAlso: ["/blog/en-16931-explained"],
  },
  {
    slug: "peppol",
    term: "Peppol",
    shortDef: "Pan-European Public Procurement Online — the EU's standard network for exchanging electronic business documents, including e-invoices via BIS 3.0.",
    fullDef: "Peppol (Pan-European Public Procurement Online) is an international network for exchanging standardized electronic business documents. Originally developed for public procurement, it's now the backbone of B2B e-invoicing in multiple EU countries.\n\nPeppol uses a 4-corner model: Sender → Sender's Access Point → Receiver's Access Point → Receiver. Documents are routed through certified access points using the SML (Service Metadata Locator) and SMP (Service Metadata Publisher) lookup directories.\n\nThe standard invoice format on Peppol is BIS (Business Interoperability Specification) 3.0, based on UBL 2.1 XML with EN 16931 semantic data. Peppol participants are identified by their Peppol ID, typically derived from their VAT registration number.\n\nPeppol is mandatory for B2B in Belgium (since January 2026), required for B2G in multiple EU countries, and is expected to become the EU's default cross-border B2B invoicing network under the ViDA directive.",
    relatedTerms: ["en-16931", "vida"],
    seeAlso: ["/blog/peppol-e-invoicing-guide", "/blog/belgium-peppol-b2b-mandate-2026"],
  },
  {
    slug: "gobd",
    term: "GoBD",
    shortDef: "Germany's principles for proper digital bookkeeping and data retention. Requires 10-year tamper-evident archiving of all electronic invoices.",
    fullDef: "GoBD (Grundsätze zur ordnungsmäßigen Führung und Aufbewahrung von Büchern, Aufzeichnungen und Unterlagen in elektronischer Form sowie zum Datenzugriff) are Germany's official principles for digital bookkeeping, record-keeping, and data access.\n\nFor e-invoicing, GoBD requires:\n• Original format retention: Electronic invoices must be archived in the format received (XML, PDF/A-3b), not printed to paper\n• 10-year retention: All invoices must be stored for at least 10 years\n• Tamper evidence: Hash-chaining, digital signatures, or other methods must prove data hasn't been altered\n• Searchability: The archive must support structured searches\n• Audit access: Tax auditors must be able to access and export data on request\n• Process documentation: Invoice processing workflows must be documented\n\nNormInvoice implements GoBD compliance through SHA-256 hash-chained archiving, where each invoice's hash includes the previous invoice's hash, creating an unbroken chain that proves no invoice has been modified or deleted.",
    relatedTerms: ["zugferd", "xrechnung"],
    seeAlso: ["/blog/gobd-compliance-e-invoicing", "/blog/germany-e-invoicing-mandate-2025-2028"],
  },
  {
    slug: "vida",
    term: "ViDA",
    shortDef: "VAT in the Digital Age — the EU's directive modernizing VAT rules, mandating cross-border B2B e-invoicing from 2030 and enabling domestic mandates now.",
    fullDef: "ViDA (VAT in the Digital Age) is the European Commission's legislative initiative to modernize VAT rules for the digital economy. Adopted as part of the EU's digital transformation agenda, ViDA has three pillars:\n\n1. Digital Reporting Requirements (DRR): Mandatory structured e-invoicing for intra-EU B2B transactions, with real-time reporting to tax authorities. Cross-border B2B e-invoicing becomes mandatory from 1 July 2030.\n\n2. Platform Economy: Updated VAT obligations for digital platforms, ensuring platforms collect VAT where services are consumed.\n\n3. Single VAT Registration: Simplified cross-border VAT compliance through a single registration and return mechanism.\n\nSince 14 April 2025, ViDA allows member states to mandate domestic B2B e-invoicing without requesting EU permission — this is what enabled Belgium, France, Poland, and others to enforce their own mandates ahead of the 2030 EU-wide deadline.\n\nBusinesses that adopt EN 16931-compliant e-invoicing now are preparing for both current domestic mandates and the eventual EU-wide cross-border requirement.",
    relatedTerms: ["en-16931", "peppol"],
    seeAlso: ["/blog/vida-vat-digital-age-eu", "/blog/eu-e-invoicing-mandate-2026-complete-guide"],
  },
  {
    slug: "ksef",
    term: "KSeF",
    shortDef: "Krajowy System e-Faktur — Poland's national clearance-model e-invoicing system that assigns official KSeF numbers and UPO acknowledgements to every B2B invoice.",
    fullDef: "KSeF (Krajowy System e-Faktur) is Poland's national electronic invoicing system operated by the Ministry of Finance. Unlike post-audit systems used in Germany or Belgium, KSeF is a real-time clearance platform: every B2B invoice must be submitted to KSeF, validated, assigned a unique KSeF number, and officially acknowledged with a UPO (Urzędowe Poświadczenie Odbioru) before reaching the buyer.\n\nKSeF became mandatory for large taxpayers (revenue above PLN 200 million) on 1 February 2026, for all VAT-registered businesses on 1 April 2026, and for micro-enterprises from 1 January 2027. The system uses the FA(3) structured XML schema defined by the Polish Ministry of Finance.\n\nKSeF also serves as the official invoice archive — invoices stored in KSeF are retained for 10 years, eliminating the need for separate archiving. Buyers access received invoices through the KSeF portal rather than by email.",
    relatedTerms: ["en-16931", "vida"],
    seeAlso: ["/blog/poland-ksef-e-invoicing-2026-guide"],
  },
  {
    slug: "sdi",
    term: "SDI (Sistema di Interscambio)",
    shortDef: "Italy's central e-invoicing clearance platform that validates, routes, and stores all domestic B2B invoices in FatturaPA XML format since 2019.",
    fullDef: "SDI (Sistema di Interscambio) is Italy's government-operated electronic invoicing platform managed by the Agenzia delle Entrate. Since 1 January 2019, all domestic B2B and B2C invoices in Italy must be submitted through the SDI in FatturaPA XML format.\n\nThe SDI acts as a central hub: the seller submits a FatturaPA XML invoice, the SDI validates it against structural and tax rules, and if valid, delivers it to the buyer's registered channel (PEC email, SDI code, or web portal). Rejected invoices receive an error notification within 5 days.\n\nItaly was the first EU country to mandate B2B e-invoicing, and the SDI model has influenced other national systems including Poland's KSeF and France's PPF/PDP architecture. Since 1 July 2022, cross-border invoices to/from Italy must also be reported through the SDI (replacing the former Esterometro).",
    relatedTerms: ["en-16931", "vida"],
    seeAlso: ["/blog/italy-sdi-e-invoicing-fattura-elettronica"],
  },
  {
    slug: "peppol-bis",
    term: "Peppol BIS 3.0",
    shortDef: "Peppol Business Interoperability Specification 3.0 — the standard UBL 2.1-based invoice format used on the Peppol network for cross-border and domestic EU e-invoicing.",
    fullDef: "Peppol BIS (Business Interoperability Specification) 3.0 is the standard electronic invoice format used on the Peppol network. Based on UBL 2.1 XML with EN 16931 semantic data, it defines how invoices are structured for transmission between Peppol Access Points.\n\nPeppol BIS 3.0 is mandatory for B2B invoicing in Belgium (since January 2026) and is widely used in Nordic countries (Norway, Sweden, Denmark, Finland). It's also the recommended format for cross-border EU invoicing through the Peppol network.\n\nKey characteristics:\n• Syntax: UBL 2.1 (Universal Business Language)\n• Validation: EN 16931 core rules plus Peppol-specific rules (PEPPOL-EN16931-*)\n• Identification: Peppol Participant IDs based on national schemes (VAT number, company registration)\n• Transport: AS4 protocol between certified Peppol Access Points\n\nUnder ViDA, Peppol is expected to become the EU's default cross-border B2B invoicing network from July 2030.",
    relatedTerms: ["peppol", "en-16931", "vida"],
    seeAlso: ["/blog/peppol-e-invoicing-guide", "/blog/belgium-peppol-b2b-mandate-2026"],
  },
  {
    slug: "cii-xml",
    term: "CII (Cross-Industry Invoice)",
    shortDef: "UN/CEFACT's Cross-Industry Invoice XML syntax — one of two official EN 16931 bindings, used by ZUGFeRD, Factur-X, and CII-variant XRechnung.",
    fullDef: "CII (Cross-Industry Invoice) is an XML syntax maintained by UN/CEFACT (United Nations Centre for Trade Facilitation and Electronic Business). It is one of two official syntax bindings recognized by the EN 16931 European e-invoicing standard, alongside UBL 2.1.\n\nCII is used by:\n• ZUGFeRD 2.3 (embedded in PDF/A-3b hybrid invoices)\n• Factur-X 1.07 (the Franco-German hybrid format)\n• XRechnung CII variant (one of XRechnung's two supported syntaxes)\n\nCII uses a single root element (CrossIndustryInvoice) with a deeply nested structure under the namespace urn:un:unece:uncefact. Compared to UBL, CII invoices tend to be slightly larger due to deeper nesting, but both carry identical EN 16931 semantic data.\n\nThe choice between CII and UBL depends on your trading partners and country: CII dominates in Germany (via ZUGFeRD) and France (via Factur-X), while UBL dominates in Belgium, Romania, and Nordic countries (via Peppol).",
    relatedTerms: ["en-16931", "zugferd", "factur-x"],
    seeAlso: ["/blog/cii-xml-vs-ubl-e-invoice-format-comparison"],
  },
  {
    slug: "ubl",
    term: "UBL 2.1 (Universal Business Language)",
    shortDef: "OASIS Universal Business Language 2.1 — an XML syntax for EN 16931 e-invoices, used by Peppol BIS 3.0, XRechnung UBL variant, and Romanian CIUS-RO.",
    fullDef: "UBL 2.1 (Universal Business Language) is an XML document standard maintained by OASIS. It is one of two official syntax bindings recognized by EN 16931, alongside CII (Cross-Industry Invoice).\n\nUBL is used by:\n• Peppol BIS Billing 3.0 (the Peppol network's standard format)\n• XRechnung UBL variant\n• Romanian CIUS-RO\n• Belgian B2B e-invoicing (Peppol-based)\n• Nordic e-invoicing (Denmark, Norway, Sweden, Finland)\n\nUBL defines separate root elements for different document types (Invoice, CreditNote) with a flatter structure than CII, using the namespace urn:oasis:names:specification:ubl. UBL is the dominant syntax for Peppol-based implementations and cross-border EU e-invoicing.\n\nBoth CII and UBL can carry identical EN 16931 invoice data — the choice is structural, not semantic. Software that supports both syntaxes (like NormInvoice) can serve businesses across all EU countries regardless of which format their trading partners prefer.",
    relatedTerms: ["en-16931", "peppol", "peppol-bis"],
    seeAlso: ["/blog/cii-xml-vs-ubl-e-invoice-format-comparison"],
  },
  {
    slug: "pdfa-3b",
    term: "PDF/A-3b",
    shortDef: "An ISO-standardized archival PDF format that allows embedded file attachments — the container format for ZUGFeRD and Factur-X hybrid e-invoices.",
    fullDef: "PDF/A-3b is an ISO 19005-3 standardized archival PDF format designed for long-term document preservation. Unlike regular PDFs, PDF/A-3b allows arbitrary file attachments to be embedded within the document while maintaining strict archival conformance.\n\nIn e-invoicing, PDF/A-3b serves as the container for hybrid formats:\n• ZUGFeRD 2.3: A PDF/A-3b document with an embedded CII XML file (factur-x.xml)\n• Factur-X 1.07: Technically identical to ZUGFeRD at the EN 16931 profile level\n\nThe hybrid approach combines human readability (the PDF visual layer) with machine processability (the embedded XML). Recipients who don't have e-invoicing software can still open and read the PDF, while those with compatible systems extract and process the XML automatically.\n\nGoBD (Germany) requires electronic invoices to be archived in their original received format. If you receive a ZUGFeRD PDF/A-3b, you must archive the complete PDF/A-3b — not a plain PDF printout and not just the extracted XML.",
    relatedTerms: ["zugferd", "factur-x", "gobd"],
    seeAlso: ["/blog/e-invoicing-archiving-gobd-10-year-retention"],
  },
  {
    slug: "e-reporting",
    term: "e-Reporting",
    shortDef: "The obligation to report transaction data to tax authorities electronically — a companion requirement to e-invoicing in France, covering B2C and cross-border transactions.",
    fullDef: "e-Reporting is the obligation to electronically report certain transaction data to tax authorities, running alongside (but distinct from) e-invoicing mandates. The most significant e-reporting requirement is in France, where it complements the e-invoicing mandate.\n\nFrance's e-reporting covers transactions NOT subject to the e-invoicing mandate:\n• B2C transactions (sales to consumers)\n• Cross-border sales (intra-EU and exports)\n• Payments received for services\n\nBusinesses must report summary data about these transactions through the PPF (Portail Public de Facturation) or an accredited PDP (Plateforme de Dématérialisation Partenaire). The reports include transaction amounts, VAT details, and payment dates.\n\nTimeline: e-reporting follows the same phased rollout as French e-invoicing — large and mid-sized companies from September 2026, SMEs from September 2027.\n\nPenalties: €250 per missing e-report, capped at €15,000 per year. This is separate from e-invoicing penalties.",
    relatedTerms: ["factur-x", "vida"],
    seeAlso: ["/blog/france-e-invoicing-ppf-2026"],
  },
  {
    slug: "clearance-model",
    term: "Clearance Model",
    shortDef: "An e-invoicing model where invoices must be submitted to and approved by a government platform before reaching the buyer — used by Italy (SDI), Poland (KSeF), and planned for France.",
    fullDef: "A clearance model is an e-invoicing architecture where the government acts as a mandatory intermediary: every invoice must be submitted to a central government platform, validated, and officially cleared before it can be delivered to the buyer.\n\nCountries using clearance models:\n• Italy: SDI (Sistema di Interscambio) — mandatory since 2019\n• Poland: KSeF (Krajowy System e-Faktur) — mandatory since 2026\n• France: PPF/PDP (partly clearance) — from September 2026\n• Greece: myDATA — mandatory since 2026\n• Romania: RO e-Factura — mandatory since 2024\n\nThe alternative is the post-audit model (used by Germany and Belgium), where invoices go directly between trading partners and the tax authority only audits afterward.\n\nClearance models give tax authorities real-time visibility into all business transactions, enabling faster VAT fraud detection and more accurate revenue forecasting. The trade-off is increased system dependency — if the government platform goes down, businesses cannot issue invoices.",
    relatedTerms: ["sdi", "ksef"],
    seeAlso: ["/blog/italy-sdi-e-invoicing-fattura-elettronica", "/blog/poland-ksef-e-invoicing-2026-guide"],
  },
  {
    slug: "post-audit-model",
    term: "Post-Audit Model",
    shortDef: "An e-invoicing model where invoices flow directly between businesses without government clearance — used by Germany, Belgium, and Nordic countries with Peppol.",
    fullDef: "A post-audit model is an e-invoicing architecture where invoices are exchanged directly between trading partners (or through a network like Peppol) without prior government approval. The tax authority verifies compliance after the fact through audits and digital reporting.\n\nCountries using post-audit models:\n• Germany: Direct exchange via ZUGFeRD/XRechnung\n• Belgium: Peppol network between certified Access Points\n• Nordic countries: Peppol network\n• Austria: Direct exchange\n\nIn a post-audit model, compliance responsibility falls on the businesses themselves: they must ensure their invoices meet EN 16931 and country-specific requirements. Tax authorities access invoice data during scheduled audits (like Germany's GDPdU/Z3 access) or through periodic digital reporting.\n\nThe EU's ViDA framework is evolving toward a hybrid approach: domestic models vary (clearance or post-audit), but the 2030 cross-border mandate will include real-time digital reporting elements alongside structured e-invoicing.",
    relatedTerms: ["gobd", "peppol", "en-16931"],
    seeAlso: ["/blog/gobd-compliance-e-invoicing"],
  },
  {
    slug: "fec",
    term: "FEC (Fichier des Écritures Comptables)",
    shortDef: "France's mandatory structured accounting ledger export format — required for tax audits and integrated with the e-invoicing and e-reporting framework.",
    fullDef: "FEC (Fichier des Écritures Comptables) is France's mandatory structured accounting file format for tax audits. Every French business using computerized accounting must be able to produce a FEC file on demand by the DGFiP (Direction Générale des Finances Publiques).\n\nThe FEC contains all bookkeeping entries (journal entries) for a fiscal year in a standardized CSV or XML format with 18–23 mandatory fields including:\n• Journal code and label\n• Entry number and date\n• Account number and label\n• Debit and credit amounts\n• Reference documents (invoice numbers)\n\nWith France's e-invoicing reform, the FEC integrates with the broader digital tax infrastructure:\n• e-Invoices provide the source data for journal entries\n• e-Reporting covers transactions not subject to e-invoicing\n• FEC files provide the complete bookkeeping picture for audit purposes\n\nNormInvoice exports FEC-compatible structured accounting data for businesses operating in France, ensuring consistency between invoiced amounts and bookkeeping entries.",
    relatedTerms: ["factur-x", "e-reporting"],
    seeAlso: ["/blog/france-e-invoicing-ppf-2026"],
  },
];

export function getGlossaryTerm(slug: string): GlossaryTerm | undefined {
  return GLOSSARY_TERMS.find((t) => t.slug === slug);
}

export function getAllGlossarySlugs(): string[] {
  return GLOSSARY_TERMS.map((t) => t.slug);
}
