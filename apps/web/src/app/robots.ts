import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://norminvoice.com";
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/features",
          "/pricing",
          "/countries/",
          "/solutions/",
          "/integrations",
          "/errors/",
          "/blog/",
          "/glossary/",
          "/tools/",
          "/faq",
          "/docs",
          "/about",
          "/contact",
          "/security",
          "/trust",
          "/partners",
          "/help",
        ],
        disallow: [
          "/api/",
          "/dashboard",
          "/invoices",
          "/inbox",
          "/payments",
          "/compliance",
          "/recurring",
          "/reports",
          "/automations",
          "/customers",
          "/catalog",
          "/accountant",
          "/batch",
          "/exports",
          "/settings",
          "/onboarding",
          "/admin",
          "/verify-email",
          "/reset-password",
          "/login",
        ],
      },
      {
        userAgent: "GPTBot",
        allow: ["/", "/features", "/pricing", "/countries/", "/blog/", "/glossary/", "/faq", "/docs", "/tools/", "/errors/"],
        disallow: ["/api/", "/dashboard", "/invoices", "/settings", "/admin"],
      },
      {
        userAgent: "ChatGPT-User",
        allow: ["/", "/features", "/pricing", "/countries/", "/blog/", "/glossary/", "/faq", "/docs", "/tools/", "/errors/"],
        disallow: ["/api/", "/dashboard", "/invoices", "/settings", "/admin"],
      },
      {
        userAgent: "PerplexityBot",
        allow: ["/", "/features", "/pricing", "/countries/", "/blog/", "/glossary/", "/faq", "/docs", "/tools/", "/errors/"],
        disallow: ["/api/", "/dashboard", "/invoices", "/settings", "/admin"],
      },
      {
        userAgent: "Claude-Web",
        allow: ["/", "/features", "/pricing", "/countries/", "/blog/", "/glossary/", "/faq", "/docs", "/tools/", "/errors/"],
        disallow: ["/api/", "/dashboard", "/invoices", "/settings", "/admin"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
