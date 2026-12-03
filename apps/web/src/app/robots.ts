import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://norminvoice.com";
  const aiBotAllow = ["/", "/features", "/pricing", "/countries/", "/blog/", "/glossary/", "/faq", "/docs", "/tools/", "/errors/", "/solutions/", "/integrations", "/about", "/security", "/trust"];
  const aiBotDisallow = ["/api/", "/dashboard", "/invoices", "/settings", "/admin", "/login", "/onboarding"];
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
      { userAgent: "GPTBot", allow: aiBotAllow, disallow: aiBotDisallow },
      { userAgent: "ChatGPT-User", allow: aiBotAllow, disallow: aiBotDisallow },
      { userAgent: "Google-Extended", allow: aiBotAllow, disallow: aiBotDisallow },
      { userAgent: "PerplexityBot", allow: aiBotAllow, disallow: aiBotDisallow },
      { userAgent: "Claude-Web", allow: aiBotAllow, disallow: aiBotDisallow },
      { userAgent: "Anthropic-AI", allow: aiBotAllow, disallow: aiBotDisallow },
      { userAgent: "Bytespider", allow: aiBotAllow, disallow: aiBotDisallow },
      { userAgent: "YouBot", allow: aiBotAllow, disallow: aiBotDisallow },
      { userAgent: "Applebot-Extended", allow: aiBotAllow, disallow: aiBotDisallow },
      { userAgent: "cohere-ai", allow: aiBotAllow, disallow: aiBotDisallow },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
