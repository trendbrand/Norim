/**
 * Next.js server boot hook. Runs once per server process on startup, so the
 * in-process automation (recurring-invoice scheduler, and later the billing
 * lifecycle checks) starts reliably after every deploy/restart — without waiting
 * for a user to first open the /recurring page.
 */
export async function register() {
  // Positive NEXT_RUNTIME check wrapping the dynamic imports: during the Edge
  // compilation of this file the constant folds to "edge", so this whole block
  // (and the Node-only scheduler modules it pulls in — nodemailer/node:https,
  // node:sqlite/node:fs) is dead-code-eliminated and never bundled for Edge.
  // An early `if (… !== "nodejs") return;` guard does NOT achieve this, because
  // the imports then sit as top-level statements webpack cannot prove are dead.
  if (process.env.NEXT_RUNTIME === "nodejs") {
    try {
      const { ensureRecurringSchedulerStarted } = await import("./lib/recurring-scheduler");
      ensureRecurringSchedulerStarted();
    } catch (err) {
      console.error("Failed to start recurring scheduler on boot:", err);
    }
    try {
      const { ensureBillingSchedulerStarted } = await import("./lib/billing-lifecycle");
      ensureBillingSchedulerStarted();
    } catch (err) {
      console.error("Failed to start billing lifecycle on boot:", err);
    }
  }
}
