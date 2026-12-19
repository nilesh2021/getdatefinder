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
  "de",
  "naughtycharm-vs-cheekycrush",
  "fremdgehen69-vs-fuckfinder",
  "gaybloom-vs-manfinder",
  "milffinder-vs-grannyhunter",
  "realsexclub-vs-singleflirt",
  "fremdgehen69-alternatives",
  "fuckfinder-alternatives",
  "realsexclub-alternatives",
  "manfinder-alternatives",
  "transdate-alternatives",
  "us",
  "at",
  "ca",
  "au",
  "dk",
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
  "review",
  "vs_hero",
  "vs_table",
  "alternatives",
  "de_hero",
  "de_card",
  "lp_quiz",
]);

const LP_PLACEMENT_PATTERN = /^lp_[a-z0-9_-]{1,24}$/;
const LP_SRC_PATTERN = /^[a-z0-9_-]{1,24}$/;

export type GoPlacement =
  | "hero"
  | "card"
  | "table"
  | "bottom"
  | "niche"
  | "home_card"
  | "header"
  | "sticky_mobile"
  | "review"
  | "vs_hero"
  | "vs_table"
  | "alternatives"
  | "de_hero"
  | "de_card"
  | "lp_quiz"
  | "unknown";

function normalizeCountry(value: string | null | undefined): string {
  const trimmed = value?.trim().toLowerCase() ?? "";
  return ALLOWED_COUNTRIES.has(trimmed) ? trimmed : "home";
}

function normalizePlacement(value: string | null | undefined): string {
  const trimmed = value?.trim().toLowerCase() ?? "";
  if (ALLOWED_PLACEMENTS.has(trimmed) || LP_PLACEMENT_PATTERN.test(trimmed)) {
    return trimmed;
  }
  return "unknown";
}

/** Map an optional `src` query value to a safe `lp_*` placement. */
export function lpPlacementFromSrc(src: string | null | undefined): string {
  const trimmed = src?.trim().toLowerCase() ?? "";
  if (!trimmed || !LP_SRC_PATTERN.test(trimmed)) {
    return "lp_quiz";
  }
  return `lp_${trimmed}`;
}

/** Keep a requested geo only when the lander lists it as supported. */
export function resolveLpCountry(
  geo: string | null | undefined,
  defaultCountry: string,
  supportedCountries: readonly string[],
): string {
  const trimmed = geo?.trim().toLowerCase() ?? "";
  if (trimmed && supportedCountries.includes(trimmed)) {
    return trimmed;
  }
  return defaultCountry;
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
 * Every live tracking URL already has query parameters, so sub-IDs are
 * appended with `&`.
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
  const separator = baseUrl.includes("?") ? "&" : "?";
  const params = [
    `aff_sub2=${encodeURIComponent("getdatefinder")}`,
    `aff_sub3=${encodeURIComponent(normalizeCountry(country))}`,
    `aff_sub4=${encodeURIComponent(normalizePlacement(placement))}`,
  ].join("&");
  return `${baseUrl}${separator}${params}`;
}
