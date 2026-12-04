import { NextRequest, NextResponse } from "next/server";
import { createIncident, listIncidents, updateIncidentStatus } from "@/lib/db-store";
import { requireStaffAuth } from "@/lib/staff-auth";

export async function GET(req: NextRequest) {
  const access = await requireStaffAuth(req);
  if (!access.ok) return access.response;

  const status = new URL(req.url).searchParams.get("status") || undefined;
  return NextResponse.json({ incidents: listIncidents(status) });
}

export async function POST(req: NextRequest) {
  const access = await requireStaffAuth(req);
  if (!access.ok) return access.response;

  const body = (await req.json()) as {
    action?: string;
    title?: string;
    severity?: "SEV1" | "SEV2" | "SEV3" | "SEV4";
    description?: string;
    affectedRoutes?: string;
    id?: string;
    status?: string;
    resolution?: string;
  };

  if (body.action === "CREATE") {
    if (!body.title || !body.severity) {
      return NextResponse.json({ error: "title and severity are required" }, { status: 400 });
    }
    const inc = createIncident(body.title, body.severity, access.ctx.staffEmail, body.description || "", body.affectedRoutes);
    return NextResponse.json({ incident: inc }, { status: 201 });
  }

  if (body.action === "UPDATE_STATUS") {
    if (!body.id || !body.status) {
      return NextResponse.json({ error: "id and status are required" }, { status: 400 });
    }
    const ok = updateIncidentStatus(body.id, body.status as any, access.ctx.staffEmail, body.resolution);
    if (!ok) return NextResponse.json({ error: "Incident not found" }, { status: 404 });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
