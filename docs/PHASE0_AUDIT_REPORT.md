# NormInvoice — Phase 0 Audit Report

**Date**: 2026-12-02  
**Auditor**: Claude Opus 4.6  
**Scope**: Complete codebase investigation — financial accuracy, EU compliance, auth, security, billing, integrations  
**Method**: Static analysis of all source files against the EN 16931 standard, OWASP Top 10, GoBD requirements, and business logic correctness  

---

## Executive Summary

NormInvoice is a well-architected EU e-invoicing SaaS with strong foundations: proper HMAC-SHA256 session signing, AES-256-GCM encryption at rest, GoBD hash-chain audit trail, EN 16931 compliance validation, and strict multi-tenant isolation via org_id scoping. The codebase demonstrates security-first design with separate staff/customer auth realms, fail-fast production guards, and defense-in-depth layers.

However, the audit uncovered **3 P0 critical bugs** (must fix before launch), **4 P1 high-priority issues**, and several P2/P3 items. The most severe finding is a **plan quota mismatch** between the Paddle webhook handler and the billing checkout configuration, which causes paying customers to receive incorrect monthly invoice quotas.

---

## P0 — Critical / Must-Fix Before Launch

### P0-1: Paddle webhook PLAN_QUOTAS diverged from billing PLAN_CONFIG

**Files**: `apps/web/src/app/api/webhooks/paddle/route.ts:6-11` vs `apps/web/src/app/api/v1/billing/checkout/route.ts:26-93`

**Bug**: Two independent quota dictionaries define different values for the same tiers:

| Tier | Webhook handler | Billing checkout | Impact |
|------|----------------|-----------------|--------|
| free | 3 | 5 | Customer gets fewer free invoices than promised |
| starter | **MISSING** | 40 | Falls through to "solo" default → 100 (2.5× overprovision) |
| solo | 100 | 150 | Customer pays for 150 but gets 100 (underprovision) |
| business | 500 | 500 | ✓ Match |
| agency | 2500 | 2500 | ✓ Match |

**Consequence**: When Paddle sends `subscription.activated` for a Solo customer, they receive a quota of 100 instead of 150. For Starter customers, they receive 100 instead of 40. This is a **financial correctness and contractual** issue — customers either can't use what they paid for, or get more than their plan allows.

**Fix**: Extract `PLAN_QUOTAS` into a single shared constant used by both the webhook handler and the billing checkout route. Add the missing "starter" tier to the webhook handler.

---

### P0-2: Paddle webhook falls back to demo org when org_id is missing

**File**: `apps/web/src/app/api/webhooks/paddle/route.ts:47`

```typescript
const orgId = payload.data?.custom_data?.org_id || "org_demo_nordcloud_01";
```

**Bug**: If a Paddle webhook event arrives without `custom_data.org_id` (e.g., a subscription created before custom_data was configured, or a Paddle configuration error), the subscription change is silently applied to the demo org instead of returning an error.

**Consequence**: A real customer's payment could activate, upgrade, or cancel the demo org's subscription while the paying customer's org remains unchanged. No error is surfaced to Paddle (the endpoint returns 200), so no retry with correct data occurs.

**Fix**: Return HTTP 400 when `org_id` is missing from `custom_data`, so Paddle retries and the operations team is alerted:

```typescript
if (!orgId) {
  return NextResponse.json(
    { error: "Missing custom_data.org_id in Paddle webhook payload" },
    { status: 400 }
  );
}
```

---

### P0-3: Demo login guard defaults to allow (inverted fail-safe)

**File**: `apps/web/src/app/api/auth/login/route.ts:22`

```typescript
if (body.demo && process.env.ENABLE_DEMO_LOGIN === "false") {
```

**Bug**: The guard only blocks demo login when `ENABLE_DEMO_LOGIN` is **explicitly** set to `"false"`. If the env var is unset (undefined), the check evaluates to `false` and demo login proceeds.

The correct fail-safe pattern is `!== "true"` (default-deny):

```typescript
if (body.demo && process.env.ENABLE_DEMO_LOGIN !== "true") {
```

**Mitigating factor**: The demo account is only seeded when `ENABLE_DEMO_LOGIN === "true"` in production (`db-store.ts:921`), so the demo user typically won't exist. However, if a development database is copied to production or the demo account is seeded through any other path, this guard fails to protect it.

**Fix**: Invert the check to default-deny.

---

## P1 — High Priority / Fix Before Launch

### P1-1: APP_DOMAIN / NEXT_PUBLIC_APP_URL not enforced for production

