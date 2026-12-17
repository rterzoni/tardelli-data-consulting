import { noindexPaths, site } from "@/lib/site-config";

/**
 * Preview-specific indexing protection (defence in depth, P5 owner decision).
 *
 * Only the production host may be indexed. Every other host (www, Base44 preview and builder
 * hosts, localhost, an empty or unknown host, look-alikes such as
 * "tardellidataconsulting.com.evil.com") is served with `noindex, nofollow`.
 * On production, draft legal pages keep their own `noindex, follow` (see seo.js).
 */
export const PREVIEW_ROBOTS = "noindex, nofollow";

/** Lower-cases a host name and drops any port and trailing dot; invalid input gives "". */
export function normalizeHost(value) {
  if (typeof value !== "string") return "";
  // A forwarded header may carry a list; the first entry is the client-facing host.
  const first = value.split(",")[0].trim().toLowerCase();
  if (!first || first.length > 253) return "";
  const withoutPort = first.startsWith("[") ? first : first.replace(/:\d+$/, "");
  const host = withoutPort.replace(/\.$/, "");
  return /^[a-z0-9.-]+$/.test(host) ? host : "";
}

/** True only for the exact production host. */
export function isProductionHost(value) {
  return normalizeHost(value) === site.productionHost;
}

/**
 * True when any of the request's host candidates (Host, X-Forwarded-Host) is the production
 * host. Spoofing a forwarded header only changes the spoofer's own response; search engines do
 * not send it, so a preview host still gets noindex.
 */
export function isProductionRequest(hosts) {
  return (Array.isArray(hosts) ? hosts : [hosts]).some(isProductionHost);
}

/**
 * The robots directive for a page on a host: PREVIEW_ROBOTS off production; on production the
 * draft legal pages get `noindex, follow`, every other page gets none (indexable).
 */
export function robotsDirective({ production, path }) {
  if (!production) return PREVIEW_ROBOTS;
  return noindexPaths.includes(path) ? "noindex, follow" : "";
}
