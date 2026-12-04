import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Upload, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Free EN 16931 E-Invoice Validator — ZUGFeRD, XRechnung & Factur-X",
  description:
    "Validate your e-invoices against EN 16931, XRechnung 3.0.2, ZUGFeRD 2.3, and Factur-X 1.07 business rules — free, instant, zero-retention. Drag-and-drop XML or PDF and get a detailed compliance report.",
  alternates: { canonical: "/tools/en16931-validator" },
  openGraph: {
    title: "Free EN 16931 E-Invoice Validator — ZUGFeRD, XRechnung & Factur-X",
    description:
      "Validate e-invoices against 200+ EN 16931, CEN, and national business rules. Zero-retention, no account required.",
  },
};

const SUPPORTED_FORMATS = [
  {
    name: "XRechnung 3.0.2",
    description: "Germany's national CIUS including BR-DE rules. Mandatory for B2G and B2B from 2025–2028.",
    ruleCount: "~50 BR-DE rules",
  },
  {
    name: "ZUGFeRD 2.3",
    description: "CII-based hybrid PDF/A-3 format. Embeds structured XML inside a visual PDF.",
    ruleCount: "EN 16931 + profile rules",
  },
  {
    name: "Factur-X 1.07",
    description: "Franco-German hybrid format aligned with ZUGFeRD. Required for France's 2026 PPF reform.",
    ruleCount: "EN 16931 + FR rules",
  },
  {
    name: "Peppol BIS 3.0",
    description: "UBL-based format for pan-European Peppol network delivery. Mandatory in Belgium from 2026.",
    ruleCount: "PEPPOL + country rules",
  },
];

const VALIDATION_STEPS = [
  {
    title: "Schema validation",
    description: "Checks XML structure against UBL 2.1 or UN/CEFACT CII schema definitions.",
  },
  {
    title: "EN 16931 business rules",
    description: "Validates ~170 CEN business rules (BR-*) covering amounts, tax calculations, and mandatory fields.",
  },
  {
    title: "National CIUS rules",
    description: "Applies country-specific rules: BR-DE (Germany), BR-FR (France), BR-NL (Netherlands), and more.",
  },
  {
    title: "Peppol & profile rules",
    description: "Checks network-level rules for Peppol BIS, ZUGFeRD profiles (BASIC, EN16931, EXTENDED), and Factur-X profiles.",
  },
];

export default function EN16931ValidatorPage() {
  return (
    <div className="bg-canvas">
      <section className="bg-navy-900 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-accent-500/20 px-3 py-1 text-xs font-bold text-accent-300">
            Free Tool — No Account Required
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            EN 16931 E-Invoice Validator
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-navy-200">
            Validate your electronic invoices against 200+ business rules from EN 16931, XRechnung,
            ZUGFeRD, Factur-X, and Peppol — instantly, for free, with zero data retention.
            Drag and drop any UBL 2.1 XML, CII XML, or ZUGFeRD/Factur-X PDF.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/#validator"
              className="inline-flex items-center gap-2 rounded-xl bg-accent-500 px-6 py-3 text-sm font-bold text-white shadow-lg hover:bg-accent-600"
            >
              <Upload className="h-4 w-4" />
              Open Validator
            </Link>
            <Link
              href="/errors"
              className="inline-flex items-center gap-2 rounded-xl border border-navy-700 bg-navy-800 px-6 py-3 text-sm font-bold text-navy-100 hover:bg-navy-700"
            >
              Browse All Rules
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-extrabold text-navy-900">Supported Formats</h2>
          <p className="mt-2 text-sm text-slate-600">
            Upload any of these formats and get a detailed compliance report in seconds.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {SUPPORTED_FORMATS.map((fmt) => (
              <div
                key={fmt.name}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-mono text-sm font-bold text-navy-900">{fmt.name}</h3>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                    {fmt.ruleCount}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{fmt.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-extrabold text-navy-900">How Validation Works</h2>
          <p className="mt-2 text-sm text-slate-600">
            Every uploaded invoice goes through four validation layers before you see the result.
          </p>
          <ol className="mt-6 space-y-4">
            {VALIDATION_STEPS.map((step, idx) => (
              <li key={idx} className="flex items-start gap-4 rounded-xl border border-slate-200 bg-canvas p-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-500 text-xs font-bold text-white">
                  {idx + 1}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-navy-900">{step.title}</h3>
                  <p className="mt-1 text-xs text-slate-600">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-slate-200 py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-extrabold text-navy-900">Why Use NormInvoice&apos;s Validator?</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <ShieldCheck className="h-6 w-6 text-accent-500" />
              <h3 className="mt-3 text-sm font-bold text-navy-900">Zero Retention</h3>
              <p className="mt-1 text-xs text-slate-600">
                Your invoice data is validated in memory and discarded immediately. Nothing is stored, logged, or shared.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <Zap className="h-6 w-6 text-accent-500" />
              <h3 className="mt-3 text-sm font-bold text-navy-900">Instant Results</h3>
              <p className="mt-1 text-xs text-slate-600">
                Validation runs client-side plus server-side in under 2 seconds. No queue, no waiting.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <CheckCircle2 className="h-6 w-6 text-accent-500" />
              <h3 className="mt-3 text-sm font-bold text-navy-900">Actionable Errors</h3>
              <p className="mt-1 text-xs text-slate-600">
                Every rule violation links to a detailed explanation page with fix instructions in English, German, and French.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-extrabold text-navy-900">Frequently Asked Questions</h2>
          <dl className="mt-6 space-y-5">
            <div>
              <dt className="text-sm font-bold text-navy-900">What is EN 16931?</dt>
              <dd className="mt-1 text-xs leading-relaxed text-slate-700">
                EN 16931 is the European standard for the semantic data model of an electronic invoice.
                It defines the core business terms (BT-1 through BT-158) and business rules (BR-*) that
                every compliant e-invoice must satisfy. National formats like XRechnung, Factur-X, and
                Peppol BIS are built on top of EN 16931.
              </dd>
            </div>
            <div>
              <dt className="text-sm font-bold text-navy-900">Do I need an account to validate?</dt>
              <dd className="mt-1 text-xs leading-relaxed text-slate-700">
                No. The public validator is completely free, with no registration, no login, and no usage
                limits. For workspace features like batch validation, automated checks, and compliance
                dashboards, you can sign up for a free plan.
              </dd>
            </div>
            <div>
              <dt className="text-sm font-bold text-navy-900">Is my invoice data stored anywhere?</dt>
              <dd className="mt-1 text-xs leading-relaxed text-slate-700">
                No. The validator operates on a strict zero-retention policy. Your file is processed in
                memory and immediately discarded after validation. No copies are saved, cached, or logged.
              </dd>
            </div>
            <div>
              <dt className="text-sm font-bold text-navy-900">Which file types can I upload?</dt>
              <dd className="mt-1 text-xs leading-relaxed text-slate-700">
                You can upload UBL 2.1 XML files, UN/CEFACT CII XML files, and PDF/A-3 files with
                embedded ZUGFeRD or Factur-X XML. The validator automatically detects the format and
                applies the correct ruleset.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-navy-900 py-12">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-xl font-extrabold text-white">Ready to Validate?</h2>
          <p className="mt-2 text-sm text-navy-200">
            Drag and drop your e-invoice and get a full compliance report in seconds.
          </p>
          <Link
            href="/#validator"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent-500 px-8 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-accent-600"
          >
            <Upload className="h-4 w-4" />
            Open Free Validator
          </Link>
        </div>
      </section>
    </div>
  );
}
