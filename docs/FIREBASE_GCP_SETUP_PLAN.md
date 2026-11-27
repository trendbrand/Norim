# NormInvoice on Firebase / Google Cloud (Blaze) — Deep Analysis & Setup Plan

_Project: `noraminvoice` · Prepared 2026-11-24 · status: plan + decision needed before any console changes._

## 0. The one decision that changes everything (read first)

**Firebase's database is Firestore (NoSQL). This app is relational SQL and cannot use Firestore without a full rewrite.** Evidence from the code:

- Data layer is `node:sqlite` (single-node) with a **PostgreSQL** production path — `apps/web/src/lib/db-store.ts`, `db-repository.ts`, `pg-persistence.ts`, env `DATABASE_URL`. Dozens of relational tables, foreign keys, `BEFORE UPDATE/DELETE` audit triggers, SHA-256 hash-chaining, Row-Level Security design.
- Auth is **custom**: scrypt password hashing + HMAC-signed `norminvoice_session` cookie, `AUTH_SECRET`, session-version revocation, a **separate staff/super-admin realm** (`STAFF_AUTH_SECRET`). Not Firebase Auth.
- No Firebase/Firestore anywhere in the repo.

**Conclusion:** we do **not** use Firestore. On your Blaze project we use the Google Cloud services that *do* fit a relational Next.js app:

| Need | Correct GCP/Firebase service | Why |
| --- | --- | --- |
| Database | **Cloud SQL for PostgreSQL** | The app already targets Postgres via `DATABASE_URL`. Drop-in. |
| App hosting (Next.js SSR) | **Firebase App Hosting** (preferred — it runs Next.js on Cloud Run for you) or **Cloud Run** directly | SSR + API routes + webhooks need a server, not static hosting. |
| Secrets | **Secret Manager** | `AUTH_SECRET`, `APP_ENCRYPTION_KEY_HEX`, `DATABASE_URL`, webhook/API secrets. |
| Login / signup | **Keep the existing custom auth** | It already works, is multi-tenant, and is wired through the whole app. Firebase Auth is **not** needed and does not fit the org model without rework. |
| PDF/A-3 strict pipeline (optional) | **Cloud Run** service for `einvoice-engine` (Ghostscript/veraPDF) | `EINVOICE_ENGINE_URL`. Optional — the app generates valid hybrid PDFs without it. |
| Caching/queues (optional) | **Memorystore (Redis)** | `REDIS_URL` — optional; the app runs single-node without it. |

> You earlier chose AWS and I wrote Terraform for it (`infra/aws/*`). GCP is an equally valid home; the app is portable (one `DATABASE_URL` + a container). This plan is the GCP/Firebase equivalent. Pick **one** platform — running both wastes money.

**Firebase Auth option:** we *can* add Firebase Auth later (e.g. Google sign-in) as an alternative login, but it's a separate project, not part of "make it work", and it would sit alongside — not replace — the org/role model. Recommend: **not now.**

## 1. What "set it up, secure, nothing missing" actually means here

Six workstreams. Each is a real step with an owner (you in the console / me guiding + verifying read-only).

### A. Project & billing hygiene
- Confirm Blaze billing is attached to `noraminvoice` and a **budget + alert** is set (so a misconfig can't run up a huge bill). _Prevents surprise cost, not a security item but you asked for safe._
- Enable only the APIs we need: Cloud SQL Admin, Cloud Run / App Hosting, Secret Manager, Artifact Registry, Cloud Build. Leave everything else off (smaller attack surface).

### B. Secure database (Cloud SQL for PostgreSQL)
- Create a **PostgreSQL 16** instance, region **europe-west3 (Frankfurt)** — EU data residency, matching the app's GoBD/GDPR claims.
- **Private IP only** (no public IP) + connect via the Cloud SQL connector / VPC — the DB is never exposed to the internet.
- **SSL/TLS required** for all connections.
- A **dedicated least-privilege app DB user** (not the `postgres` superuser) that owns only the app schema.
- **Automated daily backups + point-in-time recovery** on; **deletion protection** on.
- Run the app's schema/migrations against it (the app auto-creates tables on first boot via `db-store.ts`, and there's a Postgres path — we confirm it applies cleanly).

### C. Secrets (Secret Manager) — the anti-leak core
- Generate **fresh, strong** values (never commit, never reuse the dev ones):
  - `AUTH_SECRET` (session signing), `STAFF_AUTH_SECRET` (admin realm), `APP_ENCRYPTION_KEY_HEX` (32-byte hex → AES-256-GCM for stored integration secrets).
  - `DATABASE_URL` (points at the Cloud SQL private connection).
  - Provider secrets as you enable them: `STRIPE_WEBHOOK_SECRET`, `PADDLE_WEBHOOK_SECRET`, `PADDLE_PRICE_*` (incl. the new `_ANNUAL` ones), `RESEND_API_KEY`, `PEPPOL_AP_*`.
