"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Ban,
  BarChart3,
  Bell,
  CheckCircle2,
  ChevronDown,
  Code2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Database,
  Download,
  ExternalLink,
  FileText,
  Filter,
  FileEdit,
  Flag,
  Globe2,
  HandCoins,
  Headphones,
  Hash,
  Hourglass,
  KeyRound,
  LayoutDashboard,
  Link2,
  Loader2,
  LogOut,
  Mail,
  MailCheck,
  Menu,
  MoreHorizontal,
  PanelLeftClose,
  PanelLeftOpen,
  RefreshCw,
  Search,
  Send,
  Server,
  Settings,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  TrendingDown,
  TrendingUp,
  User,
  UserCheck,
  Users,
  Webhook,
  X,
  XCircle,
  Zap,
} from "lucide-react";
import { EU_COUNTRY_MODULES } from "@norminvoice/einvoice-core/country-modules";
import { apiJson, formatMoney } from "@/components/ui";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface AdminOverview {
  kpis: {
    totalOrganizations: number;
    totalUsers: number;
    totalOutgoingInvoices: number;
    totalIncomingInvoices: number;
    estimatedMrrEur: number;
    openInquiries?: number;
  };
  organizations: OrgRow[];
  recentWebhooks: WebhookRow[];
  adminAudit: AuditRow[];
  contactInquiries?: InquiryRow[];
}

interface OrgRow {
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
}

interface WebhookRow {
  id: number;
  orgId: string;
  provider: string;
  eventType: string;
  statusCode: number;
  summary: string;
  createdAt: string;
}

interface AuditRow {
  id: number;
  actorEmail: string;
  action: string;
  targetOrgId: string | null;
  reason: string;
  createdAt: string;
}

