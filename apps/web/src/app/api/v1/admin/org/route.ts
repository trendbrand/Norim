import { NextRequest, NextResponse } from "next/server";
import { getAdminOrgDetail } from "@/lib/db-store";
import { requireStaffAuth } from "@/lib/staff-auth";

// Super-Admin tenant drill-down: members (with 2FA/verify state), billing dates,
// and recent per-org webhook + audit activity. Read-only.
export async function GET(req: NextRequest) {
  const access = await requireStaffAuth(req);
  if (!access.ok) return access.response;

  const orgId = req.nextUrl.searchParams.get("orgId");
  if (!orgId) return NextResponse.json({ error: "orgId query parameter is required." }, { status: 400 });

  const detail = getAdminOrgDetail(orgId);
  if (!detail) return NextResponse.json({ error: "Organization not found." }, { status: 404 });

  return NextResponse.json(detail);
}
