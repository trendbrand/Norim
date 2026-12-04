"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Navbar } from "./Navbar";
import { AppShell } from "./AppShell";

export const APP_ROUTE_PREFIXES = [
  "/dashboard",
  "/invoices",
  "/inbox",
  "/compliance",
  "/payments",
  "/accountant",
  "/recurring",
  "/automations",
  "/reports",
  "/customers",
  "/catalog",
  "/batch",
  "/exports",
  "/settings",
  "/onboarding",
  "/create",
];

export function isAppRoute(pathname: string): boolean {
  return APP_ROUTE_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

/**
 * Chooses the chrome for a route. The platform control plane (/admin) is a
 * SEPARATE realm: it never uses the customer AppShell (which depends on a
 * customer session) nor the public marketing nav — so a customer session can
 * neither render nor be required by the admin surface.
 */
function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[9999] focus:rounded-xl focus:bg-brand-600 focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
    >
      Skip to content
    </a>
  );
}

export function SiteChrome({ children, footer }: { children: React.ReactNode; footer: React.ReactNode }) {
  const pathname = usePathname() || "/";

  if (pathname === "/admin/login") {
    return <><SkipToContent /><main id="main-content" className="flex-1">{children}</main></>;
  }
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return (
      <><SkipToContent /><div className="min-h-screen bg-canvas">
        <main id="main-content" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div></>
    );
  }

  if (pathname.startsWith("/pay/")) {
    return <><SkipToContent /><main id="main-content" className="flex-1">{children}</main></>;
  }

  if (isAppRoute(pathname)) {
    return <><SkipToContent /><AppShell>{children}</AppShell></>;
  }
  return (
    <>
      <SkipToContent />
      <Navbar />
      <main id="main-content" className="flex-1">{children}</main>
      {footer}
    </>
  );
}
