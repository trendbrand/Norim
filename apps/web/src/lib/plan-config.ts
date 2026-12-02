export interface PlanTierConfig {
  name: string;
  priceUsd: number;
  priceEur: number;
  annualUsd: number;
  annualEur: number;
  quota: number;
  paddlePriceId: string;
  paddlePriceIdAnnual: string;
  description: string;
}

export type PlanTier = "free" | "trial" | "starter" | "solo" | "business" | "agency";

export const PLAN_CONFIG: Record<PlanTier, PlanTierConfig> = {
  free: {
    name: "Free",
    priceUsd: 0,
    priceEur: 0,
    annualUsd: 0,
    annualEur: 0,
    quota: 5,
    paddlePriceId: "",
    paddlePriceIdAnnual: "",
    description: "Ongoing free tier with core validation and up to 5 finalized e-invoices per month.",
  },
  trial: {
    name: "15-Day Free Trial",
    priceUsd: 0,
    priceEur: 0,
    annualUsd: 0,
    annualEur: 0,
    quota: 15,
    paddlePriceId: "",
    paddlePriceIdAnnual: "",
    description: "15-day full-feature evaluation with no credit card required.",
  },
  starter: {
    name: "Starter",
    priceUsd: 12,
    priceEur: 12,
    annualUsd: 120,
    annualEur: 120,
    quota: 40,
    paddlePriceId: process.env.PADDLE_PRICE_STARTER || "pri_norminvoice_starter_12eur",
    paddlePriceIdAnnual: process.env.PADDLE_PRICE_STARTER_ANNUAL || "pri_norminvoice_starter_120eur_yr",
    description: "Entry plan for freelancers & Kleinunternehmer: 40 invoices/mo, validation, supplier inbox & SEPA pay links.",
  },
  solo: {
    name: "Solo",
    priceUsd: 29,
    priceEur: 29,
    annualUsd: 290,
    annualEur: 290,
    quota: 150,
    paddlePriceId: process.env.PADDLE_PRICE_SOLO || "pri_norminvoice_solo_29eur",
    paddlePriceIdAnnual: process.env.PADDLE_PRICE_SOLO_ANNUAL || "pri_norminvoice_solo_290eur_yr",
    description: "Main individual & small-business plan: 150 invoices/mo, validation, recurring, automations & exports.",
  },
  business: {
    name: "Business",
    priceUsd: 49,
    priceEur: 49,
    annualUsd: 490,
    annualEur: 490,
    quota: 500,
    paddlePriceId: process.env.PADDLE_PRICE_BUSINESS || "pri_norminvoice_business_49usd",
    paddlePriceIdAnnual: process.env.PADDLE_PRICE_BUSINESS_ANNUAL || "pri_norminvoice_business_490usd_yr",
    description: "Growing finance teams: 500 invoices/mo, Stripe & WooCommerce webhooks, approvals & GoBD archive.",
  },
  agency: {
    name: "Agency & API",
    priceUsd: 129,
    priceEur: 129,
    annualUsd: 1290,
    annualEur: 1290,
    quota: 2500,
    paddlePriceId: process.env.PADDLE_PRICE_AGENCY || "pri_norminvoice_agency_129usd",
    paddlePriceIdAnnual: process.env.PADDLE_PRICE_AGENCY_ANNUAL || "pri_norminvoice_agency_1290usd_yr",
    description: "Multi-client teams, accounting practices & high-throughput API workloads (2,500 invoices/mo).",
  },
};

export const PAID_TIERS = ["starter", "solo", "business", "agency"] as const;

export function getPlanQuota(tier: string): number {
  const config = PLAN_CONFIG[tier as PlanTier];
  return config ? config.quota : PLAN_CONFIG.free.quota;
}
