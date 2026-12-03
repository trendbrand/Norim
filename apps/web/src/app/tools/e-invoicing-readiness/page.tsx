import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "E-Invoicing Readiness Checker — Is Your Business Ready for EU Mandates?",
  description:
    "Free tool: check your e-invoicing readiness in 60 seconds. Answer 8 questions about your business to get a personalized compliance score and action plan for EU e-invoicing mandates.",
  alternates: { canonical: "/tools/e-invoicing-readiness" },
  openGraph: {
    title: "E-Invoicing Readiness Checker — Free Compliance Assessment",
    description:
      "Check your e-invoicing readiness in 60 seconds. Get a personalized compliance score and action plan for EU mandates.",
  },
};

const COUNTRIES = [
  { code: "DE", name: "Germany", mandate: "Receive: Jan 2025 (live). Issue: Jan 2027 (€800K+), Jan 2028 (all).", format: "ZUGFeRD 2.3 / XRechnung 3.0.2", urgency: "high" },
  { code: "FR", name: "France", mandate: "Large/ETI issue: Sep 2026. SME issue: Sep 2027. All receive: Sep 2026.", format: "Factur-X 1.07 (via PPF/PDP)", urgency: "high" },
  { code: "BE", name: "Belgium", mandate: "All B2B: Jan 2026 (live).", format: "Peppol BIS 3.0 (UBL)", urgency: "critical" },
  { code: "PL", name: "Poland", mandate: "Large: Feb 2026. All: Apr 2026. Micro: Jan 2027.", format: "FA(3) XML via KSeF", urgency: "critical" },
  { code: "IT", name: "Italy", mandate: "All B2B: Jan 2019 (live). Cross-border: Jul 2022 (live).", format: "FatturaPA via SDI", urgency: "critical" },
  { code: "ES", name: "Spain", mandate: "Large (€8M+): Oct 2027. All: 2028.", format: "Facturae / UBL + Verifactu", urgency: "medium" },
  { code: "RO", name: "Romania", mandate: "All B2B: Jan 2024 (live).", format: "CIUS-RO (UBL) via RO e-Factura", urgency: "critical" },
  { code: "HR", name: "Croatia", mandate: "B2B/B2G: Jan 2026 (live). Extended: 2027.", format: "EN 16931 UBL/CII", urgency: "high" },
  { code: "GR", name: "Greece", mandate: "B2B: Mar 2026 (live).", format: "myDATA XML", urgency: "high" },
  { code: "NL", name: "Netherlands", mandate: "B2G: live. B2B: voluntary (Peppol recommended).", format: "Peppol BIS 3.0 / SI-UBL", urgency: "low" },
  { code: "AT", name: "Austria", mandate: "B2G: live (e-Rechnung.gv.at). B2B: EN 16931 recommended.", format: "ebInterface / Peppol BIS 3.0", urgency: "low" },
  { code: "PT", name: "Portugal", mandate: "B2G: live. B2B SAF-T: live. Structured e-invoicing: TBD.", format: "CIUS-PT / SAF-T", urgency: "medium" },
];

const CHECKLIST = [
  { id: "structured", label: "We issue invoices in a structured electronic format (XML, not just PDF)", weight: 20 },
  { id: "en16931", label: "Our invoices comply with the EN 16931 European standard", weight: 15 },
  { id: "receive", label: "We can receive and process incoming structured e-invoices", weight: 15 },
  { id: "validate", label: "We validate invoices against business rules before sending", weight: 10 },
  { id: "archive", label: "We archive e-invoices electronically for 10+ years (not paper)", weight: 10 },
  { id: "vatid", label: "We include VAT IDs for both seller and buyer on every invoice", weight: 10 },
  { id: "multiformat", label: "We can generate invoices in multiple formats (ZUGFeRD, XRechnung, Peppol, etc.)", weight: 10 },
  { id: "integration", label: "Our invoicing connects to our ERP/accounting software", weight: 10 },
];

