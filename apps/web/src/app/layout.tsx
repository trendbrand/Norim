import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LocaleProvider } from "@/components/LocaleProvider";
import { SiteChrome } from "@/components/SiteChrome";
import { PublicFooter } from "@/components/PublicFooter";
import { CookieConsent } from "@/components/CookieConsent";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://norminvoice.com";

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: "E-Invoicing Software for the EU — XRechnung, ZUGFeRD & Factur-X | NormInvoice",
    template: "%s | NormInvoice — EU E-Invoicing",
  },
  description:
    "Issue, validate, send and receive EU-compliant electronic invoices — XRechnung 3.0.2, ZUGFeRD 2.3, Factur-X 1.07 and Peppol BIS 3.0 (EN 16931) — in one secure workspace. Built for Germany's 2025–2028 e-invoicing mandate, France's 2026 PPF reform, and Belgium's 2026 Peppol B2B mandate. Free plan + 15-day trial.",
  keywords: [
    "e-invoicing software",
    "e-rechnung software",
    "e-rechnung pflicht",
    "e-rechnung erstellen",
    "XRechnung",
    "XRechnung erstellen",
    "XRechnung validator",
    "ZUGFeRD",
    "ZUGFeRD erstellen",
    "ZUGFeRD validator",
    "ZUGFeRD 2.3",
    "Factur-X",
    "Factur-X 1.07",
    "EN 16931",
    "Peppol BIS 3.0",
    "Peppol e-invoicing",
    "Peppol access point",
    "GoBD",
    "DATEV export",
    "electronic invoicing EU",
    "e-invoicing Germany",
    "e-invoicing Belgium 2026",
    "e-invoicing France 2026",
    "e-invoicing Spain 2027",
    "e-invoicing Poland KSeF",
    "e-invoicing Italy SDI",
    "e-invoicing Romania",
    "e-invoicing Croatia",
    "e-invoicing Greece myDATA",
    "facturation électronique",
    "facturation électronique France",
    "ViDA e-invoicing",
    "e-invoice validator",
    "e-invoice API",
    "e-rechnung kostenlos",
    "e-invoicing mandate Europe",
    "e-invoicing mandate 2026",
    "e-invoicing small business",
    "e-invoicing freelancer",
    "e-invoicing for SME",
    "e-invoicing vs PDF",
    "CII XML",
    "UBL 2.1",
    "cross-border e-invoicing",
    "e-invoicing penalties",
    "e-invoicing archiving",
    "e-invoicing readiness",
    "Verifactu Spain",
    "Facturae",
    "FatturaPA",
    "RO e-Factura",
    "CIUS-RO",
    "KSeF Poland",
    "SdI Italy",
    "e-invoicing SaaS",
    "best e-invoicing software",
    "e-invoicing comparison",
    "how to create e-invoice",
  ],
  alternates: {
    canonical: "/",
    languages: {
      "en": appUrl,
      "de": appUrl,
      "fr": appUrl,
      "x-default": appUrl,
    },
  },
  openGraph: {
    type: "website",
    siteName: "NormInvoice",
    locale: "en_US",
    alternateLocale: ["de_DE", "fr_FR"],
    title: "EU E-Invoicing Software — XRechnung, ZUGFeRD, Factur-X & Peppol",
    description:
      "Free zero-retention ZUGFeRD, Factur-X & XRechnung validator plus a complete EN 16931 e-invoicing workspace. Ready for Germany 2025–2028, France 2026, Belgium 2026. 15-day free trial.",
  },
  twitter: {
    card: "summary_large_image",
    title: "EU E-Invoicing Software — XRechnung, ZUGFeRD & Factur-X",
    description:
      "Create, validate, send and manage compliant European e-invoices (EN 16931). Free plan and 15-day free trial.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {},
  category: "business",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NormInvoice",
  url: appUrl,
  logo: `${appUrl}/icon.svg`,
  description: "EU e-invoicing software for XRechnung, ZUGFeRD, Factur-X, and Peppol BIS 3.0. EN 16931 compliant.",
  sameAs: [],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    availableLanguage: ["English", "German", "French"],
  },
};

const webSiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "NormInvoice",
  url: appUrl,
  description: "EU e-invoicing software — create, validate, send and archive EN 16931-compliant electronic invoices.",
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${appUrl}/blog?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
};

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "NormInvoice",
  url: appUrl,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: "Create, validate, send and archive EU-compliant e-invoices in ZUGFeRD, XRechnung, Factur-X, and Peppol BIS 3.0 formats.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "EUR",
    description: "Free plan available. 15-day free trial for professional features.",
  },
  featureList: "EN 16931 validation, ZUGFeRD 2.3, XRechnung 3.0.2, Factur-X 1.07, Peppol BIS 3.0, GoBD archiving, DATEV export, Stripe integration, WooCommerce integration",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="alternate" type="text/plain" href={`${appUrl}/llms.txt`} title="LLM-readable site description" />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-canvas text-navy-900 antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }} />
        <LocaleProvider>
          <SiteChrome footer={<PublicFooter />}>{children}</SiteChrome>
          <CookieConsent />
        </LocaleProvider>
      </body>
    </html>
  );
}
