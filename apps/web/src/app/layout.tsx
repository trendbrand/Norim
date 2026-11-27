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

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://norminvoice.eu"),
  title: "E-Invoicing Software for the EU — XRechnung, ZUGFeRD & Factur-X | NormInvoice",
  description:
    "Issue, validate, send and receive EU-compliant electronic invoices — XRechnung 3.0.2, ZUGFeRD 2.3, Factur-X 1.07 and Peppol BIS 3.0 (EN 16931) — in one secure workspace. Built for Germany's 2025–2027 e-invoicing mandate and France's 2026 reform. Free plan + 15-day trial.",
  keywords: [
    "e-invoicing software",
    "e-rechnung software",
    "XRechnung",
    "ZUGFeRD",
    "Factur-X",
    "EN 16931",
    "Peppol BIS 3.0",
    "GoBD",
    "DATEV export",
    "electronic invoicing EU",
    "e-invoicing Germany",
    "facturation électronique France",
    "ViDA e-invoicing",
    "e-invoice validator",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "NormInvoice",
    title: "EU E-Invoicing Software — XRechnung, ZUGFeRD, Factur-X & Peppol",
    description:
      "Free zero-retention ZUGFeRD, Factur-X & XRechnung validator plus a complete EN 16931 e-invoicing workspace. Ready for Germany 2025–2027 and France 2026. 15-day free trial.",
  },
  twitter: {
    card: "summary_large_image",
    title: "EU E-Invoicing Software — XRechnung, ZUGFeRD & Factur-X",
    description:
      "Create, validate, send and manage compliant European e-invoices (EN 16931). Free plan and 15-day free trial.",
  },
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
