import { NextRequest, NextResponse } from "next/server";
import { createAuthTokenForEmail, findUserByEmailDb, getOrgLocale } from "@/lib/db-store";
import { dispatchTransactionalEmail } from "@/lib/email-dispatcher";
import { normalizeEmailLocale, passwordResetEmail } from "@/lib/email-templates";
import { enforceRateLimit } from "@/lib/rate-limit";
import { publicOrigin } from "@/lib/public-url";

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const rl = await enforceRateLimit(`auth_forgot:${ip}`, 10, 15 * 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many reset requests. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    const body = (await req.json()) as { email?: string };
    const email = (body.email || "").trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const created = createAuthTokenForEmail(email, "RESET_PASSWORD");
    let devResetPath: string | undefined;

    if (created) {
      const origin = publicOrigin(req);
      const resetPath = `/reset-password?token=${encodeURIComponent(created.token)}`;
      const resetUrl = `${origin}${resetPath}`;
      const orgId = findUserByEmailDb(created.email)?.orgId;
      const loc = normalizeEmailLocale(orgId ? getOrgLocale(orgId) : "en");
      const msg = passwordResetEmail(loc, { name: created.fullName, resetUrl });
      await dispatchTransactionalEmail({ to: created.email, subject: msg.subject, html: msg.html }).catch(() => {});

      // In local development without RESEND_API_KEY, expose the reset path strictly for non-production verification
      if (!process.env.RESEND_API_KEY && process.env.NODE_ENV !== "production") {
        devResetPath = resetPath;
      }
    }

    // Security invariant: never reveal whether an account exists for a given email
    return NextResponse.json({
      accepted: true,
      message:
        "If an account exists for that email address, a password reset link has been sent. Please check your inbox.",
      ...(devResetPath ? { devResetPath } : {}),
    });
  } catch {
    return NextResponse.json({ error: "Unable to process password reset request." }, { status: 400 });
  }
}
