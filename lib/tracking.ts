/**
 * Affiliate outbound-link helpers.
 *
 * Browser-facing links always go through /go/[slug] so the real CrakRevenue
 * URL stays cloaked. Tracking sub-IDs are appended only at redirect time.
 */

const ALLOWED_COUNTRIES = new Set([
  "usa",
  "germany",
  "uk",
  "canada",
  "australia",
  "austria",
  "france",
  "denmark",
  "sweden",
  "norway",
  "finland",
  "home",
  "review",
  "reviews",
  "gay-dating",
  "trans-dating",
  "mature-dating",
  "fremdgehen69-review",
  "naughtycharm-review",
  "cheekycrush-review",
  "fuckfinder-review",
  "realsexclub-review",
  "transdate-review",
  "gaybloom-review",
  "manfinder-review",
  "milffinder-review",
  "singleflirt-review",
  "grannyhunter-review",
  "dirtydating-review",
  "fetishpartner-review",
]);

const ALLOWED_PLACEMENTS = new Set([
  "hero",
  "card",
  "table",
  "bottom",
  "niche",
  "header",
  "home_card",
  "sticky_mobile",
]);

export type GoPlacement =
  | "hero"
  | "card"
  | "table"
  | "bottom"
  | "niche"
  | "home_card"
  | "header"
  | "sticky_mobile"
  | "unknown";

function normalizeCountry(value: string | null | undefined): string {
  const trimmed = value?.trim().toLowerCase() ?? "";
  return ALLOWED_COUNTRIES.has(trimmed) ? trimmed : "home";
}

function normalizePlacement(value: string | null | undefined): string {
  const trimmed = value?.trim().toLowerCase() ?? "";
  return ALLOWED_PLACEMENTS.has(trimmed) ? trimmed : "unknown";
}

/** Build a cloaked /go link with country + placement query params. */
export function goHref(
  slug: string,
  country: string = "home",
  placement: string = "unknown",
): string {
  const params = new URLSearchParams({
    country: normalizeCountry(country),
    placement: normalizePlacement(placement),
  });
  return `/go/${slug}?${params.toString()}`;
}

/**
 * Append CrakRevenue sub-IDs to a base affiliate URL without changing the
 * path or existing query keys (aff_sub5, po, etc.).
 */
export function isLiveAffiliateUrl(baseUrl: string): boolean {
  try {
    const url = new URL(baseUrl);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function buildTrackedAffiliateUrl(
  baseUrl: string,
  country: string | null,
  placement: string | null,
): string {
  const url = new URL(baseUrl);
  url.searchParams.set("aff_sub2", "getdatefinder");
  url.searchParams.set("aff_sub3", normalizeCountry(country));
  url.searchParams.set("aff_sub4", normalizePlacement(placement));
  return url.toString();
}
