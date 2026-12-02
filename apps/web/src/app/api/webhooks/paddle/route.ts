import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { safeErrorMessage } from "@/lib/api-error";
import { markOrgPastDue, updateSubscriptionForOrg } from "@/lib/db-store";
import { getPlanQuota, PAID_TIERS, type PlanTier } from "@/lib/plan-config";
import { isWebhookTimestampFresh, timingSafeHexEqual } from "@/lib/security";

function verifyPaddleSignature(rawBody: string, header: string | null, secret: string): {
  valid: boolean;
  reason?: string;
} {
  if (!header) return { valid: false, reason: "Missing Paddle-Signature header" };
  const parts: Record<string, string> = {};
  for (const s of header.split(";")) {
    const idx = s.indexOf("=");
    if (idx > 0) parts[s.slice(0, idx).trim()] = s.slice(idx + 1).trim();
  }
  if (!parts.ts || !parts.h1) return { valid: false, reason: "Malformed Paddle-Signature header" };
  if (!isWebhookTimestampFresh(parts.ts, 300)) {
    return { valid: false, reason: "Paddle webhook timestamp outside 5-minute replay tolerance" };
  }
  const expected = crypto.createHmac("sha256", secret).update(`${parts.ts}:${rawBody}`, "utf8").digest("hex");
  return timingSafeHexEqual(expected, parts.h1)
    ? { valid: true }
    : { valid: false, reason: "Paddle signature mismatch" };
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const secret = process.env.PADDLE_WEBHOOK_SECRET || "pdl_ntfset_norminvoice_default_verify";
    const check = verifyPaddleSignature(rawBody, req.headers.get("paddle-signature"), secret);
    if (!check.valid) {
      return NextResponse.json({ error: check.reason || "Invalid Paddle-Signature" }, { status: 401 });
    }

    const payload = JSON.parse(rawBody) as {
      event_type?: string;
      data?: { custom_data?: { plan_tier?: string; org_id?: string }; status?: string };
    };

    const orgId = payload.data?.custom_data?.org_id;
    if (!orgId) {
      return NextResponse.json(
        { error: "Missing custom_data.org_id in Paddle webhook payload" },
        { status: 400 }
      );
    }

    const rawTier = payload.data?.custom_data?.plan_tier?.toLowerCase() ?? "solo";
    const allTiers: PlanTier[] = ["free", "starter", ...PAID_TIERS];
    const tier: PlanTier = allTiers.includes(rawTier as PlanTier) ? (rawTier as PlanTier) : "solo";

    if (
      payload.event_type === "subscription.activated" ||
      payload.event_type === "subscription.updated" ||
      payload.event_type === "subscription.resumed"
    ) {
      updateSubscriptionForOrg(orgId, tier, getPlanQuota(tier));
    } else if (
      payload.event_type === "transaction.payment_failed" ||
      payload.event_type === "subscription.past_due"
    ) {
      markOrgPastDue(orgId);
    } else if (payload.event_type === "subscription.canceled") {
      updateSubscriptionForOrg(orgId, "free", getPlanQuota("free"));
    }

    return NextResponse.json({ received: true, orgId, eventType: payload.event_type ?? "unknown" });
  } catch (err) {
    return NextResponse.json(
      { error: safeErrorMessage(err, "Paddle webhook failed") },
      { status: 400 }
    );
  }
}