export default function ReadinessCheckerPage() {
  const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "https://norminvoice.com";

  const toolJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "E-Invoicing Readiness Checker",
    description: "Free tool to assess your business e-invoicing compliance readiness for EU mandates.",
    url: `${siteUrl}/tools/e-invoicing-readiness`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is e-invoicing mandatory in my country?",
        acceptedAnswer: { "@type": "Answer", text: "It depends on your country. As of December 2026, e-invoicing is mandatory for B2B in Italy (since 2019), Romania (since 2024), Belgium (since Jan 2026), Poland (since Apr 2026), Croatia (since Jan 2026), and Greece (since Mar 2026). Germany requires receiving e-invoices now, with issuing from 2027. France starts Sep 2026 for large companies. Spain follows in 2027." },
      },
      {
        "@type": "Question",
        name: "Is a PDF invoice the same as an e-invoice?",
        acceptedAnswer: { "@type": "Answer", text: "No. Under EU regulations, an e-invoice must be a structured electronic format (like XML) that allows automatic processing. A PDF sent by email is an electronic document but NOT an e-invoice. The exception is hybrid formats like ZUGFeRD/Factur-X, which embed structured XML inside a PDF/A-3b container." },
      },
      {
        "@type": "Question",
        name: "What is EN 16931?",
        acceptedAnswer: { "@type": "Answer", text: "EN 16931 is the European standard that defines the semantic data model for electronic invoices. It specifies approximately 160 business terms covering all invoice data. All EU e-invoicing mandates require EN 16931 compliance. The standard supports two XML syntaxes: UBL 2.1 (used by Peppol, XRechnung) and CII (used by ZUGFeRD, Factur-X)." },
      },
      {
        "@type": "Question",
        name: "How long must I keep electronic invoices?",
        acceptedAnswer: { "@type": "Answer", text: "Most EU countries require 10-year retention (Germany GoBD, France, Italy). Belgium requires 7 years. Poland requires 5 years from end of tax year. The invoices must be stored in their original electronic format — printing to paper does not satisfy the requirement." },
      },
    ],
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="border-b border-slate-200 bg-navy-900 text-white py-14 sm:py-18">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent-500/40 bg-navy-800/80 px-4 py-1.5 text-xs font-bold text-accent-300">
            Free Tool
          </span>
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
            E-Invoicing Readiness Checker
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-navy-200">
            Is your business ready for EU e-invoicing mandates? Review the checklist below and find your country&apos;s specific requirements.
          </p>
        </div>
      </section>

      <section className="bg-canvas py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-extrabold text-navy-900">Compliance Checklist</h2>
          <p className="mt-2 text-sm text-slate-600">
            Review each item. The more you can check off, the more ready you are for EU e-invoicing mandates.
          </p>
          <div className="mt-6 space-y-3">
            {CHECKLIST.map((item) => (
              <div key={item.id} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-slate-300 bg-slate-50 text-[10px] font-bold text-slate-400">
                  {item.weight}%
                </div>
                <div>
                  <p className="text-sm font-bold text-navy-900">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-500">
            Each item is weighted by its impact on compliance. Scoring 100% means your infrastructure is ready for all current EU mandates.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16 border-t border-slate-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-extrabold text-navy-900 text-center">E-Invoicing Mandates by Country</h2>
          <p className="mt-2 text-sm text-slate-600 text-center mx-auto max-w-2xl">
            Find your country below to see specific deadlines, required formats, and urgency level.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COUNTRIES.map((c) => (
              <Link
                key={c.code}
                href={`/countries/${c.name.toLowerCase()}`}
                className="rounded-2xl border border-slate-200 bg-canvas p-5 shadow-card transition-all hover:border-accent-400 hover:shadow-card-hover"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold text-navy-900">{c.name}</h3>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    c.urgency === "critical" ? "bg-red-100 text-red-700" :
                    c.urgency === "high" ? "bg-amber-100 text-amber-700" :
                    c.urgency === "medium" ? "bg-blue-100 text-blue-700" :
                    "bg-slate-100 text-slate-600"
                  }`}>
                    {c.urgency === "critical" ? "Live Now" : c.urgency === "high" ? "Imminent" : c.urgency === "medium" ? "2027" : "Voluntary"}
                  </span>
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-slate-600">{c.mandate}</p>
                <p className="mt-1.5 text-[10px] font-bold text-accent-700">Format: {c.format}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-canvas py-12 sm:py-16 border-t border-slate-200">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-extrabold text-navy-900">Frequently Asked Questions</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <h3 className="text-sm font-extrabold text-navy-900">Is e-invoicing mandatory in my country?</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                As of December 2026, e-invoicing is mandatory for B2B in Italy (since 2019), Romania (since 2024),
                Belgium (since January 2026), Poland (since April 2026), Croatia (since January 2026), and Greece (since March 2026).
                Germany requires receiving e-invoices now, with the issuing obligation starting January 2027.
                France starts September 2026 for large companies. Spain follows in 2027.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <h3 className="text-sm font-extrabold text-navy-900">Is a PDF invoice the same as an e-invoice?</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                No. Under EU regulations, an e-invoice must be a structured electronic format (like XML) that allows automatic
                processing. A PDF sent by email is an electronic document but NOT an e-invoice. The exception is hybrid formats
                like ZUGFeRD and Factur-X, which embed structured XML inside a PDF/A-3b container.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <h3 className="text-sm font-extrabold text-navy-900">What is EN 16931?</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                EN 16931 is the European standard for electronic invoice data models. It defines approximately 160 business terms
                covering all invoice data. All EU e-invoicing mandates require EN 16931 compliance. The standard supports two
                XML syntaxes: UBL 2.1 (used by Peppol, XRechnung) and CII (used by ZUGFeRD, Factur-X).
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <h3 className="text-sm font-extrabold text-navy-900">How long must I keep electronic invoices?</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Most EU countries require 10-year retention (Germany under GoBD, France, Italy). Belgium requires 7 years.
                Poland requires 5 years from the end of the tax year. Invoices must be stored in their original electronic
                format — printing to paper does not satisfy the archiving requirement.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl font-extrabold text-navy-900">Not Ready Yet? Start Free with NormInvoice</h2>
          <p className="mt-3 text-sm text-slate-600 mx-auto max-w-xl">
            NormInvoice generates EN 16931-compliant e-invoices in ZUGFeRD, XRechnung, Factur-X, and Peppol BIS 3.0 formats.
            Free plan available — no credit card required.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/login?mode=register"
              className="inline-flex items-center gap-2 rounded-xl bg-accent-500 px-6 py-3 text-sm font-bold text-white hover:bg-accent-600"
            >
              Sign Up Free
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-xl border border-accent-400 px-6 py-3 text-sm font-bold text-accent-700 hover:bg-accent-100"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
