import { NextRequest, NextResponse } from "next/server";
import { getProcessingHealthOverview, retryFailedJob } from "@/lib/db-store";
import { requireStaffAuth } from "@/lib/staff-auth";

export async function GET(req: NextRequest) {
  const access = await requireStaffAuth(req);
  if (!access.ok) return access.response;

  return NextResponse.json(getProcessingHealthOverview());
}

export async function POST(req: NextRequest) {
  const access = await requireStaffAuth(req);
  if (!access.ok) return access.response;

  const body = (await req.json()) as { action?: string; jobId?: string };

  if (body.action === "RETRY") {
    if (!body.jobId) return NextResponse.json({ error: "jobId is required" }, { status: 400 });
    const ok = retryFailedJob(body.jobId, access.ctx.staffEmail);
    if (!ok) return NextResponse.json({ error: "Job not found or not failed" }, { status: 404 });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
