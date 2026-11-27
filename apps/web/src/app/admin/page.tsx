"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Activity,
  Ban,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  Globe2,
  Hourglass,
  KeyRound,
  Loader2,
  Mail,
  MailCheck,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Webhook,
  XCircle,
} from "lucide-react";
import { EU_COUNTRY_MODULES } from "@norminvoice/einvoice-core";
import { Alert, Card, PageHeader, apiJson, btnSecondary, formatMoney } from "@/components/ui";

interface AdminOverview {
  kpis: {
    totalOrganizations: number;
    totalUsers: number;
    totalOutgoingInvoices: number;
    totalIncomingInvoices: number;
    estimatedMrrEur: number;
    openInquiries?: number;
  };
  organizations: Array<{
    id: string;
    name: string;
    slug: string;
    orgStatus: "ACTIVE" | "SUSPENDED";
    ownerEmail: string;
    onboardingCompleted: boolean;
    planTier: "free" | "trial" | "solo" | "business" | "agency";
    monthlyQuota: number;
    monthlyUsed: number;
    invoiceCount: number;
    incomingCount: number;
    customerCount: number;
    memberCount: number;
    gobdChainVerified: boolean;
    createdAt: string;
  }>;
  recentWebhooks: Array<{
    id: number;
    orgId: string;
    provider: string;
    eventType: string;
    statusCode: number;
    summary: string;
    createdAt: string;
  }>;
  adminAudit: Array<{
    id: number;
    actorEmail: string;
    action: string;
    targetOrgId: string | null;
    reason: string;
    createdAt: string;
  }>;
  contactInquiries?: Array<{
    id: string;
    name: string;
    email: string;
    company: string;
    country: string;
    topic: string;
    message: string;
    marketingOptIn: boolean;
    status: "OPEN" | "IN_REVIEW" | "RESOLVED";
    createdAt: string;
  }>;
}

interface OrgMember {
  userId: string;
  email: string;
  fullName: string;
  role: string;
  emailVerified: boolean;
  totpEnabled: boolean;
  createdAt: string;
}

interface OrgDetail {
  orgId: string;
  name: string;
  billing: {
    planTier: string;
    status: string;
    monthlyQuota: number;
    trialStartedAt: string | null;
    trialEndsAt: string | null;
    currentPeriodEnd: string | null;
    graceUntil: string | null;
    suspendedAt: string | null;
    lastReminderAt: string | null;
  } | null;
  members: OrgMember[];
  recentWebhooks: Array<{ id: number; provider: string; eventType: string; statusCode: number; summary: string; createdAt: string }>;
  recentAudit: Array<{ id: number; eventType: string; invoiceNumber: string; actorEmail: string; createdAt: string }>;
}

interface SystemHealth {
  app: { nodeEnv: string; appDomain: string | null; appUrl: string | null; nodeVersion: string; uptimeSeconds: number };
  schedulers: { recurring: boolean; billingLifecycle: boolean };
  engine: { reachable: boolean; url: string | null };
  emailProvider: string;
  config: Record<string, boolean | string>;
  paddle: { env: string; clientToken: boolean; webhookSecret: boolean; prices: Record<string, boolean>; readyForLive: boolean };
  db: { organizations: number; users: number; invoices: number; incomingInvoices: number; subscriptions: number; webhookLogs: number; fileBytes: number | null; lastWebhookAt: string | null };
  counts: { suspendedOrgs: number; trialingOrgs: number; pastDueOrgs: number; unverifiedUsers: number; twoFaUsers: number };
}

function fmtDate(s: string | null): string {
  return s ? s.slice(0, 19).replace("T", " ") : "—";
}

