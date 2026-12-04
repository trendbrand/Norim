import { NextRequest, NextResponse } from "next/server";
import { listPartnerIntegrations, createPartnerIntegration, updatePartnerStatus } from "@/lib/db-store";
import { requireStaffAuth } from "@/lib/staff-auth";

export async function GET(req: NextRequest) {
  const access = await requireStaffAuth(req);
  if (!access.ok) return access.response;

  const status = new URL(req.url).searchParams.get("status") || undefined;
  return NextResponse.json({ partners: listPartnerIntegrations(status) });
}

export async function POST(req: NextRequest) {
  const access = await requireStaffAuth(req);
  if (!access.ok) return access.response;

  const body = (await req.json()) as {
    action?: string;
    name?: string;
    type?: "ACCOUNTING" | "ERP" | "TAX" | "MARKETPLACE" | "BANKING" | "LOGISTICS";
    description?: string;
    apiEndpoint?: string;
    contactEmail?: string;
    id?: string;
    status?: "ACTIVE" | "BETA" | "PLANNED" | "DEPRECATED";
  };

  if (body.action === "CREATE") {
    if (!body.name || !body.type) return NextResponse.json({ error: "name and type are required" }, { status: 400 });
    const partner = createPartnerIntegration(body.name, body.type, body.description || "", body.apiEndpoint || "", body.contactEmail || "", access.ctx.staffEmail);
    return NextResponse.json({ partner }, { status: 201 });
  }

  if (body.action === "UPDATE_STATUS") {
    if (!body.id || !body.status) return NextResponse.json({ error: "id and status are required" }, { status: 400 });
    const ok = updatePartnerStatus(body.id, body.status, access.ctx.staffEmail);
    if (!ok) return NextResponse.json({ error: "Partner not found" }, { status: 404 });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
