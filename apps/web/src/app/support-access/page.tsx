"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, Clock, Loader2, ShieldAlert, ShieldCheck, X, XCircle } from "lucide-react";
import { Alert, Card, PageHeader, apiJson } from "@/components/ui";

interface Grant {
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
  caseSubject: string;
  caseSeverity: string;
}

export default function SupportAccessPage() {
  const [pending, setPending] = useState<Grant[]>([]);
  const [active, setActive] = useState<Grant[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [toast, setToast] = useState<{ kind: "success" | "error"; text: string } | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const r = await apiJson<{ pending: Grant[]; active: Grant[] }>("/api/v1/support-grants");
      setPending(r.pending);
      setActive(r.active);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  async function approve(grantId: string) {
    setBusy(grantId);
    try {
      await apiJson("/api/v1/support-grants", { method: "POST", body: JSON.stringify({ action: "APPROVE", grantId }) });
      setToast({ kind: "success", text: "Support access approved" });
      await load();
    } catch (err) {
      setToast({ kind: "error", text: err instanceof Error ? err.message : "Failed to approve" });
    } finally {
      setBusy(null);
    }
  }

  async function revoke(grantId: string) {
    setBusy(grantId);
    try {
      await apiJson("/api/v1/support-grants", { method: "POST", body: JSON.stringify({ action: "REVOKE", grantId }) });
      setToast({ kind: "success", text: "Support access revoked" });
      await load();
    } catch (err) {
      setToast({ kind: "error", text: err instanceof Error ? err.message : "Failed to revoke" });
    } finally {
      setBusy(null);
    }
  }

  function fmtDate(s: string) {
    return s ? s.slice(0, 16).replace("T", " ") : "—";
  }

  const severityColor: Record<string, string> = {
    LOW: "bg-slate-100 text-slate-700",
    MEDIUM: "bg-amber-100 text-amber-800",
    HIGH: "bg-orange-100 text-orange-800",
    CRITICAL: "bg-red-100 text-red-800",
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Support Access"
        subtitle="Review and manage NormInvoice support team access to your workspace"
      />

      {toast && <Alert kind={toast.kind}>{toast.text}</Alert>}

      {loading ? (
        <div className="flex items-center gap-2 py-12 text-sm text-slate-400">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading access requests…
        </div>
      ) : (
        <>
          {/* Pending approval */}
          {pending.length > 0 && (
            <Card
              title={
                <span className="flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4 text-amber-600" /> Pending Access Requests ({pending.length})
                </span>
              }
              description="These requests are awaiting your approval. Support staff cannot access your data until you approve."
            >
              <div className="space-y-3">
                {pending.map((g) => (
                  <div key={g.id} className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4 text-amber-600" />
                          <p className="text-sm font-bold text-slate-900">{g.caseSubject}</p>
                          <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${severityColor[g.caseSeverity] || ""}`}>{g.caseSeverity}</span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600">
                          <strong>Purpose:</strong> {g.purpose}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          Staff: {g.staffEmail} · Scope: {g.scope} · Expires: {fmtDate(g.expiresAt)}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          disabled={busy === g.id}
                          onClick={() => void approve(g.id)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50"
                        >
                          {busy === g.id ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
                          Approve
                        </button>
                        <button
                          type="button"
                          disabled={busy === g.id}
                          onClick={() => void revoke(g.id)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-bold text-red-700 hover:bg-red-100 disabled:opacity-50"
                        >
                          <XCircle className="h-3.5 w-3.5" /> Deny
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Active grants */}
          <Card
            title={
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-600" /> Active Access Sessions ({active.length})
              </span>
            }
            description="Support staff currently have read-only access to your workspace through these approved grants."
          >
            {active.length === 0 ? (
              <div className="flex flex-col items-center gap-2 py-8 text-center">
                <ShieldCheck className="h-8 w-8 text-emerald-500" />
                <p className="text-sm font-bold text-slate-900">No active support access</p>
                <p className="text-xs text-slate-500">Your workspace data is not being accessed by support staff</p>
              </div>
            ) : (
              <div className="space-y-2">
                {active.map((g) => (
                  <div key={g.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-xs">
                    <div>
                      <p className="font-semibold text-slate-900">{g.caseSubject}</p>
                      <p className="text-[11px] text-slate-500">
                        Staff: {g.staffEmail} · {g.scope} · Approved by {g.grantedBy} · Expires {fmtDate(g.expiresAt)}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={busy === g.id}
                      onClick={() => void revoke(g.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-[11px] font-bold text-red-700 hover:bg-red-100 disabled:opacity-50"
                    >
                      {busy === g.id ? <Loader2 className="h-3 w-3 animate-spin" /> : <X className="h-3 w-3" />}
                      Revoke
                    </button>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Info banner */}
          {pending.length === 0 && active.length === 0 && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center">
              <Clock className="mx-auto h-8 w-8 text-slate-400" />
              <p className="mt-2 text-sm font-bold text-slate-700">No pending or active support access</p>
              <p className="mt-1 text-xs text-slate-500">
                If NormInvoice support needs to access your workspace, a request will appear here for your approval.
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