interface InquiryRow {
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

type Section = "dashboard" | "tenants" | "inquiries" | "support" | "billing" | "rules" | "gateways" | "audit" | "system" | "security" | "incidents" | "content" | "flags" | "processing" | "partners" | "developer";

type SortDir = "asc" | "desc";
type OrgSortKey = "name" | "ownerEmail" | "planTier" | "invoiceCount" | "createdAt" | "orgStatus";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function fmtDate(s: string | null | undefined): string {
  return s ? s.slice(0, 19).replace("T", " ") : "—";
}

function fmtRelative(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`;
  return `${Math.floor(seconds / 86400)}d ${Math.floor((seconds % 86400) / 3600)}h`;
}

function planColor(tier: string): string {
  const m: Record<string, string> = {
    free: "bg-slate-100 text-slate-700",
    trial: "bg-violet-100 text-violet-800",
    starter: "bg-sky-100 text-sky-800",
    solo: "bg-blue-100 text-blue-800",
    business: "bg-emerald-100 text-emerald-800",
    agency: "bg-amber-100 text-amber-900",
  };
  return m[tier] ?? "bg-slate-100 text-slate-700";
}

function statusDot(ok: boolean): string {
  return ok ? "bg-emerald-500" : "bg-red-500";
}

function copyToClipboard(text: string) {
  void navigator.clipboard.writeText(text);
}

// ---------------------------------------------------------------------------
// Reusable components
// ---------------------------------------------------------------------------

function Modal({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode; wide?: boolean }) {
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div
        className={`relative mx-4 max-h-[85vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl ${wide ? "w-full max-w-3xl" : "w-full max-w-md"}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-4">
          <h3 className="text-sm font-bold text-navy-900">{title}</h3>
          <button type="button" onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function Badge({ children, color = "slate" }: { children: React.ReactNode; color?: string }) {
  const cls: Record<string, string> = {
    slate: "bg-slate-100 text-slate-700",
    emerald: "bg-emerald-100 text-emerald-800",
    red: "bg-red-100 text-red-700",
    amber: "bg-amber-100 text-amber-800",
    violet: "bg-violet-100 text-violet-800",
    sky: "bg-sky-100 text-sky-800",
    blue: "bg-blue-100 text-blue-800",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${cls[color] || cls.slate}`}>
      {children}
    </span>
  );
}

function StatCard({ label, value, sub, icon: Icon, trend, accent }: {
  label: string; value: string | number; sub?: string; icon?: React.ElementType; trend?: "up" | "down" | "flat"; accent?: boolean;
}) {
  return (
    <div className={`group relative overflow-hidden rounded-2xl border p-5 transition-all duration-200 hover:shadow-lg ${accent ? "border-accent-200 bg-gradient-to-br from-accent-50 to-white" : "border-slate-200 bg-white"}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">{label}</p>
          <p className={`mt-2 text-2xl font-extrabold tabular-nums ${accent ? "text-accent-600" : "text-navy-900"}`}>{value}</p>
          {sub && <p className="mt-1 text-[11px] text-slate-500">{sub}</p>}
        </div>
        <div className="flex flex-col items-end gap-2">
          {Icon && (
            <div className={`rounded-xl p-2.5 ${accent ? "bg-accent-100 text-accent-600" : "bg-slate-100 text-slate-500"}`}>
              <Icon className="h-4 w-4" />
            </div>
          )}
          {trend && trend !== "flat" && (
            <div className={`flex items-center gap-0.5 text-[11px] font-bold ${trend === "up" ? "text-emerald-600" : "text-red-600"}`}>
              {trend === "up" ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function HealthIndicator({ ok, label, warn }: { ok: boolean; label: string; warn?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white px-3 py-2.5">
      {ok ? (
        <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-sm shadow-emerald-200" />
      ) : warn ? (
        <div className="h-2.5 w-2.5 rounded-full bg-amber-500 shadow-sm shadow-amber-200" />
      ) : (
        <div className="h-2.5 w-2.5 rounded-full bg-red-500 shadow-sm shadow-red-200" />
      )}
      <span className={`text-xs font-medium ${ok ? "text-navy-900" : warn ? "text-amber-700" : "text-red-700"}`}>{label}</span>
    </div>
  );
}

function SortButton({ active, dir, onClick }: { active: boolean; dir: SortDir; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="ml-1 inline-flex text-slate-400 hover:text-navy-900">
      {!active ? <ArrowUpDown className="h-3 w-3" /> : dir === "asc" ? <ArrowUp className="h-3 w-3 text-accent-600" /> : <ArrowDown className="h-3 w-3 text-accent-600" />}
    </button>
  );
}

function EmptyRow({ cols, msg }: { cols: number; msg: string }) {
  return (
    <tr>
      <td colSpan={cols} className="px-5 py-12 text-center text-xs text-slate-500">{msg}</td>
    </tr>
  );
}

function Toast({ message, onDismiss }: { message: string; onDismiss: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDismiss, 5000);
    return () => clearTimeout(t);
  }, [onDismiss]);
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-900 shadow-lg animate-in slide-in-from-bottom-4">
      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
      <span>{message}</span>
      <button type="button" onClick={onDismiss} className="ml-2 rounded p-0.5 hover:bg-emerald-100"><X className="h-3 w-3" /></button>
    </div>
  );
}

function ErrorBanner({ message, onDismiss }: { message: string; onDismiss: () => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-800 shadow-lg animate-in slide-in-from-bottom-4">
      <XCircle className="h-4 w-4 shrink-0 text-red-600" />
      <span className="max-w-sm">{message}</span>
      <button type="button" onClick={onDismiss} className="ml-2 rounded p-0.5 hover:bg-red-100"><X className="h-3 w-3" /></button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Sidebar
// ---------------------------------------------------------------------------

const NAV_ITEMS: { id: Section; label: string; icon: React.ElementType; badge?: boolean }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "tenants", label: "Organizations", icon: Users },
  { id: "inquiries", label: "Inquiries", icon: Mail, badge: true },
  { id: "support", label: "Support Cases", icon: Headphones },
  { id: "billing", label: "Billing & Plans", icon: HandCoins },
  { id: "rules", label: "Compliance Rules", icon: Globe2 },
  { id: "gateways", label: "Gateway Logs", icon: Webhook },
  { id: "processing", label: "Doc Processing", icon: Send },
  { id: "security", label: "Security & Privacy", icon: ShieldCheck },
  { id: "incidents", label: "Incidents", icon: AlertTriangle },
  { id: "flags", label: "Feature Flags", icon: Flag },
  { id: "content", label: "Content & SEO", icon: FileEdit },
  { id: "partners", label: "Partners", icon: Link2 },
  { id: "developer", label: "Developer", icon: Code2 },
  { id: "audit", label: "Audit Trail", icon: Shield },
  { id: "system", label: "System & Config", icon: Server },
];

function Sidebar({ section, setSection, collapsed, setCollapsed, inquiryCount }: {
  section: Section; setSection: (s: Section) => void; collapsed: boolean; setCollapsed: (c: boolean) => void; inquiryCount: number;
}) {
  return (
    <aside className={`fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-slate-800 bg-navy-950 text-white transition-all duration-300 ${collapsed ? "w-16" : "w-60"}`}>
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-slate-800 px-4">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-500 text-xs font-black text-white">N</div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-sm font-bold">NormInvoice</p>
            <p className="text-[10px] text-slate-400">Control Plane</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav aria-label="Admin navigation" className="flex-1 overflow-y-auto px-2 py-4">
        <div className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setSection(item.id)}
                className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition-all duration-150 ${
                  active
                    ? "bg-accent-500/20 text-accent-400"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
                title={collapsed ? item.label : undefined}
              >
                <Icon className={`h-4 w-4 shrink-0 ${active ? "text-accent-400" : "text-slate-500 group-hover:text-white"}`} />
                {!collapsed && <span className="truncate">{item.label}</span>}
                {!collapsed && item.badge && inquiryCount > 0 && (
                  <span className="ml-auto rounded-full bg-red-500 px-1.5 py-0.5 text-[9px] font-bold text-white">{inquiryCount}</span>
                )}
                {collapsed && item.badge && inquiryCount > 0 && (
                  <span className="absolute left-10 top-1 h-2 w-2 rounded-full bg-red-500" />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Collapse toggle */}
      <div className="border-t border-slate-800 p-2">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs text-slate-500 hover:bg-white/5 hover:text-white"
        >
          {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  );
}

// ---------------------------------------------------------------------------
// Dashboard Section
// ---------------------------------------------------------------------------

function DashboardSection({ data, system, onNavigate }: { data: AdminOverview; system: SystemHealth | null; onNavigate: (s: Section) => void }) {
  const orgs = data.organizations;
  const activeOrgs = orgs.filter((o) => o.orgStatus === "ACTIVE").length;
  const suspendedOrgs = orgs.filter((o) => o.orgStatus === "SUSPENDED").length;
  const totalDocs = data.kpis.totalOutgoingInvoices + data.kpis.totalIncomingInvoices;
  const openInquiries = data.kpis.openInquiries ?? 0;
  const avgDocsPerOrg = orgs.length > 0 ? Math.round(totalDocs / orgs.length) : 0;
  const planDistribution = orgs.reduce<Record<string, number>>((acc, o) => {
    acc[o.planTier] = (acc[o.planTier] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      {/* KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Monthly Recurring Revenue" value={formatMoney(data.kpis.estimatedMrrEur, "EUR")} icon={BarChart3} accent />
        <StatCard label="Total Organizations" value={data.kpis.totalOrganizations} sub={`${activeOrgs} active · ${suspendedOrgs} suspended`} icon={Users} />
        <StatCard label="Total Documents" value={totalDocs.toLocaleString()} sub={`${data.kpis.totalOutgoingInvoices} out · ${data.kpis.totalIncomingInvoices} in`} icon={FileText} />
        <StatCard label="Total Users" value={data.kpis.totalUsers} sub={`${avgDocsPerOrg} docs/org avg`} icon={UserCheck} />
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Open Inquiries</p>
          <p className={`mt-1 text-xl font-extrabold ${openInquiries > 0 ? "text-red-600" : "text-navy-900"}`}>{openInquiries}</p>
        </div>
        {Object.entries(planDistribution).map(([plan, count]) => (
          <div key={plan} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{plan} Plan</p>
            <p className="mt-1 text-xl font-extrabold text-navy-900">{count}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Platform Status */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-bold text-navy-900">Platform Status</h3>
            <div className={`flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-bold ${
              system && system.app.nodeEnv === "production" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
            }`}>
              <div className={`h-2 w-2 rounded-full ${system ? "bg-emerald-500 animate-pulse" : "bg-slate-400"}`} />
              {system ? "Operational" : "Loading…"}
            </div>
          </div>
          {system && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <HealthIndicator ok={true} label={`Node ${system.app.nodeVersion}`} />
                <HealthIndicator ok={true} label={`Up ${fmtRelative(system.app.uptimeSeconds)}`} />
                <HealthIndicator ok={system.schedulers.recurring} label="Invoice Scheduler" />
                <HealthIndicator ok={system.schedulers.billingLifecycle} label="Billing Lifecycle" />
                <HealthIndicator ok={system.engine.reachable} label="E-Invoice Engine" warn={!system.engine.reachable} />
                <HealthIndicator ok={system.emailProvider !== "sandbox-log"} label={`Email: ${system.emailProvider}`} warn={system.emailProvider === "sandbox-log"} />
              </div>
              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => onNavigate("system")} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-[11px] font-semibold text-navy-900 hover:bg-slate-50">
                  <Settings className="h-3 w-3" /> Full System Health
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Recent Staff Activity */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-bold text-navy-900">Recent Staff Activity</h3>
            <button type="button" onClick={() => onNavigate("audit")} className="text-[11px] font-semibold text-accent-600 hover:text-accent-700">View all</button>
          </div>
          {data.adminAudit.length === 0 ? (
            <p className="py-6 text-center text-xs text-slate-500">No staff actions logged yet.</p>
          ) : (
            <div className="space-y-2">
              {data.adminAudit.slice(0, 6).map((a) => (
                <div key={a.id} className="flex items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-slate-50">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-100 text-navy-700">
                    <Shield className="h-3 w-3" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] font-semibold text-navy-900">{a.action}</p>
                    <p className="truncate text-[10px] text-slate-500">{a.actorEmail} {a.targetOrgId ? `· ${a.targetOrgId.slice(0, 12)}` : ""}</p>
                  </div>
                  <span className="shrink-0 text-[10px] text-slate-400">{fmtDate(a.createdAt).slice(5, 16)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Webhooks */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-bold text-navy-900">Recent Gateway Events</h3>
          <button type="button" onClick={() => onNavigate("gateways")} className="text-[11px] font-semibold text-accent-600 hover:text-accent-700">View all</button>
        </div>
        {data.recentWebhooks.length === 0 ? (
          <p className="py-6 text-center text-xs text-slate-500">No webhook events recorded yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  <th scope="col" className="pb-2 pr-4 text-left">Time</th>
                  <th scope="col" className="pb-2 pr-4 text-left">Provider</th>
                  <th scope="col" className="pb-2 pr-4 text-left">Event</th>
                  <th scope="col" className="pb-2 pr-4 text-left">Status</th>
                  <th scope="col" className="pb-2 text-left">Summary</th>
                </tr>
              </thead>
              <tbody>
                {data.recentWebhooks.slice(0, 5).map((w) => (
                  <tr key={w.id} className="border-b border-slate-50">
                    <td className="py-2 pr-4 font-mono text-[11px] text-slate-500">{fmtDate(w.createdAt).slice(5, 16)}</td>
                    <td className="py-2 pr-4 font-bold uppercase text-navy-900">{w.provider}</td>
                    <td className="py-2 pr-4 font-mono text-slate-700">{w.eventType}</td>
                    <td className="py-2 pr-4">
                      {w.statusCode < 300 ? (
                        <span className="inline-flex items-center gap-1 font-mono font-bold text-emerald-700"><CheckCircle2 className="h-3 w-3" />{w.statusCode}</span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-mono font-bold text-red-700"><XCircle className="h-3 w-3" />{w.statusCode}</span>
                      )}
                    </td>
                    <td className="py-2 text-slate-600">{w.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Tenant Manager Section
// ---------------------------------------------------------------------------

function TenantSection({ data, toast: showToast, setError, reload }: {
  data: AdminOverview; toast: (msg: string) => void; setError: (msg: string) => void; reload: () => Promise<void>;
}) {
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<OrgSortKey>("createdAt");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [statusFilter, setStatusFilter] = useState<"all" | "ACTIVE" | "SUSPENDED">("all");
  const [planFilter, setPlanFilter] = useState<string>("all");
  const [page, setPage] = useState(0);
  const [expandedOrg, setExpandedOrg] = useState<string | null>(null);
  const [orgDetail, setOrgDetail] = useState<Record<string, OrgDetail>>({});
  const [detailLoading, setDetailLoading] = useState<string | null>(null);
  const [savingOrg, setSavingOrg] = useState<string | null>(null);
  const [modalAction, setModalAction] = useState<{ type: string; orgId: string; orgName: string; current?: string } | null>(null);
  const [modalInput, setModalInput] = useState("");
  const pageSize = 15;

  const q = search.trim().toLowerCase();
  const filtered = useMemo(() => {
    let orgs = data.organizations;
    if (q) {
      orgs = orgs.filter(
        (o) => o.name.toLowerCase().includes(q) || o.ownerEmail.toLowerCase().includes(q) || o.id.toLowerCase().includes(q) || o.planTier.includes(q)
      );
    }
    if (statusFilter !== "all") orgs = orgs.filter((o) => o.orgStatus === statusFilter);
    if (planFilter !== "all") orgs = orgs.filter((o) => o.planTier === planFilter);
    orgs = [...orgs].sort((a, b) => {
      const m = sortDir === "asc" ? 1 : -1;
      if (sortKey === "name") return a.name.localeCompare(b.name) * m;
      if (sortKey === "ownerEmail") return a.ownerEmail.localeCompare(b.ownerEmail) * m;
      if (sortKey === "planTier") return a.planTier.localeCompare(b.planTier) * m;
      if (sortKey === "invoiceCount") return (a.invoiceCount - b.invoiceCount) * m;
      if (sortKey === "orgStatus") return a.orgStatus.localeCompare(b.orgStatus) * m;
      return (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()) * m;
    });
    return orgs;
  }, [data.organizations, q, statusFilter, planFilter, sortKey, sortDir]);

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paged = filtered.slice(page * pageSize, (page + 1) * pageSize);
  const plans = [...new Set(data.organizations.map((o) => o.planTier))].sort();

  function toggleSort(key: OrgSortKey) {
    if (sortKey === key) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("asc"); }
  }

  async function loadOrgDetail(orgId: string) {
    setDetailLoading(orgId);
    try {
      const d = await apiJson<OrgDetail>(`/api/v1/admin/org?orgId=${encodeURIComponent(orgId)}`);
      setOrgDetail((prev) => ({ ...prev, [orgId]: d }));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load detail");
    } finally {
      setDetailLoading(null);
    }
  }

  async function toggleExpand(orgId: string) {
    if (expandedOrg === orgId) { setExpandedOrg(null); return; }
    setExpandedOrg(orgId);
    if (!orgDetail[orgId]) await loadOrgDetail(orgId);
  }

  async function updateOrgPlan(orgId: string, planTier: string) {
    setSavingOrg(orgId);
    try {
      await apiJson("/api/v1/admin/overview", {
        method: "PATCH",
        body: JSON.stringify({ orgId, action: "PLAN_OVERRIDE", planTier, reason: "Staff plan override" }),
      });
      showToast(`Plan updated to ${planTier.toUpperCase()}`);
      await reload();
    } catch (e) { setError(e instanceof Error ? e.message : "Update failed"); } finally { setSavingOrg(null); }
  }

  async function executeModalAction() {
    if (!modalAction) return;
    const { type, orgId } = modalAction;
    const reason = modalInput.trim();

    if (type === "SUSPEND" || type === "REACTIVATE") {
      if (reason.length < 5) { setError("Reason must be at least 5 characters."); return; }
      setSavingOrg(orgId);
      try {
        await apiJson("/api/v1/admin/overview", { method: "PATCH", body: JSON.stringify({ orgId, action: type, reason }) });
        showToast(`Tenant ${type === "SUSPEND" ? "suspended" : "reactivated"} (reason logged).`);
        await reload();
      } catch (e) { setError(e instanceof Error ? e.message : "Action failed"); } finally { setSavingOrg(null); }
    } else if (type === "EXTEND_TRIAL" || type === "GRANT_GRACE") {
      const days = Math.floor(Number(reason));
      if (!Number.isFinite(days) || days <= 0) { setError("Enter a positive number of days."); return; }
      setSavingOrg(orgId);
      try {
        await apiJson("/api/v1/admin/overview", { method: "PATCH", body: JSON.stringify({ orgId, action: type, days }) });
        showToast(`${type === "EXTEND_TRIAL" ? "Trial extended" : "Grace granted"} by ${days} day(s).`);
        await Promise.all([reload(), loadOrgDetail(orgId)]);
      } catch (e) { setError(e instanceof Error ? e.message : "Action failed"); } finally { setSavingOrg(null); }
    }

    setModalAction(null);
    setModalInput("");
  }

  async function userAction(orgId: string, userId: string, action: "RESET_2FA" | "FORCE_VERIFY", email: string) {
    setSavingOrg(userId);
    try {
      await apiJson("/api/v1/admin/overview", { method: "PATCH", body: JSON.stringify({ action, userId }) });
      showToast(`${action === "RESET_2FA" ? "2FA reset" : "Email verified"} for ${email}`);
      await loadOrgDetail(orgId);
    } catch (e) { setError(e instanceof Error ? e.message : "Action failed"); } finally { setSavingOrg(null); }
  }

  function exportCSV() {
    const header = "ID,Name,Owner,Plan,Status,Invoices,Incoming,Quota,Used,Created\n";
    const rows = filtered.map((o) =>
      `"${o.id}","${o.name}","${o.ownerEmail}",${o.planTier},${o.orgStatus},${o.invoiceCount},${o.incomingCount},${o.monthlyQuota},${o.monthlyUsed},"${o.createdAt}"`
    ).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `norminvoice-tenants-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <Modal open={!!modalAction} onClose={() => { setModalAction(null); setModalInput(""); }} title={
        modalAction?.type === "SUSPEND" ? `Suspend ${modalAction.orgName}` :
        modalAction?.type === "REACTIVATE" ? `Reactivate ${modalAction.orgName}` :
        modalAction?.type === "EXTEND_TRIAL" ? `Extend Trial — ${modalAction.orgName}` :
        modalAction?.type === "GRANT_GRACE" ? `Grant Grace Period — ${modalAction.orgName}` : "Action"
      }>
        <div className="space-y-4">
          {(modalAction?.type === "SUSPEND" || modalAction?.type === "REACTIVATE") && (
            <>
              <p className="text-xs text-slate-600">
                {modalAction.type === "SUSPEND"
                  ? "This will immediately suspend all access for this organization. A mandatory reason code is required."
                  : "This will restore full access for this organization. A mandatory reason code is required."}
              </p>
              <div>
                <label className="text-xs font-semibold text-navy-800">Reason (min 5 characters)</label>
                <input value={modalInput} onChange={(e) => setModalInput(e.target.value)} placeholder="Enter reason code…"
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-100"
                />
              </div>
            </>
          )}
          {(modalAction?.type === "EXTEND_TRIAL" || modalAction?.type === "GRANT_GRACE") && (
            <>
              <p className="text-xs text-slate-600">
                {modalAction.type === "EXTEND_TRIAL" ? "Extend the trial period by the specified number of days." : "Grant a payment grace period in days."}
              </p>
              <div>
                <label className="text-xs font-semibold text-navy-800">Days</label>
                <input type="number" value={modalInput} onChange={(e) => setModalInput(e.target.value)}
                  placeholder={modalAction.type === "EXTEND_TRIAL" ? "15" : "5"} min={1}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-100"
                />
              </div>
            </>
          )}
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => { setModalAction(null); setModalInput(""); }}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-navy-900 hover:bg-slate-50">
              Cancel
            </button>
            <button type="button" onClick={() => void executeModalAction()} disabled={savingOrg !== null}
              className={`rounded-xl px-4 py-2 text-xs font-bold text-white ${
                modalAction?.type === "SUSPEND" ? "bg-red-600 hover:bg-red-700" : "bg-accent-500 hover:bg-accent-600"
              } disabled:opacity-50`}>
              {savingOrg ? <Loader2 className="h-3 w-3 animate-spin" /> : "Confirm"}
            </button>
          </div>
        </div>
      </Modal>

      <div className="space-y-4">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(0); }}
              placeholder="Search by name, email, ID or plan…" aria-label="Search organizations"
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-xs text-navy-900 placeholder:text-slate-400 focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-100"
            />
          </div>
          <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value as any); setPage(0); }}
            aria-label="Filter by status" className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-navy-900">
            <option value="all">All Status</option>
            <option value="ACTIVE">Active</option>
            <option value="SUSPENDED">Suspended</option>
          </select>
          <select value={planFilter} onChange={(e) => { setPlanFilter(e.target.value); setPage(0); }}
            aria-label="Filter by plan" className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-navy-900">
            <option value="all">All Plans</option>
            {plans.map((p) => <option key={p} value={p}>{p.toUpperCase()}</option>)}
          </select>
          <button type="button" onClick={exportCSV} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-navy-900 hover:bg-slate-50">
            <Download className="h-3.5 w-3.5" /> Export CSV
          </button>
        </div>

        {/* Count bar */}
        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <span>{filtered.length} organization{filtered.length !== 1 ? "s" : ""}{q || statusFilter !== "all" || planFilter !== "all" ? ` (filtered from ${data.organizations.length})` : ""}</span>
          {totalPages > 1 && <span>Page {page + 1} of {totalPages}</span>}
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-xs">
            <thead className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th scope="col" className="px-5 py-3 text-left">
                  Organization <SortButton active={sortKey === "name"} dir={sortDir} onClick={() => toggleSort("name")} />
                </th>
                <th scope="col" className="px-5 py-3 text-left">
                  Owner <SortButton active={sortKey === "ownerEmail"} dir={sortDir} onClick={() => toggleSort("ownerEmail")} />
                </th>
                <th scope="col" className="px-5 py-3 text-left">
                  Plan <SortButton active={sortKey === "planTier"} dir={sortDir} onClick={() => toggleSort("planTier")} />
                </th>
                <th scope="col" className="px-5 py-3 text-left">
                  Status <SortButton active={sortKey === "orgStatus"} dir={sortDir} onClick={() => toggleSort("orgStatus")} />
                </th>
                <th scope="col" className="px-5 py-3 text-left">
                  Docs <SortButton active={sortKey === "invoiceCount"} dir={sortDir} onClick={() => toggleSort("invoiceCount")} />
                </th>
                <th scope="col" className="px-5 py-3 text-left">GoBD</th>
                <th scope="col" className="px-5 py-3 text-left">
                  Created <SortButton active={sortKey === "createdAt"} dir={sortDir} onClick={() => toggleSort("createdAt")} />
                </th>
                <th scope="col" className="px-5 py-3 text-right">Controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paged.length === 0 ? (
                <EmptyRow cols={8} msg="No organizations match your filters." />
              ) : paged.map((org) => {
                const open = expandedOrg === org.id;
                const detail = orgDetail[org.id];
                return (
                  <React.Fragment key={org.id}>
                    <tr className="cursor-pointer transition-colors hover:bg-slate-50" onClick={() => void toggleExpand(org.id)}>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          {open ? <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-400" /> : <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />}
                          <div>
                            <p className="font-bold text-navy-900">{org.name}</p>
                            <button type="button" onClick={(e) => { e.stopPropagation(); copyToClipboard(org.id); }} className="group inline-flex items-center gap-1 font-mono text-[10px] text-slate-400 hover:text-accent-600">
                              {org.id.slice(0, 12)}… <Copy className="h-2.5 w-2.5 opacity-0 group-hover:opacity-100" />
                            </button>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-slate-700">{org.ownerEmail}</td>
                      <td className="px-5 py-3">
                        <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${planColor(org.planTier)}`}>{org.planTier}</span>
                      </td>
                      <td className="px-5 py-3">
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          org.orgStatus === "SUSPENDED" ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-800"
                        }`}>
                          <div className={`h-1.5 w-1.5 rounded-full ${org.orgStatus === "SUSPENDED" ? "bg-red-500" : "bg-emerald-500"}`} />
                          {org.orgStatus}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <span className="font-mono text-slate-800">{org.invoiceCount}</span>
                        <span className="text-slate-400"> / {org.incomingCount}</span>
                        <p className="text-[10px] text-slate-400">{org.monthlyUsed}/{org.monthlyQuota} mo</p>
                      </td>
                      <td className="px-5 py-3">
                        {org.gobdChainVerified ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700"><ShieldCheck className="h-3.5 w-3.5" /> OK</span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-red-700"><ShieldAlert className="h-3.5 w-3.5" /> Broken</span>
                        )}
                      </td>
                      <td className="px-5 py-3 font-mono text-[11px] text-slate-500">{org.createdAt.slice(0, 10)}</td>
                      <td className="px-5 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="inline-flex items-center gap-2">
                          <select disabled={savingOrg === org.id} value={org.planTier}
                            onChange={(e) => void updateOrgPlan(org.id, e.target.value)}
                            aria-label="Plan tier" className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-[11px] font-bold uppercase">
                            <option value="free">FREE</option>
                            <option value="trial">TRIAL</option>
                            <option value="starter">STARTER</option>
                            <option value="solo">SOLO</option>
                            <option value="business">BUSINESS</option>
                            <option value="agency">AGENCY</option>
                          </select>
                          <button type="button" disabled={savingOrg === org.id}
                            onClick={() => setModalAction({ type: org.orgStatus === "SUSPENDED" ? "REACTIVATE" : "SUSPEND", orgId: org.id, orgName: org.name, current: org.orgStatus })}
                            className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold ${
                              org.orgStatus === "SUSPENDED" ? "border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100" : "border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                            }`}>
                            <Ban className="h-3 w-3" /> {org.orgStatus === "SUSPENDED" ? "Reactivate" : "Suspend"}
                          </button>
                        </div>
                      </td>
                    </tr>
                    {open && (
                      <tr className="bg-slate-50/80">
                        <td colSpan={8} className="px-5 py-4">
                          {detailLoading === org.id && !detail ? (
                            <div className="flex items-center gap-2 py-4 text-xs text-slate-500">
                              <Loader2 className="h-3.5 w-3.5 animate-spin text-accent-500" /> Loading tenant detail…
                            </div>
                          ) : detail ? (
                            <div className="space-y-5">
                              {/* Billing info + lifecycle actions */}
                              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                                <div className="rounded-xl border border-slate-200 bg-white p-4">
                                  <h4 className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Billing & Lifecycle</h4>
                                  {detail.billing ? (
                                    <div className="space-y-2 text-[11px]">
                                      <div className="flex justify-between"><span className="text-slate-500">Status</span><span className="font-bold text-navy-900">{detail.billing.status}</span></div>
                                      <div className="flex justify-between"><span className="text-slate-500">Plan</span><span className="font-bold text-navy-900">{detail.billing.planTier}</span></div>
                                      <div className="flex justify-between"><span className="text-slate-500">Quota</span><span className="font-mono">{detail.billing.monthlyQuota}/mo</span></div>
                                      <div className="flex justify-between"><span className="text-slate-500">Trial Ends</span><span className="font-mono">{fmtDate(detail.billing.trialEndsAt)}</span></div>
                                      <div className="flex justify-between"><span className="text-slate-500">Grace Until</span><span className="font-mono">{fmtDate(detail.billing.graceUntil)}</span></div>
                                      <div className="flex justify-between"><span className="text-slate-500">Suspended</span><span className="font-mono">{fmtDate(detail.billing.suspendedAt)}</span></div>
                                      <div className="flex justify-between"><span className="text-slate-500">Last Reminder</span><span className="font-mono">{fmtDate(detail.billing.lastReminderAt)}</span></div>
                                    </div>
                                  ) : <p className="text-[11px] text-slate-500">No billing record.</p>}
                                  <div className="mt-4 flex flex-wrap gap-2">
                                    <button type="button" disabled={savingOrg === org.id} onClick={() => { setModalAction({ type: "EXTEND_TRIAL", orgId: org.id, orgName: org.name }); setModalInput("15"); }}
                                      className="inline-flex items-center gap-1 rounded-lg border border-accent-200 bg-accent-50 px-2.5 py-1.5 text-[11px] font-bold text-accent-700 hover:bg-accent-100">
                                      <Clock className="h-3 w-3" /> Extend Trial
                                    </button>
                                    <button type="button" disabled={savingOrg === org.id} onClick={() => { setModalAction({ type: "GRANT_GRACE", orgId: org.id, orgName: org.name }); setModalInput("5"); }}
                                      className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[11px] font-bold text-amber-800 hover:bg-amber-100">
                                      <Hourglass className="h-3 w-3" /> Grant Grace
                                    </button>
                                  </div>
                                </div>

                                {/* Members */}
                                <div className="rounded-xl border border-slate-200 bg-white p-4">
                                  <h4 className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Members ({detail.members.length})</h4>
                                  <div className="space-y-2">
                                    {detail.members.map((mbr) => (
                                      <div key={mbr.userId} className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-3 py-2">
                                        <div>
                                          <p className="text-[11px] font-bold text-navy-900">{mbr.email}</p>
                                          <p className="text-[10px] text-slate-500">{mbr.fullName || "—"} · {mbr.role}</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                          <Badge color={mbr.emailVerified ? "emerald" : "amber"}>{mbr.emailVerified ? "Verified" : "Unverified"}</Badge>
                                          <Badge color={mbr.totpEnabled ? "blue" : "slate"}>{mbr.totpEnabled ? "2FA" : "No 2FA"}</Badge>
                                          <div className="flex gap-1">
                                            {mbr.totpEnabled && (
                                              <button type="button" disabled={savingOrg === mbr.userId} onClick={() => void userAction(org.id, mbr.userId, "RESET_2FA", mbr.email)}
                                                className="rounded-lg border border-red-200 bg-red-50 p-1 text-red-600 hover:bg-red-100" title="Reset 2FA">
                                                <KeyRound className="h-3 w-3" />
                                              </button>
                                            )}
                                            {!mbr.emailVerified && (
                                              <button type="button" disabled={savingOrg === mbr.userId} onClick={() => void userAction(org.id, mbr.userId, "FORCE_VERIFY", mbr.email)}
                                                className="rounded-lg border border-emerald-200 bg-emerald-50 p-1 text-emerald-600 hover:bg-emerald-100" title="Force verify email">
                                                <MailCheck className="h-3 w-3" />
                                              </button>
                                            )}
                                          </div>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>

                              {/* Recent org activity */}
                              {detail.recentAudit.length > 0 && (
                                <div className="rounded-xl border border-slate-200 bg-white p-4">
                                  <h4 className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Recent Activity</h4>
                                  <div className="space-y-1.5">
                                    {detail.recentAudit.slice(0, 8).map((a) => (
                                      <div key={a.id} className="flex items-center gap-3 rounded-lg px-2 py-1 text-[11px] hover:bg-slate-50">
                                        <span className="shrink-0 font-mono text-slate-400">{fmtDate(a.createdAt).slice(5, 16)}</span>
                                        <span className="font-semibold text-navy-900">{a.eventType}</span>
                                        {a.invoiceNumber && <span className="font-mono text-slate-500">{a.invoiceNumber}</span>}
                                        <span className="text-slate-500">{a.actorEmail}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          ) : <p className="py-4 text-xs text-slate-500">No detail available.</p>}
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between">
            <button type="button" disabled={page === 0} onClick={() => setPage(page - 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 disabled:opacity-50">
              <ChevronLeft className="h-3 w-3" /> Previous
            </button>
            <div className="flex gap-1">
              {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                const p = totalPages <= 7 ? i : i < 3 ? i : i < 5 ? Math.max(page - 1 + (i - 3), 3) : totalPages - (7 - i);
                return (
                  <button type="button" key={p} onClick={() => setPage(p)}
                    className={`h-8 w-8 rounded-lg text-xs font-bold ${page === p ? "bg-navy-900 text-white" : "text-slate-600 hover:bg-slate-100"}`}>
                    {p + 1}
                  </button>
                );
              })}
            </div>
            <button type="button" disabled={page >= totalPages - 1} onClick={() => setPage(page + 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 disabled:opacity-50">
              Next <ChevronRight className="h-3 w-3" />
            </button>
          </div>
        )}
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------
// Inquiry Manager Section
// ---------------------------------------------------------------------------

function InquirySection({ data, toast: showToast, setError, reload }: {
  data: AdminOverview; toast: (msg: string) => void; setError: (msg: string) => void; reload: () => Promise<void>;
}) {
  const inquiries = data.contactInquiries ?? [];
  const [filter, setFilter] = useState<"all" | "OPEN" | "IN_REVIEW" | "RESOLVED">("all");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [saving, setSaving] = useState<string | null>(null);

  const filtered = filter === "all" ? inquiries : inquiries.filter((i) => i.status === filter);

  async function updateStatus(id: string, status: "OPEN" | "IN_REVIEW" | "RESOLVED") {
    setSaving(id);
    try {
      await apiJson("/api/v1/admin/overview", { method: "PATCH", body: JSON.stringify({ action: "UPDATE_INQUIRY", inquiryId: id, inquiryStatus: status }) });
      showToast(`Inquiry updated to ${status}`);
      await reload();
    } catch (e) { setError(e instanceof Error ? e.message : "Update failed"); } finally { setSaving(null); }
  }

  const statusColor = (s: string) => s === "OPEN" ? "red" : s === "IN_REVIEW" ? "amber" : "emerald";
  const counts = { all: inquiries.length, OPEN: inquiries.filter((i) => i.status === "OPEN").length, IN_REVIEW: inquiries.filter((i) => i.status === "IN_REVIEW").length, RESOLVED: inquiries.filter((i) => i.status === "RESOLVED").length };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(["all", "OPEN", "IN_REVIEW", "RESOLVED"] as const).map((f) => (
          <button type="button" key={f} onClick={() => setFilter(f)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${filter === f ? "bg-navy-900 text-white" : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"}`}>
            {f === "all" ? "All" : f.replace("_", " ")}
            <span className={`rounded-full px-1.5 py-0.5 text-[9px] ${filter === f ? "bg-white/20" : "bg-slate-100"}`}>{counts[f]}</span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <Mail className="mx-auto h-8 w-8 text-slate-300" />
          <p className="mt-3 text-sm font-bold text-navy-900">No inquiries</p>
          <p className="mt-1 text-xs text-slate-500">No contact inquiries match this filter.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((inq) => (
            <div key={inq.id} className="rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-md">
              <div className="flex items-start gap-4 px-5 py-4 cursor-pointer" onClick={() => setExpanded(expanded === inq.id ? null : inq.id)}>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-100 text-navy-700">
                  <User className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-bold text-navy-900">{inq.name}</p>
                    <Badge color={statusColor(inq.status)}>{inq.status.replace("_", " ")}</Badge>
                    <span className="rounded-full bg-navy-50 px-2 py-0.5 text-[10px] font-bold uppercase text-navy-800">{inq.topic}</span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-600">{inq.email} {inq.company ? `· ${inq.company}` : ""} {inq.country ? `· ${inq.country}` : ""}</p>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-700">{inq.message}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-mono text-[10px] text-slate-400">{fmtDate(inq.createdAt).slice(0, 16)}</p>
                  <ChevronDown className={`ml-auto mt-1 h-4 w-4 text-slate-400 transition-transform ${expanded === inq.id ? "rotate-180" : ""}`} />
                </div>
              </div>
              {expanded === inq.id && (
                <div className="border-t border-slate-100 px-5 py-4">
                  <p className="whitespace-pre-wrap text-xs text-slate-700">{inq.message}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-[11px] text-slate-500">
                      {inq.marketingOptIn && <Badge color="sky">Marketing opt-in</Badge>}
                    </div>
                    <div className="flex gap-2">
                      {(["OPEN", "IN_REVIEW", "RESOLVED"] as const).filter((s) => s !== inq.status).map((s) => (
                        <button type="button" key={s} disabled={saving === inq.id} onClick={() => void updateStatus(inq.id, s)}
                          className={`rounded-lg px-3 py-1.5 text-[11px] font-bold ${
                            s === "RESOLVED" ? "border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100" :
                            s === "IN_REVIEW" ? "border border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100" :
                            "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                          }`}>
                          {s.replace("_", " ")}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Rules Section
// ---------------------------------------------------------------------------

function RulesSection() {
  const [search, setSearch] = useState("");
  const q = search.trim().toLowerCase();
  const filtered = q ? EU_COUNTRY_MODULES.filter((m) => m.code.toLowerCase().includes(q) || m.name.toLowerCase().includes(q)) : EU_COUNTRY_MODULES;

  return (
    <div className="space-y-4">
      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Filter countries…" aria-label="Filter countries"
          className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-xs text-navy-900 placeholder:text-slate-400 focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-100"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((m) => (
          <div key={m.code} className="rounded-2xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-lg font-extrabold text-navy-900">{m.code}</p>
                <p className="text-xs font-semibold text-slate-700">{m.name}</p>
              </div>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                m.status === "LIVE_CORE" ? "bg-emerald-100 text-emerald-800" :
                m.status === "PARTNER_ADAPTER" ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"
              }`}>{m.status}</span>
            </div>
            <div className="mt-3 space-y-1.5 text-[11px]">
              <div className="flex justify-between"><span className="text-slate-500">Ruleset</span><span className="text-right font-mono text-navy-900">{m.rulesetVersion.slice(0, 25)}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Effective</span><span className="font-mono text-slate-700">{m.effectiveDate}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Confidence</span><span className="font-bold text-navy-900">{m.confidence}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Retention</span><span className="font-mono">{m.retentionYears}y</span></div>
            </div>
            <a href={m.sourceUrl} target="_blank" rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-accent-600 hover:text-accent-700 hover:underline">
              Official source <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Gateway Telemetry Section
// ---------------------------------------------------------------------------

function GatewaySection({ data }: { data: AdminOverview }) {
  const [providerFilter, setProviderFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "success" | "error">("all");
  const webhooks = data.recentWebhooks;
  const providers = [...new Set(webhooks.map((w) => w.provider))].sort();

  const filtered = webhooks.filter((w) => {
    if (providerFilter !== "all" && w.provider !== providerFilter) return false;
    if (statusFilter === "success" && w.statusCode >= 300) return false;
    if (statusFilter === "error" && w.statusCode < 300) return false;
    return true;
  });

  const successRate = webhooks.length > 0 ? Math.round((webhooks.filter((w) => w.statusCode < 300).length / webhooks.length) * 100) : 0;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total Events" value={webhooks.length} icon={Webhook} />
        <StatCard label="Success Rate" value={`${successRate}%`} icon={CheckCircle2} />
        <StatCard label="Providers" value={providers.length} icon={Zap} />
      </div>

      <div className="flex flex-wrap gap-3">
        <select value={providerFilter} onChange={(e) => setProviderFilter(e.target.value)}
          aria-label="Filter by provider" className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-navy-900">
          <option value="all">All Providers</option>
          {providers.map((p) => <option key={p} value={p}>{p.toUpperCase()}</option>)}
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as any)}
          aria-label="Filter by webhook status" className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-navy-900">
          <option value="all">All Status</option>
          <option value="success">Success (2xx)</option>
          <option value="error">Error (3xx+)</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-xs">
          <thead className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            <tr>
              <th scope="col" className="px-5 py-3 text-left">Time</th>
              <th scope="col" className="px-5 py-3 text-left">Org</th>
              <th scope="col" className="px-5 py-3 text-left">Provider</th>
              <th scope="col" className="px-5 py-3 text-left">Event</th>
              <th scope="col" className="px-5 py-3 text-left">HTTP</th>
              <th scope="col" className="px-5 py-3 text-left">Summary</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 ? <EmptyRow cols={6} msg="No webhook events match your filters." /> : filtered.map((w) => (
              <tr key={w.id} className="hover:bg-slate-50">
                <td className="px-5 py-2.5 font-mono text-[11px] text-slate-500">{fmtDate(w.createdAt)}</td>
                <td className="px-5 py-2.5 font-mono text-[11px] text-slate-700">{w.orgId.slice(0, 12)}…</td>
                <td className="px-5 py-2.5 font-bold uppercase text-navy-900">{w.provider}</td>
                <td className="px-5 py-2.5 font-mono text-slate-700">{w.eventType}</td>
                <td className="px-5 py-2.5">
                  {w.statusCode < 300 ? (
                    <span className="inline-flex items-center gap-1 font-mono font-bold text-emerald-700"><CheckCircle2 className="h-3 w-3" />{w.statusCode}</span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-mono font-bold text-red-700"><XCircle className="h-3 w-3" />{w.statusCode}</span>
                  )}
                </td>
                <td className="px-5 py-2.5 max-w-xs truncate text-slate-600">{w.summary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Audit Log Section
// ---------------------------------------------------------------------------

function AuditSection({ data }: { data: AdminOverview }) {
  const [search, setSearch] = useState("");
  const [actionFilter, setActionFilter] = useState<string>("all");
  const audit = data.adminAudit;
  const actions = [...new Set(audit.map((a) => a.action))].sort();
  const q = search.trim().toLowerCase();

  const filtered = audit.filter((a) => {
    if (actionFilter !== "all" && a.action !== actionFilter) return false;
    if (q && !a.actorEmail.toLowerCase().includes(q) && !a.action.toLowerCase().includes(q) && !a.reason.toLowerCase().includes(q) && !(a.targetOrgId || "").toLowerCase().includes(q)) return false;
    return true;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search audit log…" aria-label="Search audit log"
            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-xs text-navy-900 placeholder:text-slate-400 focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-100"
          />
        </div>
        <select value={actionFilter} onChange={(e) => setActionFilter(e.target.value)}
          aria-label="Filter by action" className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-navy-900">
          <option value="all">All Actions</option>
          {actions.map((a) => <option key={a} value={a}>{a}</option>)}
        </select>
      </div>

      <p className="text-[11px] text-slate-500">{filtered.length} audit event{filtered.length !== 1 ? "s" : ""}</p>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-xs">
          <thead className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            <tr>
              <th scope="col" className="px-5 py-3 text-left">Time</th>
              <th scope="col" className="px-5 py-3 text-left">Staff Actor</th>
              <th scope="col" className="px-5 py-3 text-left">Action</th>
              <th scope="col" className="px-5 py-3 text-left">Target Org</th>
              <th scope="col" className="px-5 py-3 text-left">Reason</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 ? <EmptyRow cols={5} msg="No audit entries match your filters." /> : filtered.map((a) => (
              <tr key={a.id} className="hover:bg-slate-50">
                <td className="px-5 py-2.5 font-mono text-[11px] text-slate-500">{fmtDate(a.createdAt)}</td>
                <td className="px-5 py-2.5 font-semibold text-navy-900">{a.actorEmail}</td>
                <td className="px-5 py-2.5"><span className="rounded-full bg-navy-100 px-2 py-0.5 font-mono text-[10px] font-bold text-navy-800">{a.action}</span></td>
                <td className="px-5 py-2.5 font-mono text-[11px] text-slate-600">{a.targetOrgId || "—"}</td>
                <td className="px-5 py-2.5 max-w-xs truncate text-slate-600">{a.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// System & Config Section
// ---------------------------------------------------------------------------

function SystemSection({ system, loading, onRefresh, onTestEmail, emailTesting }: {
  system: SystemHealth | null; loading: boolean; onRefresh: () => void; onTestEmail: () => void; emailTesting: boolean;
}) {
  if (loading && !system) {
    return (
      <div className="flex items-center gap-2 py-16 text-sm text-slate-500">
        <Loader2 className="h-4 w-4 animate-spin text-accent-500" /> Loading system diagnostics…
      </div>
    );
  }
  if (!system) return <p className="py-8 text-xs text-slate-500">System health unavailable.</p>;

  const uptimeStr = fmtRelative(system.app.uptimeSeconds);

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button type="button" onClick={onRefresh} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-navy-900 hover:bg-slate-50">
          <RefreshCw className="h-3.5 w-3.5" /> Refresh
        </button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Environment" value={system.app.nodeEnv} icon={Terminal} accent={system.app.nodeEnv === "production"} />
        <StatCard label="Uptime" value={uptimeStr} icon={Clock} />
        <StatCard label="Node.js" value={system.app.nodeVersion} icon={Server} />
        <StatCard label="Email Provider" value={system.emailProvider} icon={Mail} accent={system.emailProvider !== "sandbox-log"} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Services */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="mb-4 text-sm font-bold text-navy-900">Services</h3>
          <div className="space-y-2">
            <HealthIndicator ok={system.schedulers.recurring} label="Recurring-invoice scheduler" />
            <HealthIndicator ok={system.schedulers.billingLifecycle} label="Billing lifecycle (reminder → lock → grace)" />
            <HealthIndicator ok={system.engine.reachable} label={`E-invoice engine${system.engine.url ? ` (${system.engine.url})` : ""}`} warn={!system.engine.reachable} />
          </div>
          <div className="mt-4 border-t border-slate-100 pt-4">
            <button type="button" disabled={emailTesting} onClick={onTestEmail}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-[11px] font-bold text-navy-900 hover:bg-slate-50 disabled:opacity-50">
              {emailTesting ? <Loader2 className="h-3 w-3 animate-spin" /> : <Mail className="h-3 w-3" />}
              Send test email to me
            </button>
            {system.emailProvider === "sandbox-log" && (
              <p className="mt-2 text-[11px] text-amber-700">No SMTP/Resend configured — test emails only log, don&apos;t deliver.</p>
            )}
          </div>
        </div>

        {/* Config presence */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="mb-4 text-sm font-bold text-navy-900">Configuration</h3>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <HealthIndicator ok={system.config.authSecret === true} label="AUTH_SECRET" />
            <HealthIndicator ok={system.config.staffAuthSecret === true} label="STAFF_AUTH_SECRET" />
            <HealthIndicator ok={system.config.encryptionKey === true} label="APP_ENCRYPTION_KEY" />
            <HealthIndicator ok={system.config.emailFrom === true} label="EMAIL_FROM" />
            <HealthIndicator ok={system.config.smtp === true || system.config.resend === true} label="SMTP / Resend" warn={system.config.smtp !== true && system.config.resend !== true} />
            <HealthIndicator ok={system.config.anthropic === true} label="ANTHROPIC_API_KEY" warn={system.config.anthropic !== true} />
            <HealthIndicator ok={system.config.paddleClientToken === true} label="Paddle Token" warn={system.config.paddleClientToken !== true} />
            <HealthIndicator ok={system.config.paddleWebhookSecret === true} label="Paddle Webhook" warn={system.config.paddleWebhookSecret !== true} />
            <HealthIndicator ok={system.config.stripeWebhookSecret === true} label="Stripe Webhook" warn={system.config.stripeWebhookSecret !== true} />
          </div>
          <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-slate-500">
            <span>Paddle: <span className="font-mono font-bold text-navy-900">{String(system.config.paddleEnv)}</span></span>
            <span>Demo login: <span className="font-mono font-bold">{system.config.demoLoginEnabled ? "ON" : "off"}</span></span>
          </div>
        </div>
      </div>

      {/* Billing (Paddle) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-bold text-navy-900">Billing (Paddle)</h3>
          {system.paddle.readyForLive ? (
            <Badge color="emerald"><CheckCircle2 className="h-3 w-3" /> Ready for live payments</Badge>
          ) : (
            <Badge color="amber"><AlertTriangle className="h-3 w-3" /> Not live — {system.paddle.env} mode</Badge>
          )}
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          <HealthIndicator ok={system.paddle.env === "production"} label={`Env: ${system.paddle.env}`} warn={system.paddle.env !== "production"} />
          <HealthIndicator ok={system.paddle.clientToken} label="Client token" />
          <HealthIndicator ok={system.paddle.webhookSecret} label="Webhook secret" />
          <HealthIndicator ok={system.paddle.prices.starter} label="Starter €12/mo" />
          <HealthIndicator ok={system.paddle.prices.solo} label="Solo €29/mo" />
          <HealthIndicator ok={system.paddle.prices.business} label="Business €49/mo" />
          <HealthIndicator ok={system.paddle.prices.agency} label="Agency €129/mo" />
          <HealthIndicator ok={system.paddle.prices.starterAnnual} label="Starter annual" warn={!system.paddle.prices.starterAnnual} />
          <HealthIndicator ok={system.paddle.prices.soloAnnual} label="Solo annual" warn={!system.paddle.prices.soloAnnual} />
          <HealthIndicator ok={system.paddle.prices.businessAnnual} label="Business annual" warn={!system.paddle.prices.businessAnnual} />
          <HealthIndicator ok={system.paddle.prices.agencyAnnual} label="Agency annual" warn={!system.paddle.prices.agencyAnnual} />
        </div>
      </div>

      {/* Data store */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h3 className="mb-4 text-sm font-bold text-navy-900">Data Store</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: "Organizations", value: system.db.organizations, icon: Users },
            { label: "Users", value: system.db.users, icon: UserCheck },
            { label: "Invoices", value: system.db.invoices, icon: FileText },
            { label: "Incoming", value: system.db.incomingInvoices, icon: Mail },
            { label: "Subscriptions", value: system.db.subscriptions, icon: BarChart3 },
            { label: "Webhook Logs", value: system.db.webhookLogs, icon: Webhook },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex items-center gap-1.5">
                  <Icon className="h-3 w-3 text-slate-400" />
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{s.label}</p>
                </div>
                <p className="mt-1 text-lg font-extrabold tabular-nums text-navy-900">{s.value.toLocaleString()}</p>
              </div>
            );
          })}
        </div>
        <div className="mt-4 flex flex-wrap gap-4 text-[11px] text-slate-500">
          <span>DB file: <span className="font-mono font-bold">{system.db.fileBytes != null ? `${(system.db.fileBytes / 1_048_576).toFixed(2)} MB` : "—"}</span></span>
          <span>Suspended: <span className="font-mono font-bold text-red-600">{system.counts.suspendedOrgs}</span></span>
          <span>Trialing: <span className="font-mono font-bold text-violet-600">{system.counts.trialingOrgs}</span></span>
          <span>Past-due: <span className="font-mono font-bold text-amber-700">{system.counts.pastDueOrgs}</span></span>
          <span>Unverified: <span className="font-mono font-bold">{system.counts.unverifiedUsers}</span></span>
          <span>2FA users: <span className="font-mono font-bold text-emerald-700">{system.counts.twoFaUsers}</span></span>
          <span>Last webhook: <span className="font-mono">{fmtDate(system.db.lastWebhookAt)}</span></span>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Support Cases Section
// ---------------------------------------------------------------------------

interface SupportCaseRow {
  id: string;
  orgId: string;
  staffEmail: string;
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  status: "OPEN" | "IN_PROGRESS" | "WAITING_ON_TENANT" | "RESOLVED" | "CLOSED";
  subject: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
  closedAt: string | null;
  orgName?: string;
}

interface SupportGrantRow {
  id: string;
  caseId: string;
  orgId: string;
  staffEmail: string;
  scope: string;
  purpose: string;
  grantedBy: string;
  grantedAt: string;
  expiresAt: string;
  revokedAt: string | null;
  revokedBy: string | null;
}

function SupportSection({ toast }: { toast: (m: string) => void }) {
  const [cases, setCases] = useState<SupportCaseRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<{ case: SupportCaseRow; grants: SupportGrantRow[] } | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ orgId: "", subject: "", severity: "LOW" as SupportCaseRow["severity"], notes: "" });
  const [busy, setBusy] = useState(false);
  const [grantForm, setGrantForm] = useState({ purpose: "", scope: "READ_ONLY" as "READ_ONLY" | "READ_EXPORT", durationMinutes: 60 });
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    if (!selected) return;
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [selected]);

  const loadCases = useCallback(async () => {
    setLoading(true);
    try {
      const r = await apiJson<{ cases: SupportCaseRow[] }>(`/api/v1/admin/support${statusFilter ? `?status=${statusFilter}` : ""}`);
      setCases(r.cases);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => { void loadCases(); }, [loadCases]);

  async function openCase(caseId: string) {
    const r = await apiJson<{ case: SupportCaseRow; grants: SupportGrantRow[] }>(`/api/v1/admin/support?caseId=${caseId}`);
    setSelected(r);
  }

  async function createCase(e: React.FormEvent) {
    e.preventDefault();
    if (!form.orgId || !form.subject) return;
    setBusy(true);
    try {
      await apiJson("/api/v1/admin/support", {
        method: "POST",
        body: JSON.stringify({ action: "CREATE_CASE", orgId: form.orgId, subject: form.subject, severity: form.severity, notes: form.notes }),
      });
      toast("Support case created");
      setCreating(false);
      setForm({ orgId: "", subject: "", severity: "LOW", notes: "" });
      await loadCases();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed to create case");
    } finally {
      setBusy(false);
    }
  }

  async function updateStatus(caseId: string, status: string) {
    setBusy(true);
    try {
      await apiJson("/api/v1/admin/support", {
        method: "POST",
        body: JSON.stringify({ action: "UPDATE_STATUS", caseId, status }),
      });
      toast(`Case updated to ${status}`);
      await openCase(caseId);
      await loadCases();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed to update");
    } finally {
      setBusy(false);
    }
  }

  async function requestGrant(caseId: string) {
    if (!grantForm.purpose) return;
    setBusy(true);
    try {
      await apiJson("/api/v1/admin/support", {
        method: "POST",
        body: JSON.stringify({ action: "REQUEST_GRANT", caseId, purpose: grantForm.purpose, scope: grantForm.scope, durationMinutes: grantForm.durationMinutes }),
      });
      toast("Access grant requested — waiting for tenant approval");
      setGrantForm({ purpose: "", scope: "READ_ONLY", durationMinutes: 60 });
      await openCase(caseId);
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed to request grant");
    } finally {
      setBusy(false);
    }
  }

  async function revokeGrant(grantId: string) {
    setBusy(true);
    try {
      await apiJson("/api/v1/admin/support", {
        method: "POST",
        body: JSON.stringify({ action: "REVOKE_GRANT", grantId }),
      });
      toast("Grant revoked");
      if (selected) await openCase(selected.case.id);
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed to revoke");
    } finally {
      setBusy(false);
    }
  }

  const severityColor: Record<string, string> = {
    LOW: "bg-slate-100 text-slate-700",
    MEDIUM: "bg-amber-100 text-amber-800",
    HIGH: "bg-orange-100 text-orange-800",
    CRITICAL: "bg-red-100 text-red-800",
  };

  const statusColor: Record<string, string> = {
    OPEN: "bg-sky-100 text-sky-800",
    IN_PROGRESS: "bg-emerald-100 text-emerald-800",
    WAITING_ON_TENANT: "bg-amber-100 text-amber-800",
    RESOLVED: "bg-slate-100 text-slate-700",
    CLOSED: "bg-slate-200 text-slate-500",
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-extrabold text-navy-900">Support Cases</h2>
          <p className="text-xs text-slate-500">Manage tenant support cases and workspace access grants</p>
        </div>
        <div className="flex items-center gap-2">
          <select aria-label="Filter by status" className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All statuses</option>
            <option value="OPEN">Open</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="WAITING_ON_TENANT">Waiting on Tenant</option>
            <option value="RESOLVED">Resolved</option>
            <option value="CLOSED">Closed</option>
          </select>
          <button type="button" onClick={() => setCreating(true)} className="inline-flex items-center gap-1.5 rounded-xl bg-accent-600 px-4 py-2 text-xs font-bold text-white hover:bg-accent-700">
            + New Case
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 py-12 text-sm text-slate-400"><Loader2 className="h-4 w-4 animate-spin" /> Loading cases…</div>
      ) : cases.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-400">No support cases found</div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-xs">
            <thead className="bg-slate-50 uppercase text-slate-500">
              <tr>
                <th scope="col" className="px-4 py-2.5 text-left font-semibold">Subject</th>
                <th scope="col" className="px-4 py-2.5 text-left font-semibold">Organization</th>
                <th scope="col" className="px-4 py-2.5 text-left font-semibold">Severity</th>
                <th scope="col" className="px-4 py-2.5 text-left font-semibold">Status</th>
                <th scope="col" className="px-4 py-2.5 text-left font-semibold">Created</th>
                <th scope="col" className="px-4 py-2.5 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {cases.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/60 cursor-pointer" onClick={() => void openCase(c.id)}>
                  <td className="px-4 py-3 font-semibold text-navy-900">{c.subject}</td>
                  <td className="px-4 py-3 text-slate-600">{c.orgName || c.orgId.slice(0, 8)}</td>
                  <td className="px-4 py-3"><span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${severityColor[c.severity] || ""}`}>{c.severity}</span></td>
                  <td className="px-4 py-3"><span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${statusColor[c.status] || ""}`}>{c.status.replace(/_/g, " ")}</span></td>
                  <td className="px-4 py-3 font-mono text-slate-500">{fmtDate(c.createdAt)}</td>
                  <td className="px-4 py-3 text-right">
                    <button type="button" onClick={(e) => { e.stopPropagation(); void openCase(c.id); }} className="text-accent-600 hover:underline font-semibold">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Create case dialog */}
      {creating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Create support case" onClick={() => setCreating(false)}>
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-extrabold text-navy-900">New Support Case</h3>
              <button type="button" onClick={() => setCreating(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X className="h-4 w-4" /></button>
            </div>
            <form onSubmit={(e) => void createCase(e)} className="space-y-3">
              <label className="block text-xs font-semibold text-slate-700">
                Organization ID
                <input aria-label="Organization ID" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-accent-500 focus:outline-none" value={form.orgId} onChange={(e) => setForm((f) => ({ ...f, orgId: e.target.value }))} required />
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                Subject
                <input aria-label="Case subject" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-accent-500 focus:outline-none" value={form.subject} onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))} required />
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                Severity
                <select aria-label="Case severity" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs" value={form.severity} onChange={(e) => setForm((f) => ({ ...f, severity: e.target.value as SupportCaseRow["severity"] }))}>
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                  <option value="CRITICAL">Critical</option>
                </select>
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                Notes
                <textarea aria-label="Case notes" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-accent-500 focus:outline-none" rows={3} value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} />
              </label>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setCreating(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
                <button type="submit" disabled={busy} className="inline-flex items-center gap-1.5 rounded-xl bg-accent-600 px-4 py-2 text-xs font-bold text-white hover:bg-accent-700 disabled:opacity-50">
                  {busy && <Loader2 className="h-3.5 w-3.5 animate-spin" />} Create Case
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Case detail dialog */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Support case detail" onClick={() => setSelected(null)}>
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-extrabold text-navy-900">{selected.case.subject}</h3>
                <p className="text-xs text-slate-500">
                  {selected.case.orgName || selected.case.orgId} ·{" "}
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${severityColor[selected.case.severity] || ""}`}>{selected.case.severity}</span>{" "}
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${statusColor[selected.case.status] || ""}`}>{selected.case.status.replace(/_/g, " ")}</span>
                </p>
              </div>
              <button type="button" onClick={() => setSelected(null)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X className="h-4 w-4" /></button>
            </div>

            {selected.case.notes && (
              <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-700">{selected.case.notes}</p>
            )}

            <div className="mt-4 flex flex-wrap gap-2">
              {selected.case.status !== "CLOSED" && selected.case.status !== "RESOLVED" && (
                <>
                  <button type="button" disabled={busy} onClick={() => void updateStatus(selected.case.id, "IN_PROGRESS")} className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-emerald-800 hover:bg-emerald-100 disabled:opacity-50">Mark In Progress</button>
                  <button type="button" disabled={busy} onClick={() => void updateStatus(selected.case.id, "RESOLVED")} className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50">Resolve</button>
                </>
              )}
              {selected.case.status !== "CLOSED" && (
                <button type="button" disabled={busy} onClick={() => void updateStatus(selected.case.id, "CLOSED")} className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-[11px] font-bold text-red-700 hover:bg-red-100 disabled:opacity-50">Close</button>
              )}
            </div>

            {/* Access grants */}
            <div className="mt-5 border-t border-slate-200 pt-4">
              <h4 className="text-xs font-bold uppercase text-slate-500">Tenant Access Grants</h4>
              {selected.grants.length === 0 ? (
                <p className="mt-2 text-xs text-slate-400">No access grants for this case</p>
              ) : (
                <div className="mt-2 space-y-2">
                  {selected.grants.map((g) => (
                    <div key={g.id} className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs">
                      <div>
                        <span className="font-semibold text-navy-900">{g.scope}</span>
                        <span className="text-slate-500"> · {g.purpose}</span>
                        <p className="text-[10px] text-slate-400">
                          {g.grantedBy ? `Approved by ${g.grantedBy}` : "Pending tenant approval"} · Expires {fmtDate(g.expiresAt)}
                          {g.revokedAt && ` · Revoked ${fmtDate(g.revokedAt)}${g.revokedBy ? ` by ${g.revokedBy}` : ""}`}
                        </p>
                      </div>
                      {!g.revokedAt && g.grantedBy && (
                        <button type="button" disabled={busy} onClick={() => void revokeGrant(g.id)} className="text-[11px] font-bold text-red-600 hover:underline disabled:opacity-50">Revoke</button>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Request new grant */}
              {selected.case.status !== "CLOSED" && selected.case.status !== "RESOLVED" && (
                <div className="mt-3 rounded-lg border border-sky-200 bg-sky-50/60 p-3">
                  <p className="text-[11px] font-bold text-sky-800 mb-2">Request Tenant Access</p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    <input aria-label="Access purpose" placeholder="Purpose (e.g. investigate invoice issue)" className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs focus:border-accent-500 focus:outline-none" value={grantForm.purpose} onChange={(e) => setGrantForm((f) => ({ ...f, purpose: e.target.value }))} />
                    <select aria-label="Access scope" className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs" value={grantForm.scope} onChange={(e) => setGrantForm((f) => ({ ...f, scope: e.target.value as "READ_ONLY" | "READ_EXPORT" }))}>
                      <option value="READ_ONLY">Read Only</option>
                      <option value="READ_EXPORT">Read + Export</option>
                    </select>
                    <div className="flex gap-2">
                      <input type="number" min={15} max={480} aria-label="Duration in minutes" className="w-20 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-mono focus:border-accent-500 focus:outline-none" value={grantForm.durationMinutes} onChange={(e) => setGrantForm((f) => ({ ...f, durationMinutes: Number(e.target.value) || 60 }))} />
                      <button type="button" disabled={busy || !grantForm.purpose} onClick={() => void requestGrant(selected.case.id)} className="rounded-lg bg-sky-600 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-sky-700 disabled:opacity-50">Request</button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <p className="mt-4 text-[10px] text-slate-400">
              Case {selected.case.id} · Created {fmtDate(selected.case.createdAt)} · Updated {fmtDate(selected.case.updatedAt)}
              {selected.case.closedAt && ` · Closed ${fmtDate(selected.case.closedAt)}`}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Billing & Revenue Section (A05–A07)
// ---------------------------------------------------------------------------

interface BillingOverview {
  mrrByPlan: { planTier: string; count: number; mrr: number }[];
  byStatus: { status: string; count: number }[];
  recentChanges: { orgId: string; orgName: string; planTier: string; status: string; updatedAt: string }[];
  totalMrr: number;
  totalSubscriptions: number;
}

function BillingSection({ toast }: { toast: (m: string) => void }) {
  const [billing, setBilling] = useState<BillingOverview | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const r = await apiJson<BillingOverview>("/api/v1/admin/billing");
      setBilling(r);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const tierColor: Record<string, string> = {
    free: "bg-slate-100 text-slate-700", trial: "bg-violet-100 text-violet-800",
    solo: "bg-sky-100 text-sky-800", business: "bg-accent-100 text-accent-800", agency: "bg-amber-100 text-amber-800",
  };

  if (loading || !billing) {
    return <div className="flex items-center gap-2 py-12 text-sm text-slate-400"><Loader2 className="h-4 w-4 animate-spin" /> Loading billing data…</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-extrabold text-navy-900">Billing & Revenue</h2>
        <p className="text-xs text-slate-500">Platform-wide subscription metrics, MRR breakdown, and plan changes</p>
      </div>

      {/* KPI tiles */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[10px] font-bold uppercase text-slate-500">Monthly Recurring Revenue</p>
          <p className="mt-1 text-2xl font-black text-navy-900">{formatMoney(billing.totalMrr, "EUR")}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[10px] font-bold uppercase text-slate-500">Total Subscriptions</p>
          <p className="mt-1 text-2xl font-black text-navy-900">{billing.totalSubscriptions}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[10px] font-bold uppercase text-slate-500">Paid Plans</p>
          <p className="mt-1 text-2xl font-black text-navy-900">{billing.mrrByPlan.filter((p) => p.mrr > 0).reduce((s, p) => s + p.count, 0)}</p>
        </div>
      </div>

      {/* MRR by plan */}
      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-4 py-3">
          <h3 className="text-sm font-bold text-navy-900">MRR by Plan Tier</h3>
        </div>
        <div className="divide-y divide-slate-100">
          {billing.mrrByPlan.map((p) => (
            <div key={p.planTier} className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-2">
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold capitalize ${tierColor[p.planTier] || "bg-slate-100 text-slate-700"}`}>{p.planTier}</span>
                <span className="text-xs text-slate-600">{p.count} {p.count === 1 ? "tenant" : "tenants"}</span>
              </div>
              <span className="font-mono text-sm font-bold text-navy-900">{formatMoney(p.mrr, "EUR")}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Subscription status breakdown */}
      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-4 py-3">
          <h3 className="text-sm font-bold text-navy-900">Subscription Status</h3>
        </div>
        <div className="flex flex-wrap gap-3 p-4">
          {billing.byStatus.map((s) => (
            <div key={s.status} className="rounded-lg border border-slate-200 px-3 py-2">
              <span className="text-xs font-semibold capitalize text-slate-700">{s.status}</span>
              <span className="ml-2 font-mono text-sm font-bold text-navy-900">{s.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent plan changes */}
      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-4 py-3">
          <h3 className="text-sm font-bold text-navy-900">Recent Plan Changes</h3>
        </div>
        {billing.recentChanges.length === 0 ? (
          <p className="p-4 text-xs text-slate-400">No recent changes</p>
        ) : (
          <div className="max-h-72 overflow-y-auto">
            <table className="min-w-full divide-y divide-slate-200 text-xs">
              <thead className="bg-slate-50 uppercase text-slate-500">
                <tr>
                  <th scope="col" className="px-4 py-2 text-left font-semibold">Organization</th>
                  <th scope="col" className="px-4 py-2 text-left font-semibold">Plan</th>
                  <th scope="col" className="px-4 py-2 text-left font-semibold">Status</th>
                  <th scope="col" className="px-4 py-2 text-left font-semibold">Updated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {billing.recentChanges.map((c) => (
                  <tr key={c.orgId}>
                    <td className="px-4 py-2 font-semibold text-navy-900">{c.orgName}</td>
                    <td className="px-4 py-2"><span className={`rounded-full px-2 py-0.5 text-[10px] font-bold capitalize ${tierColor[c.planTier] || ""}`}>{c.planTier}</span></td>
                    <td className="px-4 py-2 capitalize text-slate-600">{c.status}</td>
                    <td className="px-4 py-2 font-mono text-slate-500">{fmtDate(c.updatedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Document Processing Health Section (A08)
// ---------------------------------------------------------------------------

interface ProcessingOverview {
  totalJobs: number;
  byStatus: { status: string; count: number }[];
  byChannel: { channel: string; count: number; failed: number }[];
  recentFailures: { id: string; orgId: string; invoiceNumber: string; channel: string; lastError: string; attempts: number; createdAt: string }[];
  queueDepth: number;
  avgAttempts: number;
}

function ProcessingSection({ toast }: { toast: (m: string) => void }) {
  const [data, setData] = useState<ProcessingOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const r = await apiJson<ProcessingOverview>("/api/v1/admin/processing");
      setData(r);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  async function retry(jobId: string) {
    setBusy(true);
    try {
      await apiJson("/api/v1/admin/processing", { method: "POST", body: JSON.stringify({ action: "RETRY", jobId }) });
      toast("Job re-queued");
      await load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed");
    } finally {
      setBusy(false);
    }
  }

  const statColor: Record<string, string> = {
    QUEUED: "bg-sky-100 text-sky-800", RETRYING: "bg-amber-100 text-amber-800",
    DELIVERED: "bg-emerald-100 text-emerald-800", FAILED: "bg-red-100 text-red-800",
    CANCELLED: "bg-slate-200 text-slate-500",
  };

  if (loading || !data) {
    return <div className="flex items-center gap-2 py-12 text-sm text-slate-400"><Loader2 className="h-4 w-4 animate-spin" /> Loading processing data…</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-extrabold text-navy-900">Document Processing Health</h2>
        <p className="text-xs text-slate-500">Transmission queue depth, channel throughput, and failure tracking</p>
      </div>

      {/* KPI tiles */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[10px] font-bold uppercase text-slate-500">Total Jobs</p>
          <p className="mt-1 text-2xl font-black text-navy-900">{data.totalJobs}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[10px] font-bold uppercase text-slate-500">Queue Depth</p>
          <p className={`mt-1 text-2xl font-black ${data.queueDepth > 10 ? "text-red-600" : "text-navy-900"}`}>{data.queueDepth}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[10px] font-bold uppercase text-slate-500">Avg Attempts</p>
          <p className="mt-1 text-2xl font-black text-navy-900">{data.avgAttempts.toFixed(1)}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[10px] font-bold uppercase text-slate-500">Failed Jobs</p>
          <p className="mt-1 text-2xl font-black text-red-600">{data.byStatus.find((s) => s.status === "FAILED")?.count ?? 0}</p>
        </div>
      </div>

      {/* Status breakdown */}
      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-4 py-3">
          <h3 className="text-sm font-bold text-navy-900">Jobs by Status</h3>
        </div>
        <div className="flex flex-wrap gap-3 p-4">
          {data.byStatus.map((s) => (
            <div key={s.status} className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${statColor[s.status] || "bg-slate-100 text-slate-700"}`}>{s.status}</span>
              <span className="font-mono text-sm font-bold text-navy-900">{s.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Channel breakdown */}
      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-4 py-3">
          <h3 className="text-sm font-bold text-navy-900">Throughput by Channel</h3>
        </div>
        {data.byChannel.length === 0 ? (
          <p className="p-4 text-xs text-slate-400">No transmission data</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {data.byChannel.map((ch) => (
              <div key={ch.channel} className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-2">
                  <Send className="h-3.5 w-3.5 text-slate-400" />
                  <span className="text-xs font-semibold text-navy-900">{ch.channel}</span>
                </div>
                <div className="flex items-center gap-4 text-xs">
                  <span className="text-slate-600">{ch.count} total</span>
                  {ch.failed > 0 && <span className="font-bold text-red-600">{ch.failed} failed ({((ch.failed / ch.count) * 100).toFixed(1)}%)</span>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent failures */}
      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-4 py-3">
          <h3 className="text-sm font-bold text-navy-900">Recent Failures</h3>
          <p className="text-[11px] text-slate-500">Failed transmission jobs with retry option</p>
        </div>
        {data.recentFailures.length === 0 ? (
          <div className="flex flex-col items-center gap-2 p-8 text-center">
            <CheckCircle2 className="h-8 w-8 text-emerald-500" />
            <p className="text-sm font-bold text-emerald-800">No failed jobs</p>
          </div>
        ) : (
          <div className="max-h-80 overflow-y-auto">
            <table className="min-w-full divide-y divide-slate-200 text-xs">
              <thead className="bg-slate-50 uppercase text-slate-500">
                <tr>
                  <th scope="col" className="px-4 py-2 text-left font-semibold">Invoice</th>
                  <th scope="col" className="px-4 py-2 text-left font-semibold">Channel</th>
                  <th scope="col" className="px-4 py-2 text-left font-semibold">Error</th>
                  <th scope="col" className="px-4 py-2 text-left font-semibold">Attempts</th>
                  <th scope="col" className="px-4 py-2 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.recentFailures.map((f) => (
                  <tr key={f.id}>
                    <td className="px-4 py-2 font-semibold text-navy-900">{f.invoiceNumber}</td>
                    <td className="px-4 py-2 text-slate-600">{f.channel}</td>
                    <td className="max-w-[200px] truncate px-4 py-2 text-red-600" title={f.lastError}>{f.lastError || "—"}</td>
                    <td className="px-4 py-2 font-mono">{f.attempts}</td>
                    <td className="px-4 py-2 text-right">
                      <button type="button" disabled={busy} onClick={() => void retry(f.id)} className="text-[11px] font-bold text-accent-700 hover:underline disabled:opacity-50">Retry</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Security & Privacy Section (A09–A10)
// ---------------------------------------------------------------------------

function SecuritySection({ data, toast }: { data: AdminOverview | null; toast: (m: string) => void }) {
  const audit = data?.adminAudit ?? [];
  const authEvents = audit.filter((e) => e.action.includes("AUTH") || e.action.includes("GRANT") || e.action.includes("REVOKE") || e.action.includes("SESSION"));
  const supportGrants = audit.filter((e) => e.action.includes("SUPPORT_GRANT"));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-extrabold text-navy-900">Security & Privacy</h2>
        <p className="text-xs text-slate-500">Staff access reviews, session tracking, and privacy governance</p>
      </div>

      {/* Staff access summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[10px] font-bold uppercase text-slate-500">Auth Events (Recent)</p>
          <p className="mt-1 text-2xl font-black text-navy-900">{authEvents.length}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[10px] font-bold uppercase text-slate-500">Support Grant Activity</p>
          <p className="mt-1 text-2xl font-black text-navy-900">{supportGrants.length}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[10px] font-bold uppercase text-slate-500">Total Staff Actions</p>
          <p className="mt-1 text-2xl font-black text-navy-900">{audit.length}</p>
        </div>
      </div>

      {/* Staff sign-ins and privileged actions */}
      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-4 py-3">
          <h3 className="text-sm font-bold text-navy-900">Staff Authentication & Access Log</h3>
          <p className="text-[11px] text-slate-500">Recent sign-ins, session activity, and privilege escalations</p>
        </div>
        {authEvents.length === 0 ? (
          <p className="p-4 text-xs text-slate-400">No authentication events recorded</p>
        ) : (
          <div className="max-h-80 overflow-y-auto">
            <table className="min-w-full divide-y divide-slate-200 text-xs">
              <thead className="bg-slate-50 uppercase text-slate-500">
                <tr>
                  <th scope="col" className="px-4 py-2 text-left font-semibold">Actor</th>
                  <th scope="col" className="px-4 py-2 text-left font-semibold">Action</th>
                  <th scope="col" className="px-4 py-2 text-left font-semibold">Target</th>
                  <th scope="col" className="px-4 py-2 text-left font-semibold">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {authEvents.map((e) => (
                  <tr key={e.id}>
                    <td className="px-4 py-2 font-semibold text-navy-900">{e.actorEmail}</td>
                    <td className="px-4 py-2"><span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-bold text-sky-800">{e.action}</span></td>
                    <td className="px-4 py-2 text-slate-500">{e.targetOrgId ? e.targetOrgId.slice(0, 8) + "…" : "—"}</td>
                    <td className="px-4 py-2 font-mono text-slate-500">{fmtDate(e.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Data subject requests (GDPR/DSGVO) */}
      <PrivacyRequestsPanel toast={toast} />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Privacy Requests Panel (A10 — inside Security section)
// ---------------------------------------------------------------------------

interface DsrRow {
  id: string;
  orgId: string;
  orgName: string;
  requestType: "ACCESS" | "ERASURE" | "PORTABILITY" | "RECTIFICATION" | "RESTRICTION";
  dataSubjectEmail: string;
  status: "PENDING" | "IN_PROGRESS" | "COMPLETED" | "REJECTED";
  notes: string;
  handledBy: string;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
}

function PrivacyRequestsPanel({ toast }: { toast: (m: string) => void }) {
  const [requests, setRequests] = useState<DsrRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ orgId: "", requestType: "ACCESS" as DsrRow["requestType"], dataSubjectEmail: "" });
  const [busy, setBusy] = useState(false);
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    if (!creating) return;
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") setCreating(false); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [creating]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const r = await apiJson<{ requests: DsrRow[] }>(`/api/v1/admin/privacy${statusFilter ? `?status=${statusFilter}` : ""}`);
      setRequests(r.requests);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => { void load(); }, [load]);

  async function create(e: React.FormEvent) {
    e.preventDefault();
    if (!form.orgId || !form.dataSubjectEmail) return;
    setBusy(true);
    try {
      await apiJson("/api/v1/admin/privacy", { method: "POST", body: JSON.stringify({ action: "CREATE", ...form }) });
      toast("DSR created");
      setCreating(false);
      setForm({ orgId: "", requestType: "ACCESS", dataSubjectEmail: "" });
      await load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed");
    } finally {
      setBusy(false);
    }
  }

  async function updateStatus(id: string, status: DsrRow["status"]) {
    try {
      await apiJson("/api/v1/admin/privacy", { method: "POST", body: JSON.stringify({ action: "UPDATE_STATUS", id, status }) });
      toast(`Request → ${status}`);
      await load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed");
    }
  }

  const typeLabel: Record<string, string> = { ACCESS: "Data Access", ERASURE: "Erasure", PORTABILITY: "Data Export", RECTIFICATION: "Correction", RESTRICTION: "Restrict Processing" };
  const statusColor: Record<string, string> = { PENDING: "bg-amber-100 text-amber-800", IN_PROGRESS: "bg-sky-100 text-sky-800", COMPLETED: "bg-emerald-100 text-emerald-800", REJECTED: "bg-red-100 text-red-800" };
  const typeColor: Record<string, string> = { ACCESS: "bg-blue-100 text-blue-800", ERASURE: "bg-red-100 text-red-800", PORTABILITY: "bg-violet-100 text-violet-800", RECTIFICATION: "bg-amber-100 text-amber-800", RESTRICTION: "bg-slate-100 text-slate-700" };

  return (
    <div className="rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <div>
          <h3 className="text-sm font-bold text-navy-900">GDPR / DSGVO Data Subject Requests</h3>
          <p className="text-[11px] text-slate-500">Art. 15–21 GDPR: access, erasure, portability, rectification, restriction</p>
        </div>
        <div className="flex items-center gap-2">
          <select aria-label="Filter by DSR status" className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All</option>
            <option value="PENDING">Pending</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
            <option value="REJECTED">Rejected</option>
          </select>
          <button type="button" onClick={() => setCreating(true)} className="rounded-lg bg-accent-600 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-accent-700">+ New DSR</button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 p-6 text-xs text-slate-400"><Loader2 className="h-3.5 w-3.5 animate-spin" /> Loading…</div>
      ) : requests.length === 0 ? (
        <div className="flex flex-col items-center gap-2 p-8 text-center">
          <Shield className="h-8 w-8 text-slate-300" />
          <p className="text-sm font-bold text-slate-700">No data subject requests</p>
          <p className="text-xs text-slate-500">When a data subject exercises their GDPR rights, track the request here.</p>
        </div>
      ) : (
        <div className="max-h-80 overflow-y-auto">
          <table className="min-w-full divide-y divide-slate-200 text-xs">
            <thead className="bg-slate-50 uppercase text-slate-500">
              <tr>
                <th scope="col" className="px-4 py-2 text-left font-semibold">Subject</th>
                <th scope="col" className="px-4 py-2 text-left font-semibold">Type</th>
                <th scope="col" className="px-4 py-2 text-left font-semibold">Org</th>
                <th scope="col" className="px-4 py-2 text-left font-semibold">Status</th>
                <th scope="col" className="px-4 py-2 text-left font-semibold">Created</th>
                <th scope="col" className="px-4 py-2 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {requests.map((r) => (
                <tr key={r.id}>
                  <td className="px-4 py-2 font-semibold text-navy-900">{r.dataSubjectEmail}</td>
                  <td className="px-4 py-2"><span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${typeColor[r.requestType] || ""}`}>{typeLabel[r.requestType] || r.requestType}</span></td>
                  <td className="px-4 py-2 text-slate-600">{r.orgName}</td>
                  <td className="px-4 py-2"><span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${statusColor[r.status] || ""}`}>{r.status.replace("_", " ")}</span></td>
                  <td className="px-4 py-2 font-mono text-slate-500">{fmtDate(r.createdAt)}</td>
                  <td className="px-4 py-2 text-right">
                    <div className="flex justify-end gap-1.5">
                      {r.status === "PENDING" && <button type="button" onClick={() => void updateStatus(r.id, "IN_PROGRESS")} className="text-[11px] font-bold text-sky-700 hover:underline">Start</button>}
                      {r.status === "IN_PROGRESS" && <button type="button" onClick={() => void updateStatus(r.id, "COMPLETED")} className="text-[11px] font-bold text-emerald-700 hover:underline">Complete</button>}
                      {(r.status === "PENDING" || r.status === "IN_PROGRESS") && <button type="button" onClick={() => void updateStatus(r.id, "REJECTED")} className="text-[11px] font-bold text-red-600 hover:underline">Reject</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {creating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="New data subject request" onClick={() => setCreating(false)}>
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-extrabold text-navy-900">New Data Subject Request</h3>
              <button type="button" onClick={() => setCreating(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X className="h-4 w-4" /></button>
            </div>
            <form onSubmit={(e) => void create(e)} className="space-y-3">
              <label className="block text-xs font-semibold text-slate-700">
                Organization ID
                <input aria-label="Organization ID" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs focus:border-accent-500 focus:outline-none" placeholder="org_…" value={form.orgId} onChange={(e) => setForm((f) => ({ ...f, orgId: e.target.value }))} required />
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                Data Subject Email
                <input aria-label="Data subject email" type="email" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-accent-500 focus:outline-none" value={form.dataSubjectEmail} onChange={(e) => setForm((f) => ({ ...f, dataSubjectEmail: e.target.value }))} required />
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                Request Type
                <select aria-label="Request type" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs" value={form.requestType} onChange={(e) => setForm((f) => ({ ...f, requestType: e.target.value as DsrRow["requestType"] }))}>
                  <option value="ACCESS">Art. 15 — Data Access</option>
                  <option value="ERASURE">Art. 17 — Erasure (Right to be Forgotten)</option>
                  <option value="PORTABILITY">Art. 20 — Data Portability</option>
                  <option value="RECTIFICATION">Art. 16 — Rectification</option>
                  <option value="RESTRICTION">Art. 18 — Restrict Processing</option>
                </select>
              </label>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setCreating(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
                <button type="submit" disabled={busy} className="inline-flex items-center gap-1.5 rounded-xl bg-accent-600 px-4 py-2 text-xs font-bold text-white hover:bg-accent-700 disabled:opacity-50">
                  {busy && <Loader2 className="h-3.5 w-3.5 animate-spin" />} Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Incidents Section (A11)
// ---------------------------------------------------------------------------

interface IncidentRow {
  id: string;
  title: string;
  severity: "SEV1" | "SEV2" | "SEV3" | "SEV4";
  status: "OPEN" | "INVESTIGATING" | "MITIGATED" | "RESOLVED" | "CLOSED";
  affectedRoutes: string;
  ownerEmail: string;
  description: string;
  resolution: string;
  createdAt: string;
  updatedAt: string;
  resolvedAt: string | null;
}

function IncidentSection({ toast }: { toast: (m: string) => void }) {
  const [incidents, setIncidents] = useState<IncidentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ title: "", severity: "SEV3" as IncidentRow["severity"], description: "", affectedRoutes: "" });
  const [busy, setBusy] = useState(false);
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    if (!creating) return;
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") setCreating(false); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [creating]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const r = await apiJson<{ incidents: IncidentRow[] }>(`/api/v1/admin/incidents${statusFilter ? `?status=${statusFilter}` : ""}`);
      setIncidents(r.incidents);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => { void load(); }, [load]);

  async function create(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title) return;
    setBusy(true);
    try {
      await apiJson("/api/v1/admin/incidents", {
        method: "POST",
        body: JSON.stringify({ action: "CREATE", ...form }),
      });
      toast("Incident created");
      setCreating(false);
      setForm({ title: "", severity: "SEV3", description: "", affectedRoutes: "" });
      await load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed");
    } finally {
      setBusy(false);
    }
  }

  async function updateStatus(id: string, status: string, resolution = "") {
    setBusy(true);
    try {
      await apiJson("/api/v1/admin/incidents", {
        method: "POST",
        body: JSON.stringify({ action: "UPDATE_STATUS", id, status, resolution }),
      });
      toast(`Incident → ${status}`);
      await load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed");
    } finally {
      setBusy(false);
    }
  }

  const sevColor: Record<string, string> = { SEV1: "bg-red-100 text-red-800", SEV2: "bg-orange-100 text-orange-800", SEV3: "bg-amber-100 text-amber-800", SEV4: "bg-slate-100 text-slate-700" };
  const statColor: Record<string, string> = { OPEN: "bg-red-100 text-red-800", INVESTIGATING: "bg-amber-100 text-amber-800", MITIGATED: "bg-sky-100 text-sky-800", RESOLVED: "bg-emerald-100 text-emerald-800", CLOSED: "bg-slate-200 text-slate-500" };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-extrabold text-navy-900">Incidents & Maintenance</h2>
          <p className="text-xs text-slate-500">Track service incidents, assign owners, and document resolution</p>
        </div>
        <div className="flex items-center gap-2">
          <select aria-label="Filter by status" className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All</option>
            <option value="OPEN">Open</option>
            <option value="INVESTIGATING">Investigating</option>
            <option value="MITIGATED">Mitigated</option>
            <option value="RESOLVED">Resolved</option>
            <option value="CLOSED">Closed</option>
          </select>
          <button type="button" onClick={() => setCreating(true)} className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700">
            + Declare Incident
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 py-12 text-sm text-slate-400"><Loader2 className="h-4 w-4 animate-spin" /> Loading…</div>
      ) : incidents.length === 0 ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-8 text-center">
          <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-500" />
          <p className="mt-2 text-sm font-bold text-emerald-800">All clear — no active incidents</p>
        </div>
      ) : (
        <div className="space-y-3">
          {incidents.map((inc) => (
            <div key={inc.id} className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${sevColor[inc.severity] || ""}`}>{inc.severity}</span>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${statColor[inc.status] || ""}`}>{inc.status}</span>
                    <h3 className="text-sm font-bold text-navy-900">{inc.title}</h3>
                  </div>
                  {inc.description && <p className="mt-1 text-xs text-slate-600">{inc.description}</p>}
                  {inc.affectedRoutes && <p className="mt-0.5 text-[11px] text-slate-500">Affected: {inc.affectedRoutes}</p>}
                  <p className="mt-1 text-[10px] text-slate-400">Owner: {inc.ownerEmail} · Created {fmtDate(inc.createdAt)}{inc.resolvedAt ? ` · Resolved ${fmtDate(inc.resolvedAt)}` : ""}</p>
                  {inc.resolution && <p className="mt-1 rounded bg-emerald-50 px-2 py-1 text-[11px] text-emerald-800">Resolution: {inc.resolution}</p>}
                </div>
                {inc.status !== "CLOSED" && (
                  <div className="flex flex-wrap gap-1.5">
                    {inc.status === "OPEN" && <button type="button" disabled={busy} onClick={() => void updateStatus(inc.id, "INVESTIGATING")} className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-800 hover:bg-amber-100 disabled:opacity-50">Investigate</button>}
                    {(inc.status === "INVESTIGATING" || inc.status === "OPEN") && <button type="button" disabled={busy} onClick={() => void updateStatus(inc.id, "MITIGATED")} className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-1 text-[11px] font-bold text-sky-800 hover:bg-sky-100 disabled:opacity-50">Mitigate</button>}
                    {inc.status !== "RESOLVED" && <button type="button" disabled={busy} onClick={() => void updateStatus(inc.id, "RESOLVED", "Resolved by operator")} className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-800 hover:bg-emerald-100 disabled:opacity-50">Resolve</button>}
                    <button type="button" disabled={busy} onClick={() => void updateStatus(inc.id, "CLOSED")} className="rounded-lg border border-slate-200 px-3 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50">Close</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {creating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Declare incident" onClick={() => setCreating(false)}>
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-extrabold text-navy-900">Declare Incident</h3>
              <button type="button" onClick={() => setCreating(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X className="h-4 w-4" /></button>
            </div>
            <form onSubmit={(e) => void create(e)} className="space-y-3">
              <label className="block text-xs font-semibold text-slate-700">
                Title
                <input aria-label="Incident title" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-accent-500 focus:outline-none" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} required />
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                Severity
                <select aria-label="Incident severity" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs" value={form.severity} onChange={(e) => setForm((f) => ({ ...f, severity: e.target.value as IncidentRow["severity"] }))}>
                  <option value="SEV1">SEV1 — Critical</option>
                  <option value="SEV2">SEV2 — Major</option>
                  <option value="SEV3">SEV3 — Minor</option>
                  <option value="SEV4">SEV4 — Low</option>
                </select>
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                Affected Routes
                <input aria-label="Affected routes" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-accent-500 focus:outline-none" placeholder="e.g. Peppol DE, XRechnung" value={form.affectedRoutes} onChange={(e) => setForm((f) => ({ ...f, affectedRoutes: e.target.value }))} />
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                Description
                <textarea aria-label="Incident description" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-accent-500 focus:outline-none" rows={3} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
              </label>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setCreating(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
                <button type="submit" disabled={busy} className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700 disabled:opacity-50">
                  {busy && <Loader2 className="h-3.5 w-3.5 animate-spin" />} Declare
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Feature Flags Section (A13)
// ---------------------------------------------------------------------------

interface FlagRow {
  id: string;
  flagKey: string;
  description: string;
  enabled: boolean;
  scopeType: string;
  scopeValue: string;
  rolloutPercent: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

function FeatureFlagSection({ toast }: { toast: (m: string) => void }) {
  const [flags, setFlags] = useState<FlagRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ flagKey: "", description: "", scopeType: "GLOBAL" as string, scopeValue: "" });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!creating) return;
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") setCreating(false); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [creating]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const r = await apiJson<{ flags: FlagRow[] }>("/api/v1/admin/feature-flags");
      setFlags(r.flags);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  async function create(e: React.FormEvent) {
    e.preventDefault();
    if (!form.flagKey) return;
    setBusy(true);
    try {
      await apiJson("/api/v1/admin/feature-flags", { method: "POST", body: JSON.stringify({ action: "CREATE", ...form }) });
      toast("Flag created");
      setCreating(false);
      setForm({ flagKey: "", description: "", scopeType: "GLOBAL", scopeValue: "" });
      await load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed");
    } finally {
      setBusy(false);
    }
  }

  async function toggle(id: string, enabled: boolean) {
    try {
      await apiJson("/api/v1/admin/feature-flags", { method: "POST", body: JSON.stringify({ action: "TOGGLE", id, enabled }) });
      await load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed");
    }
  }

  async function setRollout(id: string, rolloutPercent: number) {
    try {
      await apiJson("/api/v1/admin/feature-flags", { method: "POST", body: JSON.stringify({ action: "SET_ROLLOUT", id, rolloutPercent }) });
      await load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed");
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-extrabold text-navy-900">Feature Flags & Pilots</h2>
          <p className="text-xs text-slate-500">Scope features by tenant, plan, or country with rollout controls</p>
        </div>
        <button type="button" onClick={() => setCreating(true)} className="inline-flex items-center gap-1.5 rounded-xl bg-accent-600 px-4 py-2 text-xs font-bold text-white hover:bg-accent-700">
          + New Flag
        </button>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 py-12 text-sm text-slate-400"><Loader2 className="h-4 w-4 animate-spin" /> Loading…</div>
      ) : flags.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-400">No feature flags configured</div>
      ) : (
        <div className="space-y-3">
          {flags.map((f) => (
            <div key={f.id} className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <code className="rounded bg-slate-100 px-2 py-0.5 text-xs font-bold text-navy-900">{f.flagKey}</code>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${f.enabled ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-500"}`}>
                      {f.enabled ? "ON" : "OFF"}
                    </span>
                    <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-bold text-sky-800">{f.scopeType}{f.scopeValue ? `: ${f.scopeValue}` : ""}</span>
                  </div>
                  {f.description && <p className="mt-1 text-xs text-slate-600">{f.description}</p>}
                  <p className="mt-0.5 text-[10px] text-slate-400">Rollout: {f.rolloutPercent}% · By {f.createdBy} · Updated {fmtDate(f.updatedAt)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <input type="range" min={0} max={100} aria-label="Rollout percentage" className="h-1.5 w-24 cursor-pointer accent-accent-600" value={f.rolloutPercent} onChange={(e) => void setRollout(f.id, Number(e.target.value))} />
                  <span className="w-8 text-right font-mono text-[11px] font-bold text-navy-900">{f.rolloutPercent}%</span>
                  <button
                    type="button"
                    onClick={() => void toggle(f.id, !f.enabled)}
                    className={`rounded-lg px-3 py-1.5 text-[11px] font-bold ${f.enabled ? "bg-red-50 text-red-700 hover:bg-red-100" : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"}`}
                  >
                    {f.enabled ? "Disable" : "Enable"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {creating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Create feature flag" onClick={() => setCreating(false)}>
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-extrabold text-navy-900">New Feature Flag</h3>
              <button type="button" onClick={() => setCreating(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X className="h-4 w-4" /></button>
            </div>
            <form onSubmit={(e) => void create(e)} className="space-y-3">
              <label className="block text-xs font-semibold text-slate-700">
                Flag Key
                <input aria-label="Flag key" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs focus:border-accent-500 focus:outline-none" placeholder="e.g. peppol_de_v2" value={form.flagKey} onChange={(e) => setForm((f) => ({ ...f, flagKey: e.target.value }))} required />
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                Description
                <input aria-label="Flag description" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-accent-500 focus:outline-none" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-xs font-semibold text-slate-700">
                  Scope Type
                  <select aria-label="Scope type" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs" value={form.scopeType} onChange={(e) => setForm((f) => ({ ...f, scopeType: e.target.value }))}>
                    <option value="GLOBAL">Global</option>
                    <option value="TENANT">Tenant</option>
                    <option value="PLAN">Plan</option>
                    <option value="COUNTRY">Country</option>
                  </select>
                </label>
                <label className="block text-xs font-semibold text-slate-700">
                  Scope Value
                  <input aria-label="Scope value" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-accent-500 focus:outline-none" placeholder="e.g. org_123 or DE" value={form.scopeValue} onChange={(e) => setForm((f) => ({ ...f, scopeValue: e.target.value }))} />
                </label>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setCreating(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
                <button type="submit" disabled={busy} className="inline-flex items-center gap-1.5 rounded-xl bg-accent-600 px-4 py-2 text-xs font-bold text-white hover:bg-accent-700 disabled:opacity-50">
                  {busy && <Loader2 className="h-3.5 w-3.5 animate-spin" />} Create Flag
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Content & SEO Section (A12)
// ---------------------------------------------------------------------------

interface ArticleRow {
  id: string;
  slug: string;
  titleEn: string;
  titleDe: string;
  titleFr: string;
  bodyEn: string;
  category: string;
  seoTitle: string;
  seoDescription: string;
  status: "DRAFT" | "IN_REVIEW" | "PUBLISHED" | "ARCHIVED";
  authorEmail: string;
  reviewerEmail: string;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

function ContentSection({ toast }: { toast: (m: string) => void }) {
  const [articles, setArticles] = useState<ArticleRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ slug: "", titleEn: "", bodyEn: "", category: "general" });
  const [busy, setBusy] = useState(false);
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    if (!creating) return;
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") setCreating(false); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [creating]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const r = await apiJson<{ articles: ArticleRow[] }>(`/api/v1/admin/content${statusFilter ? `?status=${statusFilter}` : ""}`);
      setArticles(r.articles);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => { void load(); }, [load]);

  async function create(e: React.FormEvent) {
    e.preventDefault();
    if (!form.slug || !form.titleEn || !form.bodyEn) return;
    setBusy(true);
    try {
      await apiJson("/api/v1/admin/content", { method: "POST", body: JSON.stringify({ action: "CREATE", ...form }) });
      toast("Article created");
      setCreating(false);
      setForm({ slug: "", titleEn: "", bodyEn: "", category: "general" });
      await load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed");
    } finally {
      setBusy(false);
    }
  }

  async function updateStatus(id: string, status: string) {
    try {
      await apiJson("/api/v1/admin/content", { method: "POST", body: JSON.stringify({ action: "UPDATE_STATUS", id, status }) });
      toast(`Article → ${status}`);
      await load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed");
    }
  }

  const statusColor: Record<string, string> = {
    DRAFT: "bg-slate-100 text-slate-700",
    IN_REVIEW: "bg-amber-100 text-amber-800",
    PUBLISHED: "bg-emerald-100 text-emerald-800",
    ARCHIVED: "bg-slate-200 text-slate-500",
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-extrabold text-navy-900">Content & Localization</h2>
          <p className="text-xs text-slate-500">Manage help pages, SEO metadata, and EN/DE/FR localization</p>
        </div>
        <div className="flex items-center gap-2">
          <select aria-label="Filter by status" className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All</option>
            <option value="DRAFT">Draft</option>
            <option value="IN_REVIEW">In Review</option>
            <option value="PUBLISHED">Published</option>
            <option value="ARCHIVED">Archived</option>
          </select>
          <button type="button" onClick={() => setCreating(true)} className="inline-flex items-center gap-1.5 rounded-xl bg-accent-600 px-4 py-2 text-xs font-bold text-white hover:bg-accent-700">
            + New Article
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 py-12 text-sm text-slate-400"><Loader2 className="h-4 w-4 animate-spin" /> Loading…</div>
      ) : articles.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-400">No articles yet. Create your first help article.</div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-xs">
            <thead className="bg-slate-50 uppercase text-slate-500">
              <tr>
                <th scope="col" className="px-4 py-2.5 text-left font-semibold">Title</th>
                <th scope="col" className="px-4 py-2.5 text-left font-semibold">Slug</th>
                <th scope="col" className="px-4 py-2.5 text-left font-semibold">Category</th>
                <th scope="col" className="px-4 py-2.5 text-left font-semibold">Status</th>
                <th scope="col" className="px-4 py-2.5 text-left font-semibold">Locales</th>
                <th scope="col" className="px-4 py-2.5 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {articles.map((a) => (
                <tr key={a.id} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-navy-900">{a.titleEn}</td>
                  <td className="px-4 py-3 font-mono text-slate-500">{a.slug}</td>
                  <td className="px-4 py-3 text-slate-600">{a.category}</td>
                  <td className="px-4 py-3"><span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${statusColor[a.status] || ""}`}>{a.status}</span></td>
                  <td className="px-4 py-3">
                    <span className="text-[10px] font-bold text-emerald-700">EN</span>
                    {a.titleDe && <span className="ml-1 text-[10px] font-bold text-sky-700">DE</span>}
                    {a.titleFr && <span className="ml-1 text-[10px] font-bold text-violet-700">FR</span>}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-1.5">
                      {a.status === "DRAFT" && <button type="button" onClick={() => void updateStatus(a.id, "IN_REVIEW")} className="text-[11px] font-bold text-amber-700 hover:underline">Submit for Review</button>}
                      {a.status === "IN_REVIEW" && <button type="button" onClick={() => void updateStatus(a.id, "PUBLISHED")} className="text-[11px] font-bold text-emerald-700 hover:underline">Publish</button>}
                      {a.status === "PUBLISHED" && <button type="button" onClick={() => void updateStatus(a.id, "ARCHIVED")} className="text-[11px] font-bold text-slate-500 hover:underline">Archive</button>}
                      {a.status === "ARCHIVED" && <button type="button" onClick={() => void updateStatus(a.id, "DRAFT")} className="text-[11px] font-bold text-sky-700 hover:underline">Restore</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {creating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Create article" onClick={() => setCreating(false)}>
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-extrabold text-navy-900">New Help Article</h3>
              <button type="button" onClick={() => setCreating(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X className="h-4 w-4" /></button>
            </div>
            <form onSubmit={(e) => void create(e)} className="space-y-3">
              <label className="block text-xs font-semibold text-slate-700">
                URL Slug
                <input aria-label="URL slug" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs focus:border-accent-500 focus:outline-none" placeholder="e.g. getting-started-facturx" value={form.slug} onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))} required />
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                Title (English)
                <input aria-label="Article title" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-accent-500 focus:outline-none" value={form.titleEn} onChange={(e) => setForm((f) => ({ ...f, titleEn: e.target.value }))} required />
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                Category
                <select aria-label="Article category" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs" value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}>
                  <option value="general">General</option>
                  <option value="getting-started">Getting Started</option>
                  <option value="compliance">Compliance</option>
                  <option value="billing">Billing</option>
                  <option value="integrations">Integrations</option>
                  <option value="faq">FAQ</option>
                </select>
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                Body (English)
                <textarea aria-label="Article body" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-accent-500 focus:outline-none" rows={6} value={form.bodyEn} onChange={(e) => setForm((f) => ({ ...f, bodyEn: e.target.value }))} required />
              </label>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setCreating(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
                <button type="submit" disabled={busy} className="inline-flex items-center gap-1.5 rounded-xl bg-accent-600 px-4 py-2 text-xs font-bold text-white hover:bg-accent-700 disabled:opacity-50">
                  {busy && <Loader2 className="h-3.5 w-3.5 animate-spin" />} Create Article
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Partner Integrations Section (A15)
// ---------------------------------------------------------------------------

interface PartnerRow {
  id: string;
  name: string;
  type: "ACCOUNTING" | "ERP" | "TAX" | "MARKETPLACE" | "BANKING" | "LOGISTICS";
  status: "ACTIVE" | "BETA" | "PLANNED" | "DEPRECATED";
  apiEndpoint: string;
  logoUrl: string;
  description: string;
  contactEmail: string;
  tenantCount: number;
  createdAt: string;
  updatedAt: string;
}

function PartnerSection({ toast }: { toast: (m: string) => void }) {
  const [partners, setPartners] = useState<PartnerRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ name: "", type: "ERP" as PartnerRow["type"], description: "", apiEndpoint: "", contactEmail: "" });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!creating) return;
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") setCreating(false); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [creating]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const r = await apiJson<{ partners: PartnerRow[] }>("/api/v1/admin/partners");
      setPartners(r.partners);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  async function create(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name) return;
    setBusy(true);
    try {
      await apiJson("/api/v1/admin/partners", { method: "POST", body: JSON.stringify({ action: "CREATE", ...form }) });
      toast("Partner added");
      setCreating(false);
      setForm({ name: "", type: "ERP", description: "", apiEndpoint: "", contactEmail: "" });
      await load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed");
    } finally {
      setBusy(false);
    }
  }

  async function updateStatus(id: string, status: PartnerRow["status"]) {
    try {
      await apiJson("/api/v1/admin/partners", { method: "POST", body: JSON.stringify({ action: "UPDATE_STATUS", id, status }) });
      toast(`Partner → ${status}`);
      await load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed");
    }
  }

  const statusColor: Record<string, string> = {
    ACTIVE: "bg-emerald-100 text-emerald-800", BETA: "bg-violet-100 text-violet-800",
    PLANNED: "bg-sky-100 text-sky-800", DEPRECATED: "bg-slate-200 text-slate-500",
  };
  const typeColor: Record<string, string> = {
    ACCOUNTING: "bg-blue-100 text-blue-800", ERP: "bg-indigo-100 text-indigo-800",
    TAX: "bg-amber-100 text-amber-800", MARKETPLACE: "bg-pink-100 text-pink-800",
    BANKING: "bg-emerald-100 text-emerald-800", LOGISTICS: "bg-orange-100 text-orange-800",
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-extrabold text-navy-900">Partner Directory</h2>
          <p className="text-xs text-slate-500">Track accounting, ERP, tax, marketplace and banking integrations</p>
        </div>
        <button type="button" onClick={() => setCreating(true)} className="inline-flex items-center gap-1.5 rounded-xl bg-accent-600 px-4 py-2 text-xs font-bold text-white hover:bg-accent-700">
          + Add Partner
        </button>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 py-12 text-sm text-slate-400"><Loader2 className="h-4 w-4 animate-spin" /> Loading…</div>
      ) : partners.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <Link2 className="mx-auto h-8 w-8 text-slate-300" />
          <p className="mt-2 text-sm font-bold text-slate-700">No partner integrations yet</p>
          <p className="text-xs text-slate-500">Add accounting, ERP, or marketplace partners to track integration health</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {partners.map((p) => (
            <div key={p.id} className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-navy-900">{p.name}</h3>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${statusColor[p.status] || ""}`}>{p.status}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${typeColor[p.type] || ""}`}>{p.type}</span>
                    {p.tenantCount > 0 && <span className="text-[10px] text-slate-500">{p.tenantCount} tenants</span>}
                  </div>
                  {p.description && <p className="mt-1 text-xs text-slate-600">{p.description}</p>}
                  {p.apiEndpoint && <p className="mt-0.5 font-mono text-[10px] text-slate-400">{p.apiEndpoint}</p>}
                  {p.contactEmail && <p className="mt-0.5 text-[10px] text-slate-500">Contact: {p.contactEmail}</p>}
                </div>
                <div className="flex flex-col gap-1">
                  {p.status === "PLANNED" && <button type="button" onClick={() => void updateStatus(p.id, "BETA")} className="text-[10px] font-bold text-violet-700 hover:underline">→ Beta</button>}
                  {p.status === "BETA" && <button type="button" onClick={() => void updateStatus(p.id, "ACTIVE")} className="text-[10px] font-bold text-emerald-700 hover:underline">→ Active</button>}
                  {(p.status === "ACTIVE" || p.status === "BETA") && <button type="button" onClick={() => void updateStatus(p.id, "DEPRECATED")} className="text-[10px] font-bold text-slate-500 hover:underline">Deprecate</button>}
                  {p.status === "DEPRECATED" && <button type="button" onClick={() => void updateStatus(p.id, "PLANNED")} className="text-[10px] font-bold text-sky-700 hover:underline">Restore</button>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {creating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Add partner" onClick={() => setCreating(false)}>
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-extrabold text-navy-900">Add Partner Integration</h3>
              <button type="button" onClick={() => setCreating(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X className="h-4 w-4" /></button>
            </div>
            <form onSubmit={(e) => void create(e)} className="space-y-3">
              <label className="block text-xs font-semibold text-slate-700">
                Partner Name
                <input aria-label="Partner name" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-accent-500 focus:outline-none" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-xs font-semibold text-slate-700">
                  Type
                  <select aria-label="Partner type" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs" value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as PartnerRow["type"] }))}>
                    <option value="ACCOUNTING">Accounting</option>
                    <option value="ERP">ERP</option>
                    <option value="TAX">Tax</option>
                    <option value="MARKETPLACE">Marketplace</option>
                    <option value="BANKING">Banking</option>
                    <option value="LOGISTICS">Logistics</option>
                  </select>
                </label>
                <label className="block text-xs font-semibold text-slate-700">
                  Contact Email
                  <input aria-label="Contact email" type="email" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-accent-500 focus:outline-none" value={form.contactEmail} onChange={(e) => setForm((f) => ({ ...f, contactEmail: e.target.value }))} />
                </label>
              </div>
              <label className="block text-xs font-semibold text-slate-700">
                API Endpoint
                <input aria-label="API endpoint" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs focus:border-accent-500 focus:outline-none" placeholder="https://api.partner.com/v1" value={form.apiEndpoint} onChange={(e) => setForm((f) => ({ ...f, apiEndpoint: e.target.value }))} />
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                Description
                <textarea aria-label="Description" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-accent-500 focus:outline-none" rows={3} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
              </label>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setCreating(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
                <button type="submit" disabled={busy} className="inline-flex items-center gap-1.5 rounded-xl bg-accent-600 px-4 py-2 text-xs font-bold text-white hover:bg-accent-700 disabled:opacity-50">
                  {busy && <Loader2 className="h-3.5 w-3.5 animate-spin" />} Add Partner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Developer Ecosystem Section (A18)
// ---------------------------------------------------------------------------

interface DevEcosystem {
  totalApiKeys: number;
  activeApiKeys: number;
  revokedApiKeys: number;
  totalWebhookEvents: number;
  webhookSuccessRate: number;
  recentApiKeys: { id: string; orgId: string; orgName: string; name: string; keyPrefix: string; createdAt: string; lastUsedAt: string | null; revoked: boolean }[];
  topWebhookOrgs: { orgId: string; orgName: string; eventCount: number; failCount: number }[];
  integrationsByOrg: { orgId: string; orgName: string; apiKeyCount: number; webhookCount: number }[];
}

function DeveloperSection() {
  const [data, setData] = useState<DevEcosystem | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const r = await apiJson<DevEcosystem>("/api/v1/admin/developer");
      setData(r);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  if (loading || !data) {
    return <div className="flex items-center gap-2 py-12 text-sm text-slate-400"><Loader2 className="h-4 w-4 animate-spin" /> Loading developer data…</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-extrabold text-navy-900">Developer Ecosystem</h2>
        <p className="text-xs text-slate-500">API key usage, webhook health, and integration activity across tenants</p>
      </div>

      {/* KPI tiles */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[10px] font-bold uppercase text-slate-500">API Keys (Active)</p>
          <p className="mt-1 text-2xl font-black text-navy-900">{data.activeApiKeys}<span className="ml-1 text-sm font-semibold text-slate-400">/ {data.totalApiKeys}</span></p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[10px] font-bold uppercase text-slate-500">Revoked Keys</p>
          <p className="mt-1 text-2xl font-black text-red-600">{data.revokedApiKeys}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[10px] font-bold uppercase text-slate-500">Webhook Events</p>
          <p className="mt-1 text-2xl font-black text-navy-900">{data.totalWebhookEvents}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[10px] font-bold uppercase text-slate-500">Webhook Success Rate</p>
          <p className={`mt-1 text-2xl font-black ${data.webhookSuccessRate >= 95 ? "text-emerald-600" : data.webhookSuccessRate >= 80 ? "text-amber-600" : "text-red-600"}`}>{data.webhookSuccessRate.toFixed(1)}%</p>
        </div>
      </div>

      {/* Recent API keys */}
      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-4 py-3">
          <h3 className="text-sm font-bold text-navy-900">Recent API Keys</h3>
          <p className="text-[11px] text-slate-500">Newest keys across all tenants</p>
        </div>
        {data.recentApiKeys.length === 0 ? (
          <p className="p-4 text-xs text-slate-400">No API keys issued yet</p>
        ) : (
          <div className="max-h-72 overflow-y-auto">
            <table className="min-w-full divide-y divide-slate-200 text-xs">
              <thead className="bg-slate-50 uppercase text-slate-500">
                <tr>
                  <th scope="col" className="px-4 py-2 text-left font-semibold">Name</th>
                  <th scope="col" className="px-4 py-2 text-left font-semibold">Prefix</th>
                  <th scope="col" className="px-4 py-2 text-left font-semibold">Organization</th>
                  <th scope="col" className="px-4 py-2 text-left font-semibold">Status</th>
                  <th scope="col" className="px-4 py-2 text-left font-semibold">Created</th>
                  <th scope="col" className="px-4 py-2 text-left font-semibold">Last Used</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.recentApiKeys.map((k) => (
                  <tr key={k.id}>
                    <td className="px-4 py-2 font-semibold text-navy-900">{k.name}</td>
                    <td className="px-4 py-2 font-mono text-slate-500">{k.keyPrefix}…</td>
                    <td className="px-4 py-2 text-slate-600">{k.orgName}</td>
                    <td className="px-4 py-2">
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${k.revoked ? "bg-red-100 text-red-800" : "bg-emerald-100 text-emerald-800"}`}>
                        {k.revoked ? "REVOKED" : "ACTIVE"}
                      </span>
                    </td>
                    <td className="px-4 py-2 font-mono text-slate-500">{fmtDate(k.createdAt)}</td>
                    <td className="px-4 py-2 font-mono text-slate-500">{k.lastUsedAt ? fmtDate(k.lastUsedAt) : "Never"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Top webhook consumers */}
      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-4 py-3">
          <h3 className="text-sm font-bold text-navy-900">Top Webhook Consumers</h3>
          <p className="text-[11px] text-slate-500">Organizations with the most webhook events</p>
        </div>
        {data.topWebhookOrgs.length === 0 ? (
          <p className="p-4 text-xs text-slate-400">No webhook activity</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {data.topWebhookOrgs.map((w) => (
              <div key={w.orgId} className="flex items-center justify-between px-4 py-3">
                <span className="text-xs font-semibold text-navy-900">{w.orgName}</span>
                <div className="flex items-center gap-4 text-xs">
                  <span className="text-slate-600">{w.eventCount} events</span>
                  {w.failCount > 0 && <span className="font-bold text-red-600">{w.failCount} failed</span>}
                  {w.failCount === 0 && <span className="font-bold text-emerald-600">100% success</span>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Integration activity by org */}
      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-4 py-3">
          <h3 className="text-sm font-bold text-navy-900">Integration Activity by Organization</h3>
          <p className="text-[11px] text-slate-500">Tenants using API keys or receiving webhooks</p>
        </div>
        {data.integrationsByOrg.length === 0 ? (
          <div className="flex flex-col items-center gap-2 p-8 text-center">
            <Code2 className="h-8 w-8 text-slate-300" />
            <p className="text-sm font-bold text-slate-700">No integration activity</p>
            <p className="text-xs text-slate-500">When tenants create API keys or receive webhooks, their activity appears here</p>
          </div>
        ) : (
          <div className="max-h-72 overflow-y-auto">
            <table className="min-w-full divide-y divide-slate-200 text-xs">
              <thead className="bg-slate-50 uppercase text-slate-500">
                <tr>
                  <th scope="col" className="px-4 py-2 text-left font-semibold">Organization</th>
                  <th scope="col" className="px-4 py-2 text-right font-semibold">API Keys</th>
                  <th scope="col" className="px-4 py-2 text-right font-semibold">Webhook Events</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.integrationsByOrg.map((r) => (
                  <tr key={r.orgId}>
                    <td className="px-4 py-2 font-semibold text-navy-900">{r.orgName}</td>
                    <td className="px-4 py-2 text-right font-mono">{r.apiKeyCount}</td>
                    <td className="px-4 py-2 text-right font-mono">{r.webhookCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main Admin Page
// ---------------------------------------------------------------------------

export default function SuperAdminPage() {
  const [section, setSection] = useState<Section>("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [data, setData] = useState<AdminOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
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

  useEffect(() => { void load(); }, [load]);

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

  useEffect(() => {
    if ((section === "system" || section === "dashboard") && !system && !systemLoading) void loadSystem();
  }, [section, system, systemLoading, loadSystem]);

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

  const inquiryCount = data?.contactInquiries?.filter((i) => i.status === "OPEN").length ?? 0;

  const sectionTitles: Record<Section, string> = {
    dashboard: "Dashboard",
    tenants: "Organizations & Plans",
    inquiries: "Contact Inquiries",
    support: "Support Cases",
    billing: "Billing & Revenue",
    rules: "13-Country Compliance Rules",
    gateways: "Gateway Telemetry",
    processing: "Document Processing Health",
    security: "Security & Privacy",
    incidents: "Incidents & Maintenance",
    flags: "Feature Flags & Pilots",
    content: "Content & Localization",
    partners: "Partner Integrations",
    developer: "Developer Ecosystem",
    audit: "Staff Audit Trail",
    system: "System & Configuration",
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-canvas">
        <div className="text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-accent-500" />
          <p className="mt-3 text-sm font-semibold text-navy-900">Loading Control Plane…</p>
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="flex h-screen items-center justify-center bg-canvas">
        <div className="rounded-2xl border border-red-200 bg-red-50 px-8 py-6 text-center">
          <ShieldAlert className="mx-auto h-8 w-8 text-red-600" />
          <p className="mt-3 text-sm font-bold text-red-800">{error}</p>
          <p className="mt-1 text-xs text-red-600">Staff authentication required at /admin/login</p>
        </div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="flex h-screen bg-canvas">
      {/* Mobile sidebar overlay */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 lg:hidden" onClick={() => setMobileSidebarOpen(false)}>
          <div className="w-60" onClick={(e) => e.stopPropagation()}>
            <Sidebar section={section} setSection={(s) => { setSection(s); setMobileSidebarOpen(false); }} collapsed={false} setCollapsed={() => {}} inquiryCount={inquiryCount} />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <Sidebar section={section} setSection={setSection} collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} inquiryCount={inquiryCount} />
      </div>

      {/* Main content */}
      <main className={`flex-1 overflow-y-auto transition-all duration-300 ${sidebarCollapsed ? "lg:ml-16" : "lg:ml-60"}`}>
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-6 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => setMobileSidebarOpen(true)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden">
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-lg font-extrabold text-navy-900">{sectionTitles[section]}</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => void load()} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50">
              <RefreshCw className="h-3.5 w-3.5" /> Refresh
            </button>
            <button
              onClick={async () => { await fetch("/api/v1/admin/auth", { method: "DELETE" }); window.location.href = "/admin/login"; }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="p-6">
          {section === "dashboard" && <DashboardSection data={data} system={system} onNavigate={setSection} />}
          {section === "tenants" && <TenantSection data={data} toast={(m) => setToast(m)} setError={(m) => setError(m)} reload={load} />}
          {section === "inquiries" && <InquirySection data={data} toast={(m) => setToast(m)} setError={(m) => setError(m)} reload={load} />}
          {section === "support" && <SupportSection toast={(m) => setToast(m)} />}
          {section === "billing" && <BillingSection toast={(m) => setToast(m)} />}
          {section === "rules" && <RulesSection />}
          {section === "gateways" && <GatewaySection data={data} />}
          {section === "processing" && <ProcessingSection toast={(m) => setToast(m)} />}
          {section === "security" && <SecuritySection data={data} toast={(m) => setToast(m)} />}
          {section === "incidents" && <IncidentSection toast={(m) => setToast(m)} />}
          {section === "flags" && <FeatureFlagSection toast={(m) => setToast(m)} />}
          {section === "content" && <ContentSection toast={(m) => setToast(m)} />}
          {section === "partners" && <PartnerSection toast={(m) => setToast(m)} />}
          {section === "developer" && <DeveloperSection />}
          {section === "audit" && <AuditSection data={data} />}
          {section === "system" && <SystemSection system={system} loading={systemLoading} onRefresh={() => void loadSystem()} onTestEmail={() => void sendTestEmail()} emailTesting={emailTesting} />}
        </div>
      </main>

      {/* Toast notifications */}
      {toast && <Toast message={toast} onDismiss={() => setToast(null)} />}
      {error && data && <ErrorBanner message={error} onDismiss={() => setError(null)} />}
    </div>
  );
}
