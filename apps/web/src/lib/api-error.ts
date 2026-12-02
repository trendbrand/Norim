/**
 * Safe API error response helper.
 * Logs the full error server-side and returns a sanitized message
 * in production to avoid leaking internal details (SQL errors, paths, etc.).
 * Known business-logic error codes are always passed through.
 */

const KNOWN_ERROR_CODES = new Set([
  "EMAIL_ALREADY_EXISTS",
  "GOBD_IMMUTABLE",
  "QUOTA_EXCEEDED",
  "INVOICE_NOT_FOUND",
  "DRAFT_ONLY",
  "ALREADY_FINALIZED",
  "INVALID_TOKEN",
  "TOKEN_EXPIRED",
]);

export function safeErrorMessage(err: unknown, fallback: string): string {
  const msg = err instanceof Error ? err.message : "";
  if (KNOWN_ERROR_CODES.has(msg)) return msg;
  if (process.env.NODE_ENV !== "production") return msg || fallback;
  console.error(`[API Error] ${fallback}:`, err);
  return fallback;
}