export default function SuperAdminPage() {
  const [tab, setTab] = useState<"tenants" | "inquiries" | "rules" | "gateways" | "audit" | "system">("tenants");
  const [data, setData] = useState<AdminOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [savingOrg, setSavingOrg] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [expandedOrg, setExpandedOrg] = useState<string | null>(null);
  const [orgDetail, setOrgDetail] = useState<Record<string, OrgDetail>>({});
  const [detailLoading, setDetailLoading] = useState<string | null>(null);
  const [system, setSystem] = useState<SystemHealth | null>(null);
  const [systemLoading, setSystemLoading] = useState(false);
  const [emailTesting, setEmailTesting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiJson<AdminOverview>("/api/v1/admin/overview");
      setData(res);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Super-Admin access required");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function updateOrgPlan(orgId: string, planTier: "free" | "trial" | "solo" | "business" | "agency") {
    setSavingOrg(orgId);
    setToast(null);
    try {
      await apiJson("/api/v1/admin/overview", {
        method: "PATCH",
        body: JSON.stringify({ orgId, action: "PLAN_OVERRIDE", planTier, reason: "Staff plan override" }),
      });
      setToast(`Updated organization ${orgId} to ${planTier.toUpperCase()} plan (logged in staff audit).`);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Update failed");
    } finally {
      setSavingOrg(null);
    }
  }

  async function toggleOrgStatus(orgId: string, current: "ACTIVE" | "SUSPENDED") {
    const action = current === "SUSPENDED" ? "REACTIVATE" : "SUSPEND";
    const reason = prompt(`Mandatory reason code to ${action} tenant ${orgId} (min 5 chars):`);
    if (!reason || reason.trim().length < 5) return;
    setSavingOrg(orgId);
    setToast(null);
    try {
      await apiJson("/api/v1/admin/overview", {
        method: "PATCH",
        body: JSON.stringify({ orgId, action, reason }),
      });
      setToast(`Tenant ${orgId} ${action === "SUSPEND" ? "SUSPENDED" : "REACTIVATED"} (reason logged).`);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Status update failed");
    } finally {
      setSavingOrg(null);
    }
  }

  async function setInquiryStatus(inquiryId: string, inquiryStatus: "OPEN" | "IN_REVIEW" | "RESOLVED") {
    setSavingOrg(inquiryId);
    setToast(null);
    try {
      await apiJson("/api/v1/admin/overview", {
        method: "PATCH",
        body: JSON.stringify({ action: "UPDATE_INQUIRY", inquiryId, inquiryStatus }),
      });
      setToast(`Inquiry ${inquiryId} updated to ${inquiryStatus}.`);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Inquiry update failed");
    } finally {
      setSavingOrg(null);
    }
  }

  const loadOrgDetail = useCallback(async (orgId: string) => {
    setDetailLoading(orgId);
    try {
      const d = await apiJson<OrgDetail>(`/api/v1/admin/org?orgId=${encodeURIComponent(orgId)}`);
      setOrgDetail((prev) => ({ ...prev, [orgId]: d }));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load tenant detail");
    } finally {
      setDetailLoading(null);
    }
  }, []);

  async function toggleExpand(orgId: string) {
    if (expandedOrg === orgId) {
      setExpandedOrg(null);
      return;
    }
    setExpandedOrg(orgId);
    if (!orgDetail[orgId]) await loadOrgDetail(orgId);
  }

  async function orgLifecycleAction(orgId: string, action: "EXTEND_TRIAL" | "GRANT_GRACE") {
    const label = action === "EXTEND_TRIAL" ? "extend the trial by (days)" : "grant payment grace for (days)";
    const def = action === "EXTEND_TRIAL" ? "15" : "5";
    const input = prompt(`How many days to ${label}?`, def);
    if (input === null) return;
    const days = Math.floor(Number(input));
    if (!Number.isFinite(days) || days <= 0) {
      setError("Enter a positive number of days.");
      return;
    }
    setSavingOrg(orgId);
    setToast(null);
    try {
      await apiJson("/api/v1/admin/overview", {
        method: "PATCH",
        body: JSON.stringify({ orgId, action, days }),
      });
      setToast(`${action === "EXTEND_TRIAL" ? "Trial extended" : "Grace granted"} by ${days} day(s) for ${orgId}.`);
      await Promise.all([load(), loadOrgDetail(orgId)]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Action failed");
    } finally {
      setSavingOrg(null);
    }
  }

  async function userAction(orgId: string, userId: string, action: "RESET_2FA" | "FORCE_VERIFY", email: string) {
    const confirmMsg =
      action === "RESET_2FA"
        ? `Reset (disable) 2FA for ${email}? They will sign in with password only until they re-enrol.`
        : `Force-mark ${email} as email-verified?`;
    if (!confirm(confirmMsg)) return;
    setSavingOrg(userId);
    setToast(null);
    try {
      await apiJson("/api/v1/admin/overview", {
        method: "PATCH",
        body: JSON.stringify({ action, userId }),
      });
      setToast(`${action === "RESET_2FA" ? "2FA reset" : "Email force-verified"} for ${email} (logged).`);
      await loadOrgDetail(orgId);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Action failed");
    } finally {
      setSavingOrg(null);
    }
  }

  const loadSystem = useCallback(async () => {
    setSystemLoading(true);
    try {
      const s = await apiJson<SystemHealth>("/api/v1/admin/system");
      setSystem(s);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load system health");
    } finally {
      setSystemLoading(false);
    }
  }, []);

  async function sendTestEmail() {
    setEmailTesting(true);
    setToast(null);
    try {
      const r = await apiJson<{ sent: boolean; provider: string; to: string }>("/api/v1/admin/system", { method: "POST" });
      setToast(`Test email sent via ${r.provider} to ${r.to}.`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to send test email");
    } finally {
      setEmailTesting(false);
    }
  }

  useEffect(() => {
    if (tab === "system" && !system && !systemLoading) void loadSystem();
  }, [tab, system, systemLoading, loadSystem]);

  if (loading) {
    return (
      <div className="flex items-center gap-2 py-20 text-sm text-slate-500">
        <Loader2 className="h-4 w-4 animate-spin text-accent-500" /> Loading Platform Super-Admin Control Plane…
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="space-y-4">
        <PageHeader title="Platform Super-Admin" subtitle="Restricted to designated NormInvoice platform operators." />
        <Alert kind="error">{error || "Access denied (HTTP 403)."}</Alert>
      </div>
    );
  }

  const inquiries = data.contactInquiries ?? [];
  const q = search.trim().toLowerCase();
  const filteredOrgs = q
    ? data.organizations.filter(
        (o) =>
          o.name.toLowerCase().includes(q) ||
          o.ownerEmail.toLowerCase().includes(q) ||
          o.id.toLowerCase().includes(q) ||
          o.planTier.toLowerCase().includes(q)
      )
    : data.organizations;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Platform Super-Admin Control Plane"
        subtitle="Separated staff operations — tenant directory, contact inquiries, 13-country rule packs, gateway telemetry, and immutable privileged audit log."
        actions={
          <>
            <button type="button" onClick={() => void load()} className={btnSecondary}>
              <RefreshCw className="h-4 w-4" /> Refresh
            </button>
            <button
              type="button"
              onClick={async () => {
                await fetch("/api/v1/admin/auth", { method: "DELETE" });
                window.location.href = "/admin/login";
              }}
              className={btnSecondary}
            >
              Sign out
            </button>
          </>
        }
      />

      {toast && <Alert kind="success">{toast}</Alert>}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { label: "Estimated MRR", value: formatMoney(data.kpis.estimatedMrrEur, "USD"), accent: true },
          { label: "Organizations", value: String(data.kpis.totalOrganizations) },
          { label: "Open Inquiries", value: String(data.kpis.openInquiries ?? 0) },
          { label: "Outgoing E-Invoices", value: String(data.kpis.totalOutgoingInvoices) },
          { label: "Incoming Archived", value: String(data.kpis.totalIncomingInvoices) },
        ].map((k) => (
          <div key={k.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
            <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">{k.label}</p>
            <p className={`mt-2 text-2xl font-extrabold tabular-money ${k.accent ? "text-accent-600" : "text-navy-900"}`}>
              {k.value}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-1 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-card">
        {[
          { id: "tenants", label: "Organizations & Plans", icon: ShieldCheck },
          { id: "inquiries", label: `Contact Inquiries (${inquiries.length})`, icon: Mail },
          { id: "rules", label: "13-Country Rule Packs", icon: Globe2 },
          { id: "gateways", label: "Gateway Telemetry", icon: Webhook },
          { id: "audit", label: "Privileged Staff Audit", icon: ShieldAlert },
          { id: "system", label: "System Health", icon: Activity },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as any)}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                tab === t.id ? "bg-navy-900 text-white" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Icon className="h-3.5 w-3.5" /> {t.label}
            </button>
          );
        })}
      </div>

      {tab === "tenants" && (
        <Card
          title={`Tenant Directory (${filteredOrgs.length}${q ? ` of ${data.organizations.length}` : ""})`}
          description="Click a row to drill down: members, billing dates, and support actions. Suspensions require a mandatory reason code."
        >
          <div className="relative mb-3">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by organization, owner email, ID or plan…"
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-xs text-navy-900 placeholder:text-slate-400 focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-100"
            />
          </div>
          <div className="-mx-6 overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-xs">
              <thead className="bg-canvas uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3 text-left font-semibold">Organization</th>
                  <th className="px-5 py-3 text-left font-semibold">Owner &amp; Status</th>
                  <th className="px-5 py-3 text-left font-semibold">Docs (Out / In)</th>
                  <th className="px-5 py-3 text-left font-semibold">GoBD Chain</th>
                  <th className="px-5 py-3 text-right font-semibold">Controls</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredOrgs.map((org) => {
                  const open = expandedOrg === org.id;
                  const detail = orgDetail[org.id];
                  return (
                    <React.Fragment key={org.id}>
                      <tr className="cursor-pointer hover:bg-canvas" onClick={() => void toggleExpand(org.id)}>
                        <td className="px-5 py-3">
                          <div className="flex items-start gap-1.5">
                            {open ? (
                              <ChevronDown className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                            ) : (
                              <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                            )}
                            <div>
                              <p className="font-bold text-navy-900">{org.name}</p>
                              <p className="font-mono text-[11px] text-slate-400">{org.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3">
                          <p className="text-slate-700">{org.ownerEmail}</p>
                          <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${org.orgStatus === "SUSPENDED" ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-800"}`}>
                            {org.orgStatus}
                          </span>
                        </td>
                        <td className="px-5 py-3 font-mono text-slate-800">
                          {org.invoiceCount} / {org.incomingCount} ({org.monthlyUsed}/{org.monthlyQuota} mo)
                        </td>
                        <td className="px-5 py-3">
                          {org.gobdChainVerified ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                              <ShieldCheck className="h-3.5 w-3.5" /> Verified
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2 py-0.5 text-[11px] font-bold text-red-700">
                              <ShieldAlert className="h-3.5 w-3.5" /> Broken
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                          <div className="inline-flex items-center gap-2">
                            <select
                              disabled={savingOrg === org.id}
                              value={org.planTier}
                              onChange={(e) => void updateOrgPlan(org.id, e.target.value as any)}
                              className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-bold uppercase"
                            >
                              <option value="free">FREE</option>
                              <option value="trial">TRIAL (15d)</option>
                              <option value="starter">STARTER (€12)</option>
                              <option value="solo">SOLO (€29)</option>
                              <option value="business">BUSINESS (€49)</option>
                              <option value="agency">AGENCY (€129)</option>
                            </select>
                            <button
                              type="button"
                              disabled={savingOrg === org.id}
                              onClick={() => void toggleOrgStatus(org.id, org.orgStatus)}
                              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                                org.orgStatus === "SUSPENDED"
                                  ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                                  : "border border-red-200 bg-red-50 text-red-700"
                              }`}
                            >
                              <Ban className="h-3 w-3" /> {org.orgStatus === "SUSPENDED" ? "Reactivate" : "Suspend"}
                            </button>
                          </div>
                        </td>
                      </tr>
                      {open && (
                        <tr className="bg-slate-50/60">
                          <td colSpan={5} className="px-5 py-4">
                            {detailLoading === org.id && !detail ? (
                              <p className="flex items-center gap-2 text-xs text-slate-500">
                                <Loader2 className="h-3.5 w-3.5 animate-spin text-accent-500" /> Loading tenant detail…
                              </p>
                            ) : detail ? (
                              <div className="space-y-4">
                                {/* Billing + lifecycle actions */}
                                <div className="flex flex-wrap items-center gap-2">
                                  {detail.billing && (
                                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-600">
                                      <span>Status: <span className="font-bold text-navy-900">{detail.billing.status}</span></span>
                                      <span>Trial ends: <span className="font-mono">{fmtDate(detail.billing.trialEndsAt)}</span></span>
                                      <span>Grace until: <span className="font-mono">{fmtDate(detail.billing.graceUntil)}</span></span>
                                      <span>Suspended: <span className="font-mono">{fmtDate(detail.billing.suspendedAt)}</span></span>
                                    </div>
                                  )}
                                  <div className="ml-auto flex gap-2">
                                    <button
                                      type="button"
                                      disabled={savingOrg === org.id}
                                      onClick={() => void orgLifecycleAction(org.id, "EXTEND_TRIAL")}
                                      className="inline-flex items-center gap-1 rounded-lg border border-accent-200 bg-accent-50 px-2.5 py-1 text-[11px] font-bold text-accent-700 hover:bg-accent-100"
                                    >
                                      <Clock className="h-3 w-3" /> Extend trial
                                    </button>
                                    <button
                                      type="button"
                                      disabled={savingOrg === org.id}
                                      onClick={() => void orgLifecycleAction(org.id, "GRANT_GRACE")}
                                      className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800 hover:bg-amber-100"
                                    >
                                      <Hourglass className="h-3 w-3" /> Grant grace
                                    </button>
                                  </div>
                                </div>

                                {/* Members + per-user support actions */}
                                <div>
                                  <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                                    Members ({detail.members.length})
                                  </p>
                                  <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                                    <table className="min-w-full divide-y divide-slate-100 text-[11px]">
                                      <tbody className="divide-y divide-slate-100">
                                        {detail.members.map((mbr) => (
                                          <tr key={mbr.userId}>
                                            <td className="px-3 py-2">
                                              <p className="font-bold text-navy-900">{mbr.email}</p>
                                              <p className="text-slate-400">{mbr.fullName || "—"} · {mbr.role}</p>
                                            </td>
                                            <td className="px-3 py-2">
                                              <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${mbr.emailVerified ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                                                {mbr.emailVerified ? "Email verified" : "Unverified"}
                                              </span>{" "}
                                              <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${mbr.totpEnabled ? "bg-navy-100 text-navy-800" : "bg-slate-100 text-slate-500"}`}>
                                                {mbr.totpEnabled ? "2FA on" : "2FA off"}
                                              </span>
                                            </td>
                                            <td className="px-3 py-2 text-right">
                                              <div className="inline-flex gap-1.5">
                                                {mbr.totpEnabled && (
                                                  <button
                                                    type="button"
                                                    disabled={savingOrg === mbr.userId}
                                                    onClick={() => void userAction(org.id, mbr.userId, "RESET_2FA", mbr.email)}
                                                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2 py-1 text-[10px] font-bold text-red-700 hover:bg-red-100"
                                                  >
                                                    <KeyRound className="h-3 w-3" /> Reset 2FA
                                                  </button>
                                                )}
                                                {!mbr.emailVerified && (
                                                  <button
                                                    type="button"
                                                    disabled={savingOrg === mbr.userId}
                                                    onClick={() => void userAction(org.id, mbr.userId, "FORCE_VERIFY", mbr.email)}
                                                    className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700 hover:bg-emerald-100"
                                                  >
                                                    <MailCheck className="h-3 w-3" /> Verify
                                                  </button>
                                                )}
                                              </div>
                                            </td>
                                          </tr>
                                        ))}
                                      </tbody>
                                    </table>
                                  </div>
                                </div>

                                {/* Recent org activity */}
                                {detail.recentAudit.length > 0 && (
                                  <div>
                                    <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500">Recent activity</p>
                                    <div className="space-y-1">
                                      {detail.recentAudit.slice(0, 6).map((a) => (
                                        <p key={a.id} className="font-mono text-[11px] text-slate-500">
                                          {fmtDate(a.createdAt)} · <span className="text-navy-800">{a.eventType}</span>
                                          {a.invoiceNumber ? ` · ${a.invoiceNumber}` : ""} · {a.actorEmail}
                                        </p>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>
                            ) : (
                              <p className="text-xs text-slate-500">No detail available.</p>
                            )}
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === "inquiries" && (
        <Card title={`Public Website Contact & Partner Inquiries (${inquiries.length})`} description="Real messages submitted through /contact.">
          {inquiries.length === 0 ? (
            <p className="text-xs text-slate-500">No contact inquiries submitted yet.</p>
          ) : (
            <div className="-mx-6 -my-6 overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-xs">
                <thead className="bg-canvas uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-3 text-left font-semibold">Sender</th>
                    <th className="px-5 py-3 text-left font-semibold">Topic &amp; Message</th>
                    <th className="px-5 py-3 text-left font-semibold">Submitted</th>
                    <th className="px-5 py-3 text-right font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {inquiries.map((inq) => (
                    <tr key={inq.id} className="hover:bg-canvas">
                      <td className="px-5 py-3 align-top">
                        <p className="font-bold text-navy-900">{inq.name}</p>
                        <p className="text-slate-600">{inq.email}</p>
                        {(inq.company || inq.country) && (
                          <p className="text-[11px] text-slate-400">
                            {[inq.company, inq.country].filter(Boolean).join(" · ")}
                          </p>
                        )}
                      </td>
                      <td className="px-5 py-3 align-top max-w-md">
                        <span className="inline-block rounded-full bg-navy-50 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-navy-800">
                          {inq.topic}
                        </span>
                        <p className="mt-1 whitespace-pre-wrap text-slate-700">{inq.message}</p>
                      </td>
                      <td className="px-5 py-3 align-top font-mono text-[11px] text-slate-500">
                        {inq.createdAt.slice(0, 19).replace("T", " ")}
                      </td>
                      <td className="px-5 py-3 align-top text-right">
                        <select
                          disabled={savingOrg === inq.id}
                          value={inq.status}
                          onChange={(e) => void setInquiryStatus(inq.id, e.target.value as any)}
                          className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-bold"
                        >
                          <option value="OPEN">OPEN</option>
                          <option value="IN_REVIEW">IN_REVIEW</option>
                          <option value="RESOLVED">RESOLVED</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      )}

      {tab === "rules" && (
        <Card title="Versioned 13-Country Compliance Rule Registry" description="Source-anchored national rulesets with confidence & effective dates.">
          <div className="-mx-6 -my-6 overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-xs">
              <thead className="bg-canvas uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3 text-left font-semibold">Country</th>
                  <th className="px-5 py-3 text-left font-semibold">Ruleset Version</th>
                  <th className="px-5 py-3 text-left font-semibold">Status</th>
                  <th className="px-5 py-3 text-left font-semibold">Effective</th>
                  <th className="px-5 py-3 text-left font-semibold">Confidence</th>
                  <th className="px-5 py-3 text-right font-semibold">Authority Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {EU_COUNTRY_MODULES.map((m) => (
                  <tr key={m.code} className="hover:bg-canvas">
                    <td className="px-5 py-3 font-bold text-navy-900">{m.code} · {m.name}</td>
                    <td className="px-5 py-3 font-mono text-[11px] text-slate-700">{m.rulesetVersion}</td>
                    <td className="px-5 py-3">
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${m.status === "LIVE_CORE" ? "bg-emerald-100 text-emerald-800" : m.status === "PARTNER_ADAPTER" ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"}`}>
                        {m.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 font-mono text-slate-600">{m.effectiveDate}</td>
                    <td className="px-5 py-3 font-mono text-[11px]">{m.confidence}</td>
                    <td className="px-5 py-3 text-right">
                      <a href={m.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-accent-700 hover:underline">
                        Official <ExternalLink className="h-3 w-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === "gateways" && (
        <Card title="Platform-Wide Webhook & Gateway Telemetry">
          {data.recentWebhooks.length === 0 ? (
            <p className="text-xs text-slate-500">No webhook deliveries recorded yet.</p>
          ) : (
            <div className="-mx-6 -my-6 overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-xs">
                <thead className="bg-canvas uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-2.5 text-left font-semibold">Time</th>
                    <th className="px-5 py-2.5 text-left font-semibold">Org</th>
                    <th className="px-5 py-2.5 text-left font-semibold">Provider</th>
                    <th className="px-5 py-2.5 text-left font-semibold">Event</th>
                    <th className="px-5 py-2.5 text-left font-semibold">HTTP</th>
                    <th className="px-5 py-2.5 text-left font-semibold">Summary</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.recentWebhooks.map((w) => (
                    <tr key={w.id}>
                      <td className="px-5 py-2.5 font-mono text-[11px] text-slate-500">{w.createdAt.slice(0, 19).replace("T", " ")}</td>
                      <td className="px-5 py-2.5 font-mono text-[11px]">{w.orgId}</td>
                      <td className="px-5 py-2.5 font-bold uppercase">{w.provider}</td>
                      <td className="px-5 py-2.5 font-mono">{w.eventType}</td>
                      <td className="px-5 py-2.5">
                        {w.statusCode < 300 ? (
                          <span className="inline-flex items-center gap-1 font-mono font-bold text-emerald-700"><CheckCircle2 className="h-3.5 w-3.5" /> {w.statusCode}</span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-mono font-bold text-red-700"><XCircle className="h-3.5 w-3.5" /> {w.statusCode}</span>
                        )}
                      </td>
                      <td className="px-5 py-2.5 text-slate-600">{w.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      )}

      {tab === "audit" && (
        <Card title="Immutable Privileged Operator Audit Log">
          {data.adminAudit.length === 0 ? (
            <p className="text-xs text-slate-500">No privileged staff actions logged yet.</p>
          ) : (
            <div className="-mx-6 -my-6 overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-xs">
                <thead className="bg-canvas uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-2.5 text-left font-semibold">Time</th>
                    <th className="px-5 py-2.5 text-left font-semibold">Staff Actor</th>
                    <th className="px-5 py-2.5 text-left font-semibold">Action</th>
                    <th className="px-5 py-2.5 text-left font-semibold">Target Org</th>
                    <th className="px-5 py-2.5 text-left font-semibold">Reason</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.adminAudit.map((a) => (
                    <tr key={a.id}>
                      <td className="px-5 py-2.5 font-mono text-[11px] text-slate-500">{a.createdAt.slice(0, 19).replace("T", " ")}</td>
                      <td className="px-5 py-2.5 font-semibold text-navy-900">{a.actorEmail}</td>
                      <td className="px-5 py-2.5 font-mono font-bold text-navy-900">{a.action}</td>
                      <td className="px-5 py-2.5 font-mono text-[11px] text-slate-600">{a.targetOrgId || "—"}</td>
                      <td className="px-5 py-2.5 text-slate-600">{a.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      )}

      {tab === "system" && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button type="button" onClick={() => void loadSystem()} className={btnSecondary}>
              <RefreshCw className="h-4 w-4" /> Refresh health
            </button>
          </div>

          {systemLoading && !system ? (
            <p className="flex items-center gap-2 py-6 text-sm text-slate-500">
              <Loader2 className="h-4 w-4 animate-spin text-accent-500" /> Checking platform health…
            </p>
          ) : system ? (
            <>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <Card title="Background automation" description="In-process schedulers started by the server boot hook.">
                  <div className="space-y-2 text-xs">
                    <HealthRow ok={system.schedulers.recurring} label="Recurring-invoice scheduler" />
                    <HealthRow ok={system.schedulers.billingLifecycle} label="Billing lifecycle (reminder → lock → grace)" />
                    <HealthRow ok={system.engine.reachable} label={`E-invoice engine${system.engine.url ? ` (${system.engine.url})` : ""}`} warnNotErr />
                  </div>
                </Card>

                <Card title="Runtime" description="This server process.">
                  <div className="space-y-1.5 text-xs text-slate-600">
                    <p>Environment: <span className="font-mono font-bold text-navy-900">{system.app.nodeEnv}</span></p>
                    <p>Node: <span className="font-mono">{system.app.nodeVersion}</span></p>
                    <p>App domain: <span className="font-mono">{system.app.appDomain || "—"}</span></p>
                    <p>App URL: <span className="font-mono">{system.app.appUrl || "—"}</span></p>
                    <p>Uptime: <span className="font-mono">{Math.floor(system.app.uptimeSeconds / 3600)}h {Math.floor((system.app.uptimeSeconds % 3600) / 60)}m</span></p>
                    <p>Email provider: <span className="font-mono font-bold text-navy-900">{system.emailProvider}</span></p>
                    <button
                      type="button"
                      disabled={emailTesting}
                      onClick={() => void sendTestEmail()}
                      className="mt-1 inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-bold text-navy-900 hover:bg-slate-50 disabled:opacity-50"
                    >
                      {emailTesting ? <Loader2 className="h-3 w-3 animate-spin" /> : <Mail className="h-3 w-3" />}
                      Send test email to me
                    </button>
                    {system.emailProvider === "sandbox-log" && (
                      <p className="text-[11px] text-amber-700">No SMTP/Resend configured — a test will only log, not deliver.</p>
                    )}
                  </div>
                </Card>
              </div>

              <Card title="Configuration presence" description="Whether each secret / setting is configured. Values are never shown.">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  <HealthRow ok={system.config.authSecret === true} label="AUTH_SECRET" />
                  <HealthRow ok={system.config.staffAuthSecret === true} label="STAFF_AUTH_SECRET" />
                  <HealthRow ok={system.config.encryptionKey === true} label="APP_ENCRYPTION_KEY_HEX" />
                  <HealthRow ok={system.config.smtp === true} label="SMTP (email send)" warnNotErr={system.config.resend === true} />
                  <HealthRow ok={system.config.emailFrom === true} label="EMAIL_FROM" />
                  <HealthRow ok={system.config.anthropic === true} label="ANTHROPIC_API_KEY (real AI)" warnNotErr />
                  <HealthRow ok={system.config.paddleClientToken === true} label="Paddle client token" warnNotErr />
                  <HealthRow ok={system.config.paddleWebhookSecret === true} label="Paddle webhook secret" warnNotErr />
                  <HealthRow ok={system.config.stripeWebhookSecret === true} label="Stripe webhook secret (global)" warnNotErr />
                </div>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500">
                  <span>Paddle env: <span className="font-mono font-bold">{String(system.config.paddleEnv)}</span></span>
                  <span>Demo login: <span className="font-mono font-bold">{system.config.demoLoginEnabled ? "ENABLED" : "off"}</span></span>
                </div>
              </Card>

              <Card
                title="Billing (Paddle)"
                description="Subscription revenue configuration. 'Ready for live payments' needs production env + client token + webhook secret + every monthly price ID."
              >
                <div className="mb-3 flex items-center gap-2">
                  {system.paddle.readyForLive ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Ready for live payments
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                      <ShieldAlert className="h-3.5 w-3.5" /> Not live yet — {system.paddle.env} mode
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  <HealthRow ok={system.paddle.env === "production"} label={`Environment: ${system.paddle.env}`} warnNotErr={system.paddle.env !== "production"} />
                  <HealthRow ok={system.paddle.clientToken} label="Client token" />
                  <HealthRow ok={system.paddle.webhookSecret} label="Webhook secret" />
                  <HealthRow ok={system.paddle.prices.starter} label="Price: Starter (€12/mo)" />
                  <HealthRow ok={system.paddle.prices.solo} label="Price: Solo (€29/mo)" />
                  <HealthRow ok={system.paddle.prices.business} label="Price: Business (€49/mo)" />
                  <HealthRow ok={system.paddle.prices.agency} label="Price: Agency (€129/mo)" />
                  <HealthRow ok={system.paddle.prices.starterAnnual} label="Price: Starter annual" warnNotErr />
                  <HealthRow ok={system.paddle.prices.soloAnnual} label="Price: Solo annual" warnNotErr />
                  <HealthRow ok={system.paddle.prices.businessAnnual} label="Price: Business annual" warnNotErr />
                  <HealthRow ok={system.paddle.prices.agencyAnnual} label="Price: Agency annual" warnNotErr />
                </div>
              </Card>

              <Card title="Data store" description="SQLite single-node source of truth.">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6 text-xs">
                  {[
                    { label: "Organizations", value: system.db.organizations },
                    { label: "Users", value: system.db.users },
                    { label: "Invoices", value: system.db.invoices },
                    { label: "Incoming", value: system.db.incomingInvoices },
                    { label: "Subscriptions", value: system.db.subscriptions },
                    { label: "Webhook logs", value: system.db.webhookLogs },
                  ].map((s) => (
                    <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-3">
                      <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">{s.label}</p>
                      <p className="mt-1 text-lg font-extrabold text-navy-900">{s.value}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500">
                  <span>DB file: <span className="font-mono">{system.db.fileBytes != null ? `${(system.db.fileBytes / 1_048_576).toFixed(2)} MB` : "—"}</span></span>
                  <span>Suspended orgs: <span className="font-mono font-bold">{system.counts.suspendedOrgs}</span></span>
                  <span>Trialing: <span className="font-mono font-bold">{system.counts.trialingOrgs}</span></span>
                  <span>Past-due: <span className="font-mono font-bold">{system.counts.pastDueOrgs}</span></span>
                  <span>Unverified users: <span className="font-mono font-bold">{system.counts.unverifiedUsers}</span></span>
                  <span>2FA users: <span className="font-mono font-bold">{system.counts.twoFaUsers}</span></span>
                  <span>Last webhook: <span className="font-mono">{fmtDate(system.db.lastWebhookAt)}</span></span>
                </div>
              </Card>
            </>
          ) : (
            <p className="text-xs text-slate-500">No health data.</p>
          )}
        </div>
      )}
    </div>
  );
}

function HealthRow({ ok, label, warnNotErr }: { ok: boolean; label: string; warnNotErr?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      {ok ? (
        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
      ) : warnNotErr ? (
        <ShieldAlert className="h-4 w-4 shrink-0 text-amber-500" />
      ) : (
        <XCircle className="h-4 w-4 shrink-0 text-red-600" />
      )}
      <span className={`text-xs ${ok ? "text-navy-900" : warnNotErr ? "text-amber-700" : "text-red-700"}`}>{label}</span>
    </div>
  );
}