**Files**: `apps/web/src/lib/billing-lifecycle.ts:29-31`, email templates, registration flow

**Issue**: The `appUrl()` helper falls back to `"https://norminvoice.com"` when neither `APP_DOMAIN` nor `NEXT_PUBLIC_APP_URL` is set. For production deployment on `norminvoice.com`, this causes all email links (verification, password reset, billing upgrade, trial reminders) to point to the wrong domain.

**Fix**: Add a fail-fast check in production:

```typescript
if (process.env.NODE_ENV === "production" && !process.env.APP_DOMAIN && !process.env.NEXT_PUBLIC_APP_URL) {
  throw new Error("FATAL: APP_DOMAIN or NEXT_PUBLIC_APP_URL must be set in production.");
}
```

---

### P1-2: CSRF middleware passes when Origin header is absent

**File**: `apps/web/src/middleware.ts:148-149`

```typescript
if (origin && host) {  // Only checks when BOTH are present
```

**Issue**: The CSRF same-origin guard only fires when the `Origin` header is present. If a request omits the `Origin` header, the CSRF check is skipped entirely.

**Mitigating factor**: The session cookie uses `sameSite: "lax"`, which prevents browsers from sending cookies on cross-origin POST requests. This makes the attack surface theoretical on modern browsers.

**Fix**: When `Origin` is absent on a cookie-authenticated mutation, either:
- Block the request (safest: `if (!origin) return 403`)
- Require a custom header (e.g., `X-Requested-With`) as an additional CSRF token

---

### P1-3: In-memory rate limiter Map grows unbounded

**File**: `apps/web/src/lib/auth.ts:92-106`

**Issue**: The `rateWindows` Map filters expired entries within each key but never removes keys entirely. Over time with many unique IPs hitting the login endpoint, the Map grows without bound.

**Fix**: Add periodic pruning (e.g., every 1000 calls, delete keys whose arrays are empty after filtering).

---

### P1-4: Error catch blocks expose internal details to API callers

**Files**: Multiple API routes (`login/route.ts:103`, `register/route.ts:117`, `invoices/route.ts:150`, etc.)

```typescript
{ error: err instanceof Error ? err.message : "Login failed" }
```

**Issue**: Internal error messages (which may include SQL errors, file system paths, or stack details) are returned verbatim to the client. In production, this leaks implementation details.

**Fix**: Log the full error server-side, return a generic message to the client:

```typescript
console.error("Login error:", err);
return NextResponse.json({ error: "An unexpected error occurred." }, { status: 500 });
```

---

## P2 — Medium Priority

### P2-1: Email recipient validation is too permissive

**File**: `apps/web/src/app/api/v1/invoices/[id]/send/route.ts:63`

The custom recipient email from `body.recipientEmail` is only validated by checking `recipient.includes("@")`. This allows malformed addresses and could permit SMTP header injection if the email library doesn't sanitize properly (nodemailer does sanitize, but defense-in-depth is warranted).

