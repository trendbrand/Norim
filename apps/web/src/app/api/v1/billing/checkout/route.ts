import { NextRequest, NextResponse } from "next/server";
import {
  appendOrgAuditEvent,
  cancelSubscriptionRenewalForOrg,
  getSubscriptionForOrg,
  updateSubscriptionForOrg,
} from "@/lib/db-store";
import { PLAN_CONFIG, type PlanTier } from "@/lib/plan-config";
import { getOrgMonthlyQuotaStatus } from "@/lib/quota";
import { requireTenantAuth } from "@/lib/security";

export async function GET(req: NextRequest) {
  const access = await requireTenantAuth(req);
  if (!access.ok) return access.response;

  const subscription = getSubscriptionForOrg(access.ctx.orgId);
  const quota = getOrgMonthlyQuotaStatus(access.ctx.orgId);

  return NextResponse.json({
    activePlan: {
      tier: subscription.planTier,
      monthlyQuota: subscription.monthlyQuota,
      status: subscription.status,
      currency: subscription.currency,
      trialActive: subscription.trialActive,
      trialDaysRemaining: subscription.trialDaysRemaining,
      trialStartedAt: subscription.trialStartedAt,
      trialEndsAt: subscription.trialEndsAt,
      cancelAtPeriodEnd: subscription.cancelAtPeriodEnd,
      usedThisMonth: quota.usedThisMonth,
      remaining: quota.remaining,
    },
    paddleEnv: process.env.NEXT_PUBLIC_PADDLE_ENV || "sandbox",
    paddleConfigured: Boolean(process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN),
    plans: PLAN_CONFIG,
  });
}

export async function POST(req: NextRequest) {
  const access = await requireTenantAuth(req, { allowApiKey: false, allowedRoles: ["owner", "admin"] });
  if (!access.ok) return access.response;

  const body = (await req.json()) as { planTier?: string; action?: "upgrade" | "cancel"; billingCycle?: "monthly" | "annual" };
  const cycle: "monthly" | "annual" = body.billingCycle === "annual" ? "annual" : "monthly";

  if (body.action === "cancel") {
    const updated = cancelSubscriptionRenewalForOrg(access.ctx.orgId, access.ctx.actorEmail);
    return NextResponse.json({
      cancelled: true,
      activePlan: updated,
      message: "Auto-renewal cancelled. Your current plan access remains active through the end of the current period.",
    });
  }

  const tier = (body.planTier?.toLowerCase() ?? "solo") as PlanTier;
  const cfg = PLAN_CONFIG[tier];
  if (!cfg) {
    return NextResponse.json({ error: "Unknown plan tier" }, { status: 400 });
  }

  if (process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN && tier !== "free" && tier !== "trial") {
    return NextResponse.json({
      mode: "paddle_overlay",
      priceId: cycle === "annual" ? cfg.paddlePriceIdAnnual : cfg.paddlePriceId,
      billingCycle: cycle,
      environment: process.env.NEXT_PUBLIC_PADDLE_ENV || "sandbox",
      customData: { plan_tier: tier, billing_cycle: cycle, org_id: access.ctx.orgId },
    });
  }

  const updated = updateSubscriptionForOrg(access.ctx.orgId, tier, cfg.quota);
  appendOrgAuditEvent(access.ctx.orgId, null, "BILLING", "SUBSCRIPTION_PLAN_CHANGED", access.ctx.actorEmail, {
    planTier: tier,
    billingCycle: cycle,
    monthlyQuota: cfg.quota,
    priceUsd: cycle === "annual" ? cfg.annualUsd : cfg.priceUsd,
  });

  const priceLabel = cycle === "annual" ? `€${cfg.annualEur}/year` : `€${cfg.priceEur}/month`;
  return NextResponse.json({
    mode: "sandbox_activated",
    activePlan: updated,
    message: `Plan switched to ${cfg.name.toUpperCase()} (${priceLabel} · ${cfg.quota} invoices/mo).`,
  });
}

export async function DELETE(req: NextRequest) {
  const access = await requireTenantAuth(req, { allowApiKey: false, allowedRoles: ["owner", "admin"] });
  if (!access.ok) return access.response;

  const updated = cancelSubscriptionRenewalForOrg(access.ctx.orgId, access.ctx.actorEmail);
  return NextResponse.json({
    cancelled: true,
    activePlan: updated,
    message: "Subscription renewal cancelled and recorded in the workspace audit trail.",
  });
}
