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
];

export function getGlossaryTerm(slug: string): GlossaryTerm | undefined {
  return GLOSSARY_TERMS.find((t) => t.slug === slug);
}

export function getAllGlossarySlugs(): string[] {
  return GLOSSARY_TERMS.map((t) => t.slug);
}
