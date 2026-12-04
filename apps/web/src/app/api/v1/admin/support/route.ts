import { NextRequest, NextResponse } from "next/server";
import {
  createSupportCase,
  getSupportCase,
  listSupportCases,
  listSupportGrants,
  requestSupportGrant,
  revokeSupportGrant,
  updateSupportCaseStatus,
} from "@/lib/db-store";
import { requireStaffAuth } from "@/lib/staff-auth";

export async function GET(req: NextRequest) {
  const access = await requireStaffAuth(req);
  if (!access.ok) return access.response;

  const url = new URL(req.url);
  const caseId = url.searchParams.get("caseId");

  if (caseId) {
    const sc = getSupportCase(caseId);
    if (!sc) return NextResponse.json({ error: "Case not found" }, { status: 404 });
    const grants = listSupportGrants({ caseId });
    return NextResponse.json({ case: sc, grants });
  }

  const orgId = url.searchParams.get("orgId") || undefined;
  const status = url.searchParams.get("status") || undefined;
  const cases = listSupportCases({ staffEmail: access.ctx.staffEmail, orgId, status });
  return NextResponse.json({ cases });
}

export async function POST(req: NextRequest) {
  const access = await requireStaffAuth(req);
  if (!access.ok) return access.response;

  const body = (await req.json()) as {
    action?: string;
    orgId?: string;
    subject?: string;
    severity?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
    notes?: string;
    caseId?: string;
    status?: string;
    purpose?: string;
    scope?: "READ_ONLY" | "READ_EXPORT";
    durationMinutes?: number;
    grantId?: string;
  };

  if (body.action === "CREATE_CASE") {
    if (!body.orgId || !body.subject) {
      return NextResponse.json({ error: "orgId and subject are required" }, { status: 400 });
    }
    const sc = createSupportCase(body.orgId, access.ctx.staffEmail, body.subject, body.severity, body.notes);
    return NextResponse.json({ case: sc }, { status: 201 });
  }

  if (body.action === "UPDATE_STATUS") {
    if (!body.caseId || !body.status) {
      return NextResponse.json({ error: "caseId and status are required" }, { status: 400 });
    }
    const ok = updateSupportCaseStatus(
      body.caseId,
      body.status as "OPEN" | "IN_PROGRESS" | "WAITING_ON_TENANT" | "RESOLVED" | "CLOSED",
      access.ctx.staffEmail
    );
    if (!ok) return NextResponse.json({ error: "Case not found or unchanged" }, { status: 404 });
    return NextResponse.json({ ok: true });
  }

  if (body.action === "REQUEST_GRANT") {
    if (!body.caseId || !body.purpose) {
      return NextResponse.json({ error: "caseId and purpose are required" }, { status: 400 });
    }
    const sc = getSupportCase(body.caseId);
    if (!sc) return NextResponse.json({ error: "Case not found" }, { status: 404 });
    const grant = requestSupportGrant(
      body.caseId,
      sc.orgId,
      access.ctx.staffEmail,
      body.purpose,
      body.scope,
      body.durationMinutes
    );
    return NextResponse.json({ grant }, { status: 201 });
  }

  if (body.action === "REVOKE_GRANT") {
    if (!body.grantId) {
      return NextResponse.json({ error: "grantId is required" }, { status: 400 });
    }
    const ok = revokeSupportGrant(body.grantId, access.ctx.staffEmail);
    if (!ok) return NextResponse.json({ error: "Grant not found or already revoked" }, { status: 404 });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
