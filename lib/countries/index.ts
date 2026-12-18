import { canada } from "@/lib/countries/canada";
import { germany } from "@/lib/countries/germany";
import { uk } from "@/lib/countries/uk";
import { usa } from "@/lib/countries/usa";
import type { CountryPageData } from "@/lib/countries/types";

export type { CountryFaq, CountryOfferCopy, CountryPageData } from "@/lib/countries/types";

export const countryPages: CountryPageData[] = [usa, germany, uk, canada];

export const countrySlugs = countryPages.map((page) => page.slug);

export function getCountryPage(slug: string): CountryPageData | undefined {
  return countryPages.find((page) => page.slug === slug);
}

/** Compact nav / chooser cards for the homepage. */
export const countryChooser = [
  { slug: "usa", label: "USA", href: "/usa", blurb: "Casual adult dating shortlist" },
  { slug: "germany", label: "Germany", href: "/germany", blurb: "Discreet + casual options" },
  { slug: "uk", label: "UK", href: "/uk", blurb: "UK-focused adult offers" },
  { slug: "canada", label: "Canada", href: "/canada", blurb: "Private local shortlist for Canadian adults" },
] as const;
