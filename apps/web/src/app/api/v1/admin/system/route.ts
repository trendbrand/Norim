import { NextRequest, NextResponse } from "next/server";
import { getPlatformSystemStats, recordPlatformAdminAudit } from "@/lib/db-store";
import { dispatchTransactionalEmail } from "@/lib/email-dispatcher";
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
    paddle: buildPaddleStatus(present),
    ...stats,
  });
}

// Reports whether each Paddle subscription price ID is configured from the
// environment (live) or falling back to a placeholder, so an operator can see
// exactly what remains before switching on real subscription revenue.
function buildPaddleStatus(present: (v: string | undefined) => boolean) {
  const prices = {
    starter: present(process.env.PADDLE_PRICE_STARTER),
    starterAnnual: present(process.env.PADDLE_PRICE_STARTER_ANNUAL),
    solo: present(process.env.PADDLE_PRICE_SOLO),
    soloAnnual: present(process.env.PADDLE_PRICE_SOLO_ANNUAL),
    business: present(process.env.PADDLE_PRICE_BUSINESS),
    businessAnnual: present(process.env.PADDLE_PRICE_BUSINESS_ANNUAL),
    agency: present(process.env.PADDLE_PRICE_AGENCY),
    agencyAnnual: present(process.env.PADDLE_PRICE_AGENCY_ANNUAL),
  };
  const env = process.env.NEXT_PUBLIC_PADDLE_ENV || "sandbox";
  const clientToken = present(process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN);
  const webhookSecret = present(process.env.PADDLE_WEBHOOK_SECRET);
  // "Ready for live payments" = production env + token + webhook + every monthly price set.
  const monthlyPricesSet = prices.starter && prices.solo && prices.business && prices.agency;
  const readyForLive = env === "production" && clientToken && webhookSecret && monthlyPricesSet;
  return { env, clientToken, webhookSecret, prices, readyForLive };
}

// Send a test transactional email to the signed-in operator, so SMTP/Resend
// delivery can be verified right after a deploy. Returns the chosen provider.
export async function POST(req: NextRequest) {
  const access = await requireStaffAuth(req);
  if (!access.ok) return access.response;

  const to = access.ctx.staffEmail;
  const now = new Date().toISOString();
  try {
    const result = await dispatchTransactionalEmail({
      to,
      subject: "NormInvoice — email delivery test",
      html: `<div style="font-family:system-ui,sans-serif;max-width:520px">
        <h2 style="color:#0f172a">Email delivery is working ✅</h2>
        <p>This is a test message sent from the NormInvoice platform control plane.</p>
        <p style="color:#64748b;font-size:13px">Requested by <b>${to}</b> at ${now}.</p>
      </div>`,
    });
    recordPlatformAdminAudit(to, "TEST_EMAIL_SENT", null, `provider=${result.provider}, to=${to}`);
    return NextResponse.json({ sent: result.dispatched, provider: result.provider, to });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to send test email" },
      { status: 500 }
    );
  }
}
