import { NextRequest, NextResponse } from "next/server";
import { getDeveloperEcosystemOverview } from "@/lib/db-store";
import { requireStaffAuth } from "@/lib/staff-auth";

export async function GET(req: NextRequest) {
  const access = await requireStaffAuth(req);
  if (!access.ok) return access.response;

  return NextResponse.json(getDeveloperEcosystemOverview());
}
