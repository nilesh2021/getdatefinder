/**
 * Affiliate outbound-link helpers.
 *
 * Browser-facing links always go through /go/[slug] so the real CrakRevenue
 * URL stays cloaked. Tracking sub-IDs are appended only at redirect time.
 */

export type GoPlacement =
  | "hero"
  | "card"
  | "table"
  | "bottom"
  | "niche"
  | "home_card"
  | "header"
  | "unknown";

/** Build a cloaked /go link with country + placement query params. */
export function goHref(
  slug: string,
  country: string = "home",
  placement: string = "unknown",
): string {
  const params = new URLSearchParams({
    country,
    placement,
  });
  return `/go/${slug}?${params.toString()}`;
}

/**
 * Append CrakRevenue sub-IDs to a base affiliate URL without changing the
 * path or existing query keys (aff_sub5, po, etc.).
 */
export function buildTrackedAffiliateUrl(
  baseUrl: string,
  country: string | null,
  placement: string | null,
): string {
  const url = new URL(baseUrl);
  url.searchParams.set("aff_sub2", "getdatefinder");
  url.searchParams.set("aff_sub3", country && country.trim() ? country.trim() : "home");
  url.searchParams.set("aff_sub4", placement && placement.trim() ? placement.trim() : "unknown");
  return url.toString();
}
