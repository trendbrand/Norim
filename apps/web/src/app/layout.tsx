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
    "GoBD",
    "DATEV export",
    "electronic invoicing EU",
    "e-invoicing Germany",
    "e-invoicing Belgium 2026",
    "e-invoicing France 2026",
    "facturation électronique",
    "facturation électronique France",
    "ViDA e-invoicing",
    "e-invoice validator",
    "e-invoice API",
    "e-rechnung kostenlos",
    "e-invoicing mandate Europe",
    "KSeF Poland",
    "SdI Italy",
    "e-invoicing SaaS",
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen flex flex-col font-sans bg-canvas text-navy-900 antialiased">
        <LocaleProvider>
          <SiteChrome footer={<PublicFooter />}>{children}</SiteChrome>
          <CookieConsent />
        </LocaleProvider>
      </body>
    </html>
  );
}
