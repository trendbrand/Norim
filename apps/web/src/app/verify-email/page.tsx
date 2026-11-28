"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { btnPrimary } from "@/components/ui";
import { useLocale } from "@/components/LocaleProvider";
import { AUTHFLOW_STRINGS } from "@/lib/i18n";

function VerifyInner() {
  const { locale } = useLocale();
  const t = AUTHFLOW_STRINGS[locale];
  const params = useSearchParams();
  const token = params.get("token") || "";
  const [state, setState] = useState<"loading" | "ok" | "err">(token ? "loading" : "err");
  const [msg, setMsg] = useState(token ? t.vVerifying : t.vMissingToken);

  useEffect(() => {
    if (!token) return;
    void fetch("/api/auth/verify-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
      .then(async (res) => {
        const d = await res.json();
        if (!res.ok) throw new Error(d.error || t.vFailed);
        setState("ok");
        setMsg(d.message || t.vVerified);
      })
      .catch((err) => {
        setState("err");
        setMsg(err instanceof Error ? err.message : t.vInvalid);
      });
  }, [token, t]);

  return (
    <div className="bg-navy-950 py-16 px-4">
      <div className="mx-auto max-w-md rounded-3xl border border-navy-800 bg-white p-8 text-center shadow-2xl">
        <div className="flex justify-center">
          <BrandLogo variant="light" />
        </div>
        <div className="mt-6 flex justify-center">
          {state === "loading" ? (
            <Loader2 className="h-10 w-10 animate-spin text-accent-500" />
          ) : state === "ok" ? (
            <CheckCircle2 className="h-10 w-10 text-emerald-600" />
          ) : (
            <XCircle className="h-10 w-10 text-red-600" />
          )}
        </div>
        <h1 className="mt-4 text-xl font-extrabold text-navy-900">
          {state === "ok" ? t.vTitleOk : state === "loading" ? t.vTitleLoading : t.vTitleErr}
        </h1>
        <p className="mt-2 text-xs text-slate-600">{msg}</p>
        <div className="mt-6">
          <Link href="/dashboard" className={`${btnPrimary} w-full py-3 text-sm`}>
            {t.vContinueWorkspace}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-sm text-slate-500">Verifying…</div>}>
      <VerifyInner />
    </Suspense>
  );
}
