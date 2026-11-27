import { NextRequest, NextResponse } from "next/server";
import {
  adminExtendTrial,
  adminForceVerifyEmail,
  adminGrantGrace,
  adminResetUserTotp,
  adminSetOrgStatus,
  appendOrgAuditEvent,
  getPlatformAdminOverview,
  recordPlatformAdminAudit,
  updateContactInquiryStatus,
  updateSubscriptionForOrg,
} from "@/lib/db-store";
import { requireStaffAuth } from "@/lib/staff-auth";

const DEFAULT_QUOTAS: Record<"free" | "trial" | "solo" | "business" | "agency", number> = {
  free: 5,
  trial: 15,
  solo: 150,
  business: 500,
  agency: 2500,
};

export async function GET(req: NextRequest) {
  const access = await requireStaffAuth(req);
  if (!access.ok) return access.response;

  return NextResponse.json(getPlatformAdminOverview());
}

export async function PATCH(req: NextRequest) {
  const access = await requireStaffAuth(req);
  if (!access.ok) return access.response;

  try {
    const body = (await req.json()) as {
      orgId?: string;
      userId?: string;
      days?: number;
      inquiryId?: string;
      inquiryStatus?: "OPEN" | "IN_REVIEW" | "RESOLVED";
      action?:
        | "PLAN_OVERRIDE"
        | "SUSPEND"
        | "REACTIVATE"
        | "UPDATE_INQUIRY"
        | "EXTEND_TRIAL"
        | "GRANT_GRACE"
        | "RESET_2FA"
        | "FORCE_VERIFY";
      planTier?: "free" | "trial" | "solo" | "business" | "agency";
      monthlyQuota?: number;
      reason?: string;
    };

    if (body.action === "UPDATE_INQUIRY") {
      if (!body.inquiryId || !body.inquiryStatus) {
        return NextResponse.json({ error: "inquiryId and inquiryStatus are required." }, { status: 400 });
      }
      const ok = updateContactInquiryStatus(body.inquiryId, body.inquiryStatus, access.ctx.staffEmail);
      if (!ok) return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
      return NextResponse.json({ updated: true, inquiryStatus: body.inquiryStatus });
    }

    // User-level support actions (require a userId, not an orgId).
    if (body.action === "RESET_2FA" || body.action === "FORCE_VERIFY") {
      if (!body.userId) {
        return NextResponse.json({ error: "userId is required for this action." }, { status: 400 });
      }
      const res =
        body.action === "RESET_2FA"
          ? adminResetUserTotp(body.userId, access.ctx.staffEmail)
          : adminForceVerifyEmail(body.userId, access.ctx.staffEmail);
      if (!res.ok) return NextResponse.json({ error: "User not found." }, { status: 404 });
      return NextResponse.json({ updated: true, email: res.email });
    }

    if (!body.orgId) {
      return NextResponse.json({ error: "orgId is required." }, { status: 400 });
    }

    if (body.action === "EXTEND_TRIAL" || body.action === "GRANT_GRACE") {
      const days = typeof body.days === "number" && body.days > 0 ? body.days : body.action === "GRANT_GRACE" ? 5 : 15;
      const ok =
        body.action === "EXTEND_TRIAL"
          ? adminExtendTrial(body.orgId, days, access.ctx.staffEmail)
          : adminGrantGrace(body.orgId, days, access.ctx.staffEmail);
      if (!ok) return NextResponse.json({ error: "Organization subscription not found." }, { status: 404 });
      return NextResponse.json({ updated: true, days });
    }

    if (body.action === "SUSPEND" || body.action === "REACTIVATE") {
      if (!body.reason?.trim() || body.reason.trim().length < 5) {
        return NextResponse.json(
          { error: "A mandatory reason code (min 5 characters) is required for tenant status changes." },
          { status: 400 }
        );
      }
      const ok = adminSetOrgStatus(
        body.orgId,
        body.action === "SUSPEND" ? "SUSPENDED" : "ACTIVE",
        body.reason,
        access.ctx.staffEmail
      );
      if (!ok) return NextResponse.json({ error: "Organization not found" }, { status: 404 });
      return NextResponse.json({ updated: true, orgStatus: body.action === "SUSPEND" ? "SUSPENDED" : "ACTIVE" });
    }

    if (!body.planTier || !(body.planTier in DEFAULT_QUOTAS)) {
      return NextResponse.json({ error: "Valid planTier (free/trial/solo/business/agency) required." }, { status: 400 });
    }
    const quota =
      typeof body.monthlyQuota === "number" && body.monthlyQuota > 0
        ? Math.floor(body.monthlyQuota)
        : DEFAULT_QUOTAS[body.planTier];

    const updated = updateSubscriptionForOrg(body.orgId, body.planTier, quota);
    appendOrgAuditEvent(body.orgId, null, "ADMIN-OVERRIDE", "ADMIN_PLAN_UPDATED", access.ctx.staffEmail, {
      planTier: body.planTier,
      monthlyQuota: quota,
      reason: body.reason || "Super-Admin plan update",
    });
    recordPlatformAdminAudit(
      access.ctx.staffEmail,
      `PLAN_SET_${body.planTier.toUpperCase()}`,
      body.orgId,
      body.reason || "Super-Admin plan override"
    );

    return NextResponse.json({ updated: true, subscription: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Admin action failed" },
      { status: 400 }
    );
  }
}
