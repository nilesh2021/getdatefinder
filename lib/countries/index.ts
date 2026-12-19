import { australia } from "@/lib/countries/australia";
import { austria } from "@/lib/countries/austria";
import { canada } from "@/lib/countries/canada";
import { denmark } from "@/lib/countries/denmark";
import { finland } from "@/lib/countries/finland";
import { france } from "@/lib/countries/france";
import { germany } from "@/lib/countries/germany";
import { norway } from "@/lib/countries/norway";
import { sweden } from "@/lib/countries/sweden";
import { uk } from "@/lib/countries/uk";
import { usa } from "@/lib/countries/usa";
import type { CountryPageData } from "@/lib/countries/types";

export type {
  CountryFaq,
  CountryNicheOffer,
  CountryOfferCopy,
  CountryPageData,
} from "@/lib/countries/types";

export const countryPages: CountryPageData[] = [
  usa,
  germany,
  uk,
  canada,
  australia,
  austria,
  france,
  denmark,
  sweden,
  norway,
  finland,
];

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
  { slug: "australia", label: "Australia", href: "/australia", blurb: "Playful + casual Australian shortlist" },
  { slug: "austria", label: "Austria", href: "/austria", blurb: "German-speaking casual dating" },
  { slug: "france", label: "France", href: "/france", blurb: "Candid, gay and mature French shortlist" },
  { slug: "denmark", label: "Denmark", href: "/denmark", blurb: "Trans-inclusive + Nordic casual dating" },
  { slug: "sweden", label: "Sweden", href: "/sweden", blurb: "Nordic casual, mature and bold offers" },
  { slug: "norway", label: "Norway", href: "/norway", blurb: "Casual dating for Norwegian adults" },
  { slug: "finland", label: "Finland", href: "/finland", blurb: "Casual dating for Finnish adults" },
] as const;
