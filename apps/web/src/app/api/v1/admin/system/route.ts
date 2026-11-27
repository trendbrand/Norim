import { NextRequest, NextResponse } from "next/server";
import { getPlatformSystemStats } from "@/lib/db-store";
import { isRecurringSchedulerRunning } from "@/lib/recurring-scheduler";
import { isBillingSchedulerRunning } from "@/lib/billing-lifecycle";
import { requireStaffAuth } from "@/lib/staff-auth";

// Super-Admin platform health. Reports CONFIGURATION PRESENCE as booleans only —
// it never returns any secret value. Operator visibility for a safe launch.
export async function GET(req: NextRequest) {
  const access = await requireStaffAuth(req);
  if (!access.ok) return access.response;

  const stats = getPlatformSystemStats();

  // Best-effort e-invoice engine reachability (short timeout; optional dependency).
  let engine: { reachable: boolean; url: string | null } = { reachable: false, url: null };
  const engineUrl = process.env.EINVOICE_ENGINE_URL;
  if (engineUrl) {
    engine.url = engineUrl;
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 2500);
      const res = await fetch(`${engineUrl.replace(/\/$/, "")}/health`, { signal: ctrl.signal });
      clearTimeout(timer);
      engine.reachable = res.ok;
    } catch {
      engine.reachable = false;
    }
  }

  const present = (v: string | undefined) => Boolean(v && v.trim().length > 0);
  const emailProvider = present(process.env.SMTP_HOST)
    ? "smtp"
    : present(process.env.RESEND_API_KEY)
      ? "resend"
      : "sandbox-log";

  return NextResponse.json({
    app: {
      nodeEnv: process.env.NODE_ENV || "unknown",
      appDomain: process.env.APP_DOMAIN || null,
      appUrl: process.env.NEXT_PUBLIC_APP_URL || null,
      nodeVersion: process.version,
      uptimeSeconds: Math.floor(process.uptime()),
    },
    schedulers: {
      recurring: isRecurringSchedulerRunning(),
      billingLifecycle: isBillingSchedulerRunning(),
    },
    engine,
    emailProvider,
    // Configuration presence — booleans only, NEVER the values.
    config: {
      authSecret: present(process.env.AUTH_SECRET),
      staffAuthSecret: present(process.env.STAFF_AUTH_SECRET),
      encryptionKey: present(process.env.APP_ENCRYPTION_KEY_HEX),
      smtp: present(process.env.SMTP_HOST),
      resend: present(process.env.RESEND_API_KEY),
      emailFrom: present(process.env.EMAIL_FROM),
      anthropic: present(process.env.ANTHROPIC_API_KEY),
      paddleClientToken: present(process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN),
      paddleWebhookSecret: present(process.env.PADDLE_WEBHOOK_SECRET),
      paddleEnv: process.env.NEXT_PUBLIC_PADDLE_ENV || "sandbox",
      stripeWebhookSecret: present(process.env.STRIPE_WEBHOOK_SECRET),
      demoLoginEnabled: process.env.ENABLE_DEMO_LOGIN === "true",
    },
    ...stats,
  });
}
