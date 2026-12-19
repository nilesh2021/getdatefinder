export type IntentLink = {
  href: string;
  label: string;
};

const reviewIntentLinks: Record<string, IntentLink[]> = {
  "fremdgehen69-review": [
    { href: "/fremdgehen69-vs-fuckfinder", label: "Fremdgehen69 vs FuckFinder" },
    { href: "/fremdgehen69-alternatives", label: "Fremdgehen69 alternatives" },
    { href: "/de/fremdgehen69-erfahrungen", label: "Fremdgehen69 Erfahrungen" },
  ],
  "fuckfinder-review": [
    { href: "/fremdgehen69-vs-fuckfinder", label: "Fremdgehen69 vs FuckFinder" },
    { href: "/fuckfinder-alternatives", label: "FuckFinder alternatives" },
    { href: "/de/fuckfinder-erfahrungen", label: "FuckFinder Erfahrungen" },
  ],
  "fetishpartner-review": [
    { href: "/de/fetishpartner-erfahrungen", label: "FetishPartner Erfahrungen" },
    { href: "/fremdgehen69-alternatives", label: "Fremdgehen69 alternatives" },
  ],
  "naughtycharm-review": [
    { href: "/naughtycharm-vs-cheekycrush", label: "NaughtyCharm vs CheekyCrush" },
  ],
  "cheekycrush-review": [
    { href: "/naughtycharm-vs-cheekycrush", label: "NaughtyCharm vs CheekyCrush" },
  ],
  "gaybloom-review": [
    { href: "/gaybloom-vs-manfinder", label: "GayBloom vs Manfinder" },
  ],
  "manfinder-review": [
    { href: "/gaybloom-vs-manfinder", label: "GayBloom vs Manfinder" },
    { href: "/manfinder-alternatives", label: "Manfinder alternatives" },
  ],
  "milffinder-review": [
    { href: "/milffinder-vs-grannyhunter", label: "MilfFinder vs Grannyhunter" },
  ],
  "grannyhunter-review": [
    { href: "/milffinder-vs-grannyhunter", label: "MilfFinder vs Grannyhunter" },
  ],
  "realsexclub-review": [
    { href: "/realsexclub-vs-singleflirt", label: "RealSexClub vs Singleflirt" },
    { href: "/realsexclub-alternatives", label: "RealSexClub alternatives" },
  ],
  "singleflirt-review": [
    { href: "/realsexclub-vs-singleflirt", label: "RealSexClub vs Singleflirt" },
  ],
  "transdate-review": [
    { href: "/transdate-alternatives", label: "TransDate alternatives" },
  ],
};

export function getReviewIntentLinks(slug: string): IntentLink[] {
  return reviewIntentLinks[slug] ?? [];
}

export const vsHubLinks = [
  {
    href: "/naughtycharm-vs-cheekycrush",
    label: "NaughtyCharm vs CheekyCrush",
    blurb: "US and UK flirt comparison with free signup notes.",
  },
  {
    href: "/fremdgehen69-vs-fuckfinder",
    label: "Fremdgehen69 vs FuckFinder",
    blurb: "Germany comparison: discreet dating or a faster casual browse.",
  },
  {
    href: "/gaybloom-vs-manfinder",
    label: "GayBloom vs Manfinder",
    blurb: "US gay dating comparison with conversation-first vs multi-market coverage.",
  },
  {
    href: "/milffinder-vs-grannyhunter",
    label: "MilfFinder vs Grannyhunter",
    blurb: "Mature dating vs senior dating for the US, UK and France.",
  },
  {
    href: "/realsexclub-vs-singleflirt",
    label: "RealSexClub vs Singleflirt",
    blurb: "Candid dating vs flirty chat for the US, Canada and Germany.",
  },
];

export const alternativesHubLinks = [
  {
    href: "/fremdgehen69-alternatives",
    label: "Fremdgehen69 alternatives",
    blurb: "Casual and niche options for Germany and Austria.",
  },
  {
    href: "/fuckfinder-alternatives",
    label: "FuckFinder alternatives",
    blurb: "Alternatives for Germany and Nordic markets.",
  },
  {
    href: "/realsexclub-alternatives",
    label: "RealSexClub alternatives",
    blurb: "Flirt, playful and mature alternatives across six markets.",
  },
  {
    href: "/manfinder-alternatives",
    label: "Manfinder alternatives",
    blurb: "US GayBloom plus trans and casual options.",
  },
  {
    href: "/transdate-alternatives",
    label: "TransDate alternatives",
    blurb: "Broader casual and US gay dating options.",
  },
];
