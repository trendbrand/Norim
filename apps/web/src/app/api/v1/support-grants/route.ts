import { NextRequest, NextResponse } from "next/server";
import {
  approveSupportGrant,
  getActiveGrantsForOrg,
  getPendingGrantsForOrg,
  revokeSupportGrant,
  getSupportCase,
} from "@/lib/db-store";
import { requireTenantAuth } from "@/lib/security";

export async function GET(req: NextRequest) {
  const access = await requireTenantAuth(req, { allowApiKey: false, allowedRoles: ["owner", "admin"] });
  if (!access.ok) return access.response;

  const pending = getPendingGrantsForOrg(access.ctx.orgId);
  const active = getActiveGrantsForOrg(access.ctx.orgId);

  const pendingWithCase = pending.map((g) => {
    const sc = getSupportCase(g.caseId);
    return { ...g, caseSubject: sc?.subject || "Unknown", caseSeverity: sc?.severity || "LOW" };
  });
  const activeWithCase = active.map((g) => {
    const sc = getSupportCase(g.caseId);
    return { ...g, caseSubject: sc?.subject || "Unknown", caseSeverity: sc?.severity || "LOW" };
  });

  return NextResponse.json({ pending: pendingWithCase, active: activeWithCase });
}

export async function POST(req: NextRequest) {
  const access = await requireTenantAuth(req, { allowApiKey: false, allowedRoles: ["owner", "admin"] });
  if (!access.ok) return access.response;

  const body = (await req.json()) as { action?: string; grantId?: string };

  if (body.action === "APPROVE" && body.grantId) {
    const ok = approveSupportGrant(body.grantId, access.ctx.actorEmail);
    if (!ok) return NextResponse.json({ error: "Grant not found or already approved" }, { status: 404 });
    return NextResponse.json({ ok: true });
  }

  if (body.action === "REVOKE" && body.grantId) {
    const ok = revokeSupportGrant(body.grantId, access.ctx.actorEmail);
    if (!ok) return NextResponse.json({ error: "Grant not found or already revoked" }, { status: 404 });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unknown action or missing grantId" }, { status: 400 });
}
