"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BarChart3, Download, FileSpreadsheet, Loader2 } from "lucide-react";
import { Card, PageHeader, apiJson, btnSecondary, formatMoney } from "@/components/ui";
import { useLocale } from "@/components/LocaleProvider";
import { REPORTS_STRINGS } from "@/lib/i18n";

interface AnalyticsReport {
  generatedAt: string;
  kpis: {
    totalInvoiced: number;
    totalCollected: number;
    totalOutstanding: number;
    firstPassValidationRate: number;
    deliveryRate: number;
    outgoingCount: number;
    incomingCount: number;
    payablesUnpaid: number;
    payablesPendingApproval: number;
  };
  ageing: { current: number; days1to30: number; days31to60: number; days60plus: number };
  vatSummary: Array<{ category: string; rate: number; netTotal: number; taxTotal: number }>;
  byCountry: Array<{ country: string; count: number; grossTotal: number }>;
}

export default function ReportsPage() {
  const { locale } = useLocale();
  const t = REPORTS_STRINGS[locale];
  const [data, setData] = useState<AnalyticsReport | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void apiJson<AnalyticsReport>("/api/v1/reports")
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return (
      <div className="flex items-center gap-2 py-20 text-sm text-slate-500">
        <Loader2 className="h-4 w-4 animate-spin" /> {t.loading}
      </div>
    );
  }

  const k = data.kpis;

  return (
    <div className="space-y-6">
      <PageHeader
        title={t.title}
        subtitle={t.subtitle}
        actions={
          <>
            <a href="/api/v1/reports/export?format=csv" className={btnSecondary}>
              <FileSpreadsheet className="h-4 w-4" /> {t.exportCsv}
            </a>
            <a href="/api/v1/reports/export?format=json" className={btnSecondary}>
              <Download className="h-4 w-4" /> {t.exportJson}
            </a>
            <Link href="/exports" className={btnSecondary}>
              <Download className="h-4 w-4" /> {t.datevFec}
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: t.kpiInvoiced, value: formatMoney(k.totalInvoiced), sub: t.kpiInvoicedSub(k.outgoingCount) },
          { label: t.kpiCollected, value: formatMoney(k.totalCollected), sub: t.kpiCollectedSub, color: "text-emerald-700" },
          { label: t.kpiOutstanding, value: formatMoney(k.totalOutstanding), sub: t.kpiOutstandingSub, color: k.totalOutstanding > 0 ? "text-amber-600" : "text-slate-900" },
          { label: t.kpiCompliance, value: `${k.firstPassValidationRate}%`, sub: t.kpiComplianceSub(k.deliveryRate), color: "text-brand-700" },
        ].map((card) => (
          <div key={card.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase text-slate-500">{card.label}</p>
            <p className={`mt-2 text-2xl font-extrabold tabular-money ${card.color || "text-slate-900"}`}>{card.value}</p>
            <p className="mt-1 text-xs text-slate-500">{card.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card title={t.ageingTitle} description={t.ageingDesc}>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: t.ageCurrent, val: data.ageing.current, cls: "bg-slate-50 text-slate-900" },
              { label: t.age1to30, val: data.ageing.days1to30, cls: "bg-amber-50 text-amber-800" },
              { label: t.age31to60, val: data.ageing.days31to60, cls: "bg-orange-50 text-orange-800" },
              { label: t.age60plus, val: data.ageing.days60plus, cls: "bg-red-50 text-red-800" },
            ].map((b) => (
              <div key={b.label} className={`rounded-xl border border-slate-200 p-3.5 ${b.cls}`}>
                <p className="text-[11px] font-semibold opacity-80">{b.label}</p>
                <p className="mt-1.5 font-mono text-sm font-extrabold tabular-money">{formatMoney(b.val)}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700">
            {t.payablesLine(formatMoney(k.payablesUnpaid), k.incomingCount, k.payablesPendingApproval)}
          </div>
        </Card>

        <Card title={t.byCountryTitle}>
          {data.byCountry.length === 0 ? (
            <p className="text-xs text-slate-500">{t.noInvoices}</p>
          ) : (
            <div className="space-y-2.5 text-xs">
              {data.byCountry.map((c) => (
                <div key={c.country} className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-3.5 py-2.5">
                  <span className="font-mono font-bold text-slate-900">{c.country}</span>
                  <span className="text-slate-500">{t.invoiceCount(c.count)}</span>
                  <span className="font-mono font-bold tabular-money text-slate-900">{formatMoney(c.grossTotal)}</span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <Card
        title={
          <span className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-brand-600" /> {t.vatTitle}
          </span>
        }
      >
        {data.vatSummary.length === 0 ? (
          <p className="text-xs text-slate-500">{t.noVat}</p>
        ) : (
          <div className="-mx-6 -my-6 overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-xs">
              <thead className="bg-slate-50 uppercase text-slate-500">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left font-semibold">{t.thCategory}</th>
                  <th scope="col" className="px-6 py-3 text-right font-semibold">{t.thRate}</th>
                  <th scope="col" className="px-6 py-3 text-right font-semibold">{t.thNet}</th>
                  <th scope="col" className="px-6 py-3 text-right font-semibold">{t.thVat}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.vatSummary.map((v) => (
                  <tr key={`${v.category}:${v.rate}`}>
                    <td className="px-6 py-3 font-mono font-bold text-slate-900">{v.category}</td>
                    <td className="px-6 py-3 text-right font-mono">{v.rate}%</td>
                    <td className="px-6 py-3 text-right font-mono tabular-money">{formatMoney(v.netTotal)}</td>
                    <td className="px-6 py-3 text-right font-mono font-bold tabular-money text-brand-700">{formatMoney(v.taxTotal)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
