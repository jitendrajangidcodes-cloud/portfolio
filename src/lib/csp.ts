// Delivered as a meta tag because GitHub Pages cannot set headers. Meta CSP ignores frame-ancestors.
// script-src needs 'unsafe-inline' because the static export inlines Next.js bootstrap scripts and
// has no per-request nonce; everything else stays on same-origin or https.
export const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://fleet.pnsjy.in",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');
