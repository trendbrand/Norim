import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPost, getAllBlogSlugs, BLOG_POSTS } from "@/lib/blog-content";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: post.metaTitle,
    description: post.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      title: post.metaTitle,
      description: post.description,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "https://norminvoice.com";
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: { "@type": "Organization", name: "NormInvoice", url: siteUrl },
    publisher: { "@type": "Organization", name: "NormInvoice", url: siteUrl },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${siteUrl}/blog/${slug}` },
    keywords: post.tags.join(", "),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${siteUrl}/blog/${slug}` },
    ],
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <section className="border-b border-slate-200 bg-navy-900 text-white py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-navy-300">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-1.5">/</span>
            <Link href="/blog" className="hover:text-white">Blog</Link>
            <span className="mx-1.5">/</span>
            <span className="text-navy-100">{post.title}</span>
          </nav>
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-accent-500/40 bg-navy-800/80 px-2.5 py-0.5 text-[10px] font-bold text-accent-300">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl leading-tight">
            {post.title}
          </h1>
          <p className="mt-3 text-sm text-navy-200 leading-relaxed">{post.description}</p>
          <div className="mt-4 flex items-center gap-4 text-xs text-navy-300">
            <time dateTime={post.updatedAt}>
              Updated {new Date(post.updatedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
            </time>
            <span>·</span>
            <span>{post.readingTime} read</span>
          </div>
        </div>
      </section>

      <article className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {post.sections.map((section, i) => (
            <section key={i} className={i > 0 ? "mt-10" : ""}>
              <h2 className="text-xl font-extrabold text-navy-900 tracking-tight">{section.heading}</h2>
              <div className="mt-3 text-sm leading-relaxed text-slate-700 whitespace-pre-line">{section.body}</div>
            </section>
          ))}

          {(() => {
            const related = BLOG_POSTS.filter(
              (p) => p.slug !== slug && p.tags.some((t) => post.tags.includes(t)),
            ).slice(0, 3);
            if (related.length === 0) return null;
            return (
              <div className="mt-12">
                <h2 className="text-lg font-extrabold text-navy-900">Related Articles</h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {related.map((rp) => (
                    <Link
                      key={rp.slug}
                      href={`/blog/${rp.slug}`}
                      className="rounded-xl border border-slate-200 bg-canvas p-4 transition-all hover:border-accent-400"
                    >
                      <h3 className="text-xs font-extrabold text-navy-900 leading-snug line-clamp-2">{rp.title}</h3>
                      <p className="mt-1.5 text-[10px] text-slate-500">{rp.readingTime} read</p>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })()}

          <div className="mt-10 flex flex-wrap gap-3 border-t border-slate-200 pt-6">
            <Link href="/tools/e-invoicing-readiness" className="text-xs font-bold text-accent-700 hover:underline">
              E-Invoicing Readiness Checker →
            </Link>
            <Link href="/glossary" className="text-xs font-bold text-accent-700 hover:underline">
              Glossary →
            </Link>
            <Link href="/countries" className="text-xs font-bold text-accent-700 hover:underline">
              Country Guides →
            </Link>
          </div>

          <div className="mt-10 rounded-2xl border border-accent-200 bg-accent-50 p-6 text-center">
            <h3 className="text-lg font-extrabold text-navy-900">Ready to Get Compliant?</h3>
            <p className="mt-2 text-sm text-slate-600">
              NormInvoice makes EU e-invoicing simple. Create, validate, and send compliant invoices in under 5 minutes.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/login?mode=register"
                className="inline-flex items-center gap-2 rounded-xl bg-accent-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-accent-600"
              >
                Sign Up Free
              </Link>
              <Link
                href="/login?mode=register&plan=trial"
                className="inline-flex items-center gap-2 rounded-xl border border-accent-400 px-5 py-2.5 text-sm font-bold text-accent-700 hover:bg-accent-100"
              >
                Start 15-Day Trial
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
