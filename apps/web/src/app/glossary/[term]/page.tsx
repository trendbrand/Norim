import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGlossaryTerm, getAllGlossarySlugs, GLOSSARY_TERMS } from "@/lib/glossary-content";

interface Props {
  params: Promise<{ term: string }>;
}

export async function generateStaticParams() {
  return getAllGlossarySlugs().map((term) => ({ term }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { term: slug } = await params;
  const entry = getGlossaryTerm(slug);
  if (!entry) return {};
  return {
    title: `What Is ${entry.term}? — E-Invoicing Glossary`,
    description: entry.shortDef,
    alternates: { canonical: `/glossary/${slug}` },
    openGraph: {
      title: `${entry.term} — E-Invoicing Glossary | NormInvoice`,
      description: entry.shortDef,
    },
  };
}

export default async function GlossaryTermPage({ params }: Props) {
  const { term: slug } = await params;
  const entry = getGlossaryTerm(slug);
  if (!entry) notFound();

  const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "https://norminvoice.com";
  const definedTermJsonLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: entry.term,
    description: entry.shortDef,
    url: `${siteUrl}/glossary/${slug}`,
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      name: "NormInvoice E-Invoicing Glossary",
      url: `${siteUrl}/glossary`,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Glossary", item: `${siteUrl}/glossary` },
      { "@type": "ListItem", position: 3, name: entry.term, item: `${siteUrl}/glossary/${slug}` },
    ],
  };

  const relatedEntries = GLOSSARY_TERMS.filter((t) => entry.relatedTerms.includes(t.slug));

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <section className="border-b border-slate-200 bg-navy-900 text-white py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-navy-300">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-1.5">/</span>
            <Link href="/glossary" className="hover:text-white">Glossary</Link>
            <span className="mx-1.5">/</span>
            <span className="text-navy-100">{entry.term}</span>
          </nav>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            What Is {entry.term}?
          </h1>
          <p className="mt-3 text-base text-navy-200 leading-relaxed">{entry.shortDef}</p>
        </div>
      </section>

      <article className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-sm leading-relaxed text-slate-700 whitespace-pre-line">{entry.fullDef}</div>

          {relatedEntries.length > 0 && (
            <div className="mt-10">
              <h2 className="text-lg font-extrabold text-navy-900">Related Terms</h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {relatedEntries.map((rt) => (
                  <Link
                    key={rt.slug}
                    href={`/glossary/${rt.slug}`}
                    className="rounded-xl border border-slate-200 bg-canvas p-4 transition-all hover:border-accent-400 hover:bg-white"
                  >
                    <h3 className="text-sm font-extrabold text-navy-900">{rt.term}</h3>
                    <p className="mt-1 text-xs text-slate-600 line-clamp-2">{rt.shortDef}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {entry.seeAlso.length > 0 && (
            <div className="mt-8">
              <h2 className="text-lg font-extrabold text-navy-900">Further Reading</h2>
              <ul className="mt-3 space-y-2">
                {entry.seeAlso.map((link) => (
                  <li key={link}>
                    <Link href={link} className="text-sm font-semibold text-accent-700 hover:underline">
                      {link} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-12 rounded-2xl border border-accent-200 bg-accent-50 p-6 text-center">
            <h3 className="text-lg font-extrabold text-navy-900">Try NormInvoice Free</h3>
            <p className="mt-2 text-sm text-slate-600">
              Create, validate, and send {entry.term}-compliant e-invoices in one workspace.
            </p>
            <Link
              href="/login?mode=register"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-accent-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-accent-600"
            >
              Sign Up Free
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