- The app **already fails fast in production if `AUTH_SECRET` is the dev default** — good. We feed real secrets via Secret Manager → runtime env, never in the image or git.
- `ENABLE_DEMO_LOGIN` must be **unset/false** in production (the code already refuses to seed the public demo/super-admin account in prod — verify).

### D. App hosting (Firebase App Hosting or Cloud Run)
- Build the Next.js app as a container (the repo already supports `output: "standalone"` via `NEXT_STANDALONE` and has `infra/Dockerfile.web`).
- Deploy to **Firebase App Hosting** (git-connected, builds Next.js, runs on Cloud Run) **or** Cloud Run directly.
- Wire the Cloud SQL connection + Secret Manager env into the service.
- **Min instances ≥ 1** if you want the in-process schedulers (recurring/automation drainers) to stay warm; otherwise they run on request. Note this honestly: the app's background jobs are in-process timers — on fully scale-to-zero serverless they only fire while an instance is alive. For reliable scheduling, add **Cloud Scheduler → an HTTP endpoint** later.

### E. Security hardening (your "no data leak / no hack" list)
Already in the app (verify they're on in prod): OWASP **CSP/HSTS/X-Frame-Options**, CSRF same-origin checks, XXE/DTD rejection, scrypt hashing, AES-256-GCM secret encryption, per-tenant isolation on every query, SHA-256 audit hash-chain, webhook HMAC + replay window, rate-limit telemetry.
To add at the platform layer:
- **HTTPS only** (managed cert on your custom domain), HSTS preload.
- **Least-privilege IAM**: the Cloud Run runtime service account gets only Cloud SQL Client + Secret Manager accessor — nothing else. No broad Owner/Editor on runtime.
- **Cloud SQL private IP + SSL** (above) so the DB can't be reached or leaked externally.
- **No secrets in client bundles**: only `NEXT_PUBLIC_*` are public — audit that no secret is prefixed `NEXT_PUBLIC_` (Paddle client token is meant to be public; confirm nothing else is).
- **Backups + deletion protection** (data-loss is a breach too).
- **Audit logging** on (Cloud Audit Logs) so access is traceable.
- Honest caveat: no setup is "zero chance of hack." This reduces risk to a strong, standard baseline; a real launch should also get a security review (there's a `/security-review` pass available) and ideally an external pentest.

### F. Correctness: "nothing missing, no broken function"
- `pnpm -w typecheck` + a **production build** (`next build`) must pass — catches broken imports/types before deploy.
- A **smoke test of every critical flow against the deployed Cloud SQL build**: signup → login → create/finalize invoice → PDF download (branded) → inbox upload → payment link → Stripe/Woo/**Shopify** webhook (signed) → reports/exports → settings save → staff/admin realm. I verify each returns correctly (the same method used all session).
- This is the only way to honestly claim "sab features sahi deploy hue." I can run it after deploy.

## 2. Who does what (permission boundaries — important)

I will **not**, and by policy cannot, in your live Google console: enter passwords/credentials/API keys into fields, create accounts, change security/billing settings, or grant OAuth/IAM on your behalf. Those are **yours** to click.

What I **can** do via the Chrome extension: open and **read** the console to check current state, tell you the exact screen → button → value for each step, and do **read-only verification** afterwards (and drive the app's own UI, which is mine to operate). For each sensitive action I'll give you the precise click; you perform it (or paste a value), then I verify.

So the flow is: **I guide + verify, you click the sensitive steps.** For many resource creations (Cloud SQL instance, enabling an API) you can also approve me reading the resulting state to confirm it's correct.

## 3. Proposed order of execution (after you approve the platform)

1. Platform decision confirmed (Cloud SQL + App Hosting/Cloud Run; no Firestore; keep custom auth).
2. Billing budget + enable the 5 needed APIs.
3. Cloud SQL Postgres 16 (Frankfurt, private IP, SSL, least-priv user, backups, deletion protection).
4. Generate + store the real secrets in Secret Manager.
5. Build container → deploy to App Hosting/Cloud Run, wire Cloud SQL + secrets.
6. Custom domain + managed HTTPS + HSTS.
7. Point Stripe/WooCommerce/Shopify/Paddle webhooks + Resend/Peppol at the live URL; store their secrets.
8. Full smoke test of every flow; fix anything broken; security-review pass.

## 4. Decision needed from you

1. **Confirm the GCP-correct architecture** — Cloud SQL Postgres + Firebase App Hosting (or Cloud Run), **no Firestore**, **keep the existing login/signup** (custom auth)? Or do you specifically want Firebase Auth (Google sign-in) added — a separate, larger task?
2. **One platform**: GCP/Firebase now, and retire the AWS Terraform path? (Don't run both.)
3. **Console execution style**: I guide step-by-step + verify read-only while you click the sensitive steps — OK?

Once you confirm #1–#3, I'll start with billing/APIs and Cloud SQL, guiding each click and verifying as we go.
