import { NextRequest, NextResponse } from "next/server";
import { listDataSubjectRequests, createDataSubjectRequest, updateDataSubjectRequestStatus } from "@/lib/db-store";
import { requireStaffAuth } from "@/lib/staff-auth";

export async function GET(req: NextRequest) {
  const access = await requireStaffAuth(req);
  if (!access.ok) return access.response;

  const status = new URL(req.url).searchParams.get("status") || undefined;
  return NextResponse.json({ requests: listDataSubjectRequests(status) });
}

export async function POST(req: NextRequest) {
  const access = await requireStaffAuth(req);
  if (!access.ok) return access.response;

  const body = (await req.json()) as {
    action?: string;
    orgId?: string;
    requestType?: "ACCESS" | "ERASURE" | "PORTABILITY" | "RECTIFICATION" | "RESTRICTION";
    dataSubjectEmail?: string;
    id?: string;
    status?: "PENDING" | "IN_PROGRESS" | "COMPLETED" | "REJECTED";
    notes?: string;
  };

  if (body.action === "CREATE") {
    if (!body.orgId || !body.requestType || !body.dataSubjectEmail) {
      return NextResponse.json({ error: "orgId, requestType and dataSubjectEmail are required" }, { status: 400 });
    }
    const dsr = createDataSubjectRequest(body.orgId, body.requestType, body.dataSubjectEmail, access.ctx.staffEmail);
    return NextResponse.json({ request: dsr }, { status: 201 });
  }

  if (body.action === "UPDATE_STATUS") {
    if (!body.id || !body.status) return NextResponse.json({ error: "id and status are required" }, { status: 400 });
    const ok = updateDataSubjectRequestStatus(body.id, body.status, body.notes || "", access.ctx.staffEmail);
    if (!ok) return NextResponse.json({ error: "Request not found" }, { status: 404 });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
