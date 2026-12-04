import { NextRequest, NextResponse } from "next/server";
import { createFeatureFlag, listFeatureFlags, toggleFeatureFlag, updateFeatureFlagRollout } from "@/lib/db-store";
import { requireStaffAuth } from "@/lib/staff-auth";

export async function GET(req: NextRequest) {
  const access = await requireStaffAuth(req);
  if (!access.ok) return access.response;

  return NextResponse.json({ flags: listFeatureFlags() });
}

export async function POST(req: NextRequest) {
  const access = await requireStaffAuth(req);
  if (!access.ok) return access.response;

  const body = (await req.json()) as {
    action?: string;
    flagKey?: string;
    description?: string;
    scopeType?: "GLOBAL" | "TENANT" | "PLAN" | "COUNTRY";
    scopeValue?: string;
    id?: string;
    enabled?: boolean;
    rolloutPercent?: number;
  };

  if (body.action === "CREATE") {
    if (!body.flagKey) return NextResponse.json({ error: "flagKey is required" }, { status: 400 });
    try {
      const flag = createFeatureFlag(body.flagKey, body.description || "", access.ctx.staffEmail, body.scopeType, body.scopeValue);
      return NextResponse.json({ flag }, { status: 201 });
    } catch {
      return NextResponse.json({ error: "Flag key already exists" }, { status: 409 });
    }
  }

  if (body.action === "TOGGLE") {
    if (!body.id || body.enabled === undefined) return NextResponse.json({ error: "id and enabled are required" }, { status: 400 });
    const ok = toggleFeatureFlag(body.id, body.enabled, access.ctx.staffEmail);
    if (!ok) return NextResponse.json({ error: "Flag not found" }, { status: 404 });
    return NextResponse.json({ ok: true });
  }

  if (body.action === "SET_ROLLOUT") {
    if (!body.id || body.rolloutPercent === undefined) return NextResponse.json({ error: "id and rolloutPercent are required" }, { status: 400 });
    const ok = updateFeatureFlagRollout(body.id, body.rolloutPercent, access.ctx.staffEmail);
    if (!ok) return NextResponse.json({ error: "Flag not found" }, { status: 404 });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
