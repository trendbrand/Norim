"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Download, FileArchive, FileSpreadsheet, ShieldCheck, AlertTriangle } from "lucide-react";
import { Card, PageHeader, apiJson, btnPrimary, btnSecondary, inputCls, labelCls } from "@/components/ui";
import { useLocale } from "@/components/LocaleProvider";
import { EXPORTS_STRINGS } from "@/lib/i18n";

interface AuditVerification {
  verified: boolean;
  totalEvents: number;
  brokenAtEventId: number | null;
}

export default function ExportsPage() {
  const { locale } = useLocale();
  const t = EXPORTS_STRINGS[locale];
  const year = new Date().getFullYear();
  const [fromDate, setFromDate] = useState(`${year}-01-01`);
  const [toDate, setToDate] = useState(new Date().toISOString().slice(0, 10));
  const [skr, setSkr] = useState<"SKR03" | "SKR04">("SKR03");
  const [consultant, setConsultant] = useState("10001");
  const [client, setClient] = useState("20001");
  const [chain, setChain] = useState<AuditVerification | null>(null);

  useEffect(() => {
    void apiJson<{ verification: AuditVerification }>("/api/v1/audit/verify").then((d) => setChain(d.verification));
  }, []);

  const rangeQs = new URLSearchParams();
  if (fromDate) rangeQs.set("from", fromDate);
  if (toDate) rangeQs.set("to", toDate);

  const datevUrl = `/api/v1/exports/datev?skr=${skr}&consultant=${encodeURIComponent(consultant)}&client=${encodeURIComponent(client)}&${rangeQs.toString()}`;
  const fecUrl = `/api/v1/exports/fec?${rangeQs.toString()}`;
  const archiveUrl = `/api/v1/exports/archive-zip?skr=${skr}&${rangeQs.toString()}`;
  const gobdUrl = `/api/v1/exports/verfahrensdokumentation`;

  return (
    <div className="space-y-6">
      <PageHeader
        title={t.title}
        subtitle={t.subtitle}
      />

      {chain && (
        <div
          className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-xs font-semibold ${
            chain.verified
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-red-200 bg-red-50 text-red-900"
          }`}
        >
          <span className="flex items-center gap-2">
            {chain.verified ? <CheckCircle2 className="h-5 w-5 text-emerald-600" /> : <AlertTriangle className="h-5 w-5 text-red-600" />}
            {chain.verified
              ? t.chainVerified(chain.totalEvents)
              : t.chainBroken(chain.brokenAtEventId)}
          </span>
          <a href={gobdUrl} className="underline">
            {t.downloadVerfahren}
          </a>
        </div>
      )}

      <Card title={t.paramsTitle} description={t.paramsDesc}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <label className={labelCls}>
            {t.fromDate}
            <input type="date" className={inputCls} value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
          </label>
          <label className={labelCls}>
            {t.toDate}
            <input type="date" className={inputCls} value={toDate} onChange={(e) => setToDate(e.target.value)} />
          </label>
          <label className={labelCls}>
            {t.chartOfAccounts}
            <select className={inputCls} value={skr} onChange={(e) => setSkr(e.target.value as "SKR03" | "SKR04")}>
              <option value="SKR03">SKR03 (Standard)</option>
              <option value="SKR04">SKR04 (Abschlussgliederung)</option>
            </select>
          </label>
          <label className={labelCls}>
            {t.beraternummer}
            <input className={`${inputCls} font-mono`} value={consultant} onChange={(e) => setConsultant(e.target.value)} />
          </label>
          <label className={labelCls}>
            {t.mandantennummer}
            <input className={`${inputCls} font-mono`} value={client} onChange={(e) => setClient(e.target.value)} />
          </label>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card title={t.archiveTitle} description={t.archiveDesc}>
          <a href={archiveUrl} className={btnPrimary}>
            <FileArchive className="h-4 w-4" /> {t.archiveBtn}
          </a>
        </Card>

        <Card title={t.datevTitle} description={t.datevDesc}>
          <a href={datevUrl} className={btnSecondary}>
            <FileSpreadsheet className="h-4 w-4" /> {t.datevBtn(skr)}
          </a>
        </Card>

        <Card title={t.fecTitle} description={t.fecDesc}>
          <a href={fecUrl} className={btnSecondary}>
            <Download className="h-4 w-4" /> {t.fecBtn}
          </a>
        </Card>

        <Card title={t.gobdTitle} description={t.gobdDesc}>
          <a href={gobdUrl} className={btnSecondary}>
            <ShieldCheck className="h-4 w-4" /> {t.gobdBtn}
          </a>
        </Card>
      </div>
    </div>
  );
}
