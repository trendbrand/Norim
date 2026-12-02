import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blog-content";

export const metadata: Metadata = {
  title: "E-Invoicing Blog — EU Compliance Guides, Format Comparisons & Mandate Updates",
  description:
    "Expert guides on EU e-invoicing mandates, ZUGFeRD vs XRechnung comparisons, EN 16931 compliance, Peppol network setup, GoBD archiving, and country-specific requirements for Germany, France, Belgium, and more.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "NormInvoice Blog — EU E-Invoicing Guides & Compliance Updates",
    description: "Expert guides on EU e-invoicing mandates, formats, and compliance for Germany, France, Belgium, and 10+ European countries.",
  },
};

export default function BlogIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "NormInvoice E-Invoicing Blog",
    description: "Expert guides on EU e-invoicing compliance, formats, and mandates.",
    url: `${process.env.NEXT_PUBLIC_APP_URL || "https://norminvoice.com"}/blog`,
    blogPost: BLOG_POSTS.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      url: `${process.env.NEXT_PUBLIC_APP_URL || "https://norminvoice.com"}/blog/${post.slug}`,
    })),
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="border-b border-slate-200 bg-navy-900 text-white py-14 sm:py-18">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent-500/40 bg-navy-800/80 px-4 py-1.5 text-xs font-bold text-accent-300">
            Knowledge Base
          </span>
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
            EU E-Invoicing Blog
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-navy-200">
            Expert guides on e-invoicing mandates, format comparisons, compliance requirements, and best practices for businesses across Europe.
          </p>
        </div>
      </section>

      <section className="bg-canvas py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-all hover:border-accent-400 hover:shadow-card-hover"
              >
                <div className="flex flex-wrap gap-2 mb-3">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="rounded-full bg-navy-100 px-2.5 py-0.5 text-[10px] font-bold text-navy-700">
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="text-base font-extrabold text-navy-900 group-hover:text-accent-600 leading-snug">
                  {post.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-3">
                  {post.description}
                </p>
                <div className="mt-4 flex items-center gap-3 text-[11px] text-slate-500">
                  <time dateTime={post.updatedAt}>{new Date(post.updatedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</time>
                  <span>·</span>
                  <span>{post.readingTime} read</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
