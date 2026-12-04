import { NextRequest, NextResponse } from "next/server";
import { getPlatformBillingOverview, adminChangePlan } from "@/lib/db-store";
import { requireStaffAuth } from "@/lib/staff-auth";

export async function GET(req: NextRequest) {
  const access = await requireStaffAuth(req);
  if (!access.ok) return access.response;

  return NextResponse.json(getPlatformBillingOverview());
}

export async function POST(req: NextRequest) {
  const access = await requireStaffAuth(req);
  if (!access.ok) return access.response;

  const body = (await req.json()) as { action?: string; orgId?: string; planTier?: string };

  if (body.action === "CHANGE_PLAN") {
    if (!body.orgId || !body.planTier) return NextResponse.json({ error: "orgId and planTier are required" }, { status: 400 });
    const ok = adminChangePlan(body.orgId, body.planTier, access.ctx.staffEmail);
    if (!ok) return NextResponse.json({ error: "Subscription not found" }, { status: 404 });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
