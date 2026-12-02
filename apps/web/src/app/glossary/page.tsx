import type { Metadata } from "next";
import Link from "next/link";
import { GLOSSARY_TERMS } from "@/lib/glossary-content";

export const metadata: Metadata = {
  title: "E-Invoicing Glossary — ZUGFeRD, XRechnung, EN 16931, Peppol & More",
  description:
    "Definitions of key EU e-invoicing terms: ZUGFeRD, XRechnung, Factur-X, EN 16931, Peppol, GoBD, ViDA. Plain-language explanations for businesses navigating electronic invoicing compliance.",
  alternates: { canonical: "/glossary" },
  openGraph: {
    title: "E-Invoicing Glossary — Key Terms Explained",
    description: "Plain-language definitions of ZUGFeRD, XRechnung, Factur-X, EN 16931, Peppol, GoBD, ViDA, and other EU e-invoicing terms.",
  },
};

export default function GlossaryIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: "NormInvoice E-Invoicing Glossary",
    description: "Key EU e-invoicing terms and definitions.",
    url: `${process.env.NEXT_PUBLIC_APP_URL || "https://norminvoice.com"}/glossary`,
    hasDefinedTerm: GLOSSARY_TERMS.map((term) => ({
      "@type": "DefinedTerm",
      name: term.term,
      description: term.shortDef,
      url: `${process.env.NEXT_PUBLIC_APP_URL || "https://norminvoice.com"}/glossary/${term.slug}`,
    })),
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="border-b border-slate-200 bg-navy-900 text-white py-14 sm:py-18">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent-500/40 bg-navy-800/80 px-4 py-1.5 text-xs font-bold text-accent-300">
            Reference
          </span>
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
            E-Invoicing Glossary
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-navy-200">
            Plain-language definitions of the terms you encounter when dealing with European electronic invoicing standards and mandates.
          </p>
        </div>
      </section>

      <section className="bg-canvas py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-5">
            {GLOSSARY_TERMS.map((term) => (
              <Link
                key={term.slug}
                href={`/glossary/${term.slug}`}
                className="block rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-all hover:border-accent-400 hover:shadow-card-hover"
              >
                <h2 className="text-lg font-extrabold text-navy-900 hover:text-accent-600">
                  {term.term}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {term.shortDef}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {term.relatedTerms.map((rt) => (
                    <span key={rt} className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                      {rt}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
