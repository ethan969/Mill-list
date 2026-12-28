/**
 * The canonical public URL for this deployment (e.g.
 * "https://dataroom.token-productions.com") — set once via the APP_URL
 * env var, same one src/app/api/documents/[id]/download/route.ts already
 * uses for watermarked download links. Admin UI that displays or links to
 * a client-facing room/slate URL should use this instead of the request's
 * own origin or window.location.origin: either of those reflects whatever
 * domain the admin happened to load /admin from (a *.vercel.app alias,
 * a preview deployment, localhost), which is how a client ends up with an
 * unprofessional or deployment-pinned link instead of the real domain.
 * Trailing slash stripped so callers can always do `${getAppUrl()}/${slug}`.
 */
export function getAppUrl(): string {
  return (process.env.APP_URL ?? "").replace(/\/+$/, "");
}