**Fix**: Use a stricter regex or the same validation pattern used in registration (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`).

---

### P2-2: Password validation allows weak passwords

**File**: `apps/web/src/app/api/auth/register/route.ts:38`

```typescript
const pwStrong = pw.length >= 8 && /[A-Za-z]/.test(pw) && /[0-9]/.test(pw);
```

This allows passwords like `aaaaaaaa1` (trivially guessable). Consider requiring uppercase + lowercase + number, or checking against a breached password list.

---

### P2-3: Webhook PLAN_QUOTAS type doesn't include "starter" or "trial"

**File**: `apps/web/src/app/api/webhooks/paddle/route.ts:6`

The TypeScript type `Record<"free" | "solo" | "business" | "agency", number>` omits "starter" and "trial". This means TypeScript doesn't catch the missing tier at compile time. The runtime fallback to "solo" silently assigns the wrong quota.

---

### P2-4: Session token does not bind to org

**Files**: `apps/web/src/lib/auth.ts:44-52`, `apps/web/src/lib/security.ts:58-174`

The session token contains `orgId`, but if a user is a member of multiple orgs (the memberships table supports this), the token is bound to the org at login time. There's no mechanism to switch orgs without re-authenticating. This is noted for future multi-org support.

---

### P2-5: SQLite WAL checkpoint not scheduled

**File**: `apps/web/src/lib/db-store.ts` (getDb initialization)

The database uses WAL mode but doesn't schedule periodic `PRAGMA wal_checkpoint(TRUNCATE)` calls. The WAL file can grow large under sustained write load. The SQLite documentation recommends periodic checkpointing for long-running server processes.

---

## P3 — Low Priority / Deferred

### P3-1: Billing lifecycle timer uses setInterval (not cron-safe)

**File**: `apps/web/src/lib/billing-lifecycle.ts:99-100`

The hourly lifecycle check uses `setInterval`. Timer drift over long uptimes is negligible, but if two server processes run simultaneously (e.g., during a blue-green deploy), both run the lifecycle. The deduplication (`lastReminderAt !== today`) prevents duplicate emails, but `suspendOrgSubscription` could race.

### P3-2: CSP allows 'unsafe-inline' and 'unsafe-eval'

**File**: `apps/web/src/middleware.ts:166-167`

The Content Security Policy includes `'unsafe-inline'` for scripts and `'unsafe-eval'`. This weakens XSS protection. Consider using nonces or hashes for inline scripts.

### P3-3: No Permissions-Policy for interest-cohort (FLoC)

**File**: `apps/web/src/middleware.ts:182`

The Permissions-Policy header doesn't include `interest-cohort=()` to opt out of FLoC/Topics. Minor privacy concern.

### P3-4: nodemailer transport created per email

**File**: `apps/web/src/lib/email-dispatcher.ts:51-59`

A new SMTP transport is created for every email sent. For high-volume sending, this creates unnecessary TCP connection overhead. Should create the transport once and reuse it.

### P3-5: Incoming invoice duplicate detection timing

**File**: `apps/web/src/lib/db-store.ts` (saveIncomingInvoiceForOrg)

Duplicate detection is based on `invoiceNumber + senderVatId`. If two webhooks arrive simultaneously with the same invoice, both could pass the duplicate check before either insert completes. The SQLite serialized writes mitigate this for single-process, but it's not safe for multi-process.

---

## Architecture Strengths (No Action Needed)

These areas were inspected and found to be correctly implemented:

1. **Session Security**: HMAC-SHA256 signed cookies with timing-safe comparison, session versioning for password-change revocation, 7-day TTL, HttpOnly + Secure + SameSite=Lax.

2. **Staff/Customer Auth Separation**: Completely independent auth realms with separate cookies (`norminvoice_session` vs `ni_staff_session`), separate signing secrets, and separate guards. Customer sessions can never access admin APIs.

3. **Encryption at Rest**: AES-256-GCM for integration secrets (Stripe keys, SMTP credentials) and TOTP secrets with proper IV generation. Fail-fast in production if encryption key is the dev fallback.

4. **GoBD Audit Trail**: Tamper-evident SHA-256 hash chain per organization with proper chain linking (`prevHash|orgId|invoiceId|eventType|payloadJson|createdAt`). Chain verification function exists.

5. **EN 16931 Validation**: Comprehensive validator covering BR-01 through BR-16, BR-CO-09 through BR-CO-16, BR-S-08, BR-AE-02, BR-E-10, BR-G-01, BR-DE-* (XRechnung), and BR-FR-05 (Factur-X).

6. **Financial Calculations**: HALF_UP rounding with epsilon guard in `toCents()`, proper VAT bucketing by (category, rate), document-level adjustments applied proportionally.

7. **Webhook Signature Verification**: Both Paddle and Stripe webhooks use HMAC-SHA256 with timing-safe comparison and 5-minute replay tolerance. No bypass mechanisms.

8. **Multi-tenant Isolation**: All queries are scoped by `org_id`. The `requireTenantAuth()` guard is used consistently across all API routes.

9. **Demo Account Hardening**: Demo account is explicitly blocked from super-admin access even if listed in `SUPERADMIN_EMAILS`. Demo seeding is properly gated in production.

10. **Durable Transmission Outbox**: At-least-once delivery with idempotency keys, exponential backoff, dead-letter queue, and atomic job claiming.

---

## Recommended Fix Order

1. **P0-1** (Paddle quota mismatch) — Immediate: extract shared `PLAN_QUOTAS`, add "starter" tier
2. **P0-2** (Paddle orgId fallback) — Immediate: return 400 on missing org_id
3. **P0-3** (Demo login guard) — Immediate: invert to `!== "true"`
4. **P1-1** (APP_DOMAIN enforcement) — Before production deploy
5. **P1-2** (CSRF Origin check) — Before production deploy
6. **P1-3** (Rate limiter cleanup) — Before production deploy
7. **P1-4** (Error message sanitization) — Before production deploy
8. P2 items — Next sprint
9. P3 items — Backlog
