"use client";

export default function SupportAccessError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-16 text-center">
      <span className="rounded-full bg-red-50 px-3 py-1 font-mono text-xs font-bold text-red-700">Support Access Error</span>
      <h2 className="mt-4 text-xl font-extrabold text-slate-900">Failed to load support access</h2>
      <p className="mt-2 text-sm text-slate-600">{error.message || "An unexpected error occurred."}</p>
      <button type="button" onClick={reset} className="mt-6 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-700">
        Retry
      </button>
    </div>
  );
}
