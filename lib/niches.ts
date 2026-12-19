export type NicheFaq = {
  question: string;
  answer: string;
};

export type NicheOfferCopy = {
  slug: string;
  bestFor: string;
  features: [string, string, string];
  markets: string;
};

export type NicheHubData = {
  slug: string;
  name: string;
  headline: string;
  intro: string;
  offersHeading: string;
  offersIntro: string;
  offerSlugs: string[];
  offers: NicheOfferCopy[];
  countryLinks: { href: string; label: string }[];
  relatedReviewSlugs: string[];
  faqs: NicheFaq[];
  metaTitle: string;
  metaDescription: string;
};

export const nicheHubs: NicheHubData[] = [
  {
    slug: "gay-dating",
    name: "Gay dating",
    headline: "Gay dating offers: GayBloom for the US, Manfinder for more markets",
    intro:
      "This hub is for adults searching gay dating rather than a brand name. GayBloom is featured first for the United States, with a fast free signup and a conversation-first layout. Manfinder is the second pick for the US, UK, Canada and France.",
    offersHeading: "Gay dating platforms to compare",
    offersIntro:
      "Start with GayBloom if you are browsing from the US. Use Manfinder if you want a men-seeking-men option across more DateFinder markets.",
    offerSlugs: ["gaybloom", "manfinder"],
    offers: [
      {
        slug: "gaybloom",
        bestFor: "US adults who want fast free signup for gay dating",
        features: [
          "US-exclusive listing on DateFinder",
          "Conversation-first gay dating layout",
          "Free registration with a quick email signup",
        ],
        markets: "United States",
      },
      {
        slug: "manfinder",
        bestFor: "Men seeking men in the US, UK, Canada or France",
        features: [
          "Location-based browsing and direct messaging",
          "Listed on four DateFinder country pages",
          "Free registration for adults 18+",
        ],
        markets: "US, UK, Canada, France",
      },
    ],
    countryLinks: [
      { href: "/usa", label: "USA adult dating" },
      { href: "/uk", label: "UK adult dating" },
      { href: "/canada", label: "Canada adult dating" },
      { href: "/france", label: "France adult dating" },
    ],
    relatedReviewSlugs: ["gaybloom-review", "manfinder-review", "transdate-review"],
    faqs: [
      {
        question: "Which gay dating offer is featured first?",
        answer:
          "GayBloom is featured first for US gay dating. Manfinder is the second pick for the US, UK, Canada and France.",
      },
      {
        question: "Is GayBloom available outside the United States?",
        answer:
          "DateFinder lists GayBloom as US-exclusive. If you are browsing from the UK, Canada or France, start with Manfinder.",
      },
      {
        question: "Are these gay dating sites free to join?",
        answer:
          "Both offers are listed with free registration and a quick email signup. You must be 18 or older.",
      },
      {
        question: "Does DateFinder host gay dating profiles?",
        answer:
          "No. DateFinder is a comparison site. Accounts and messages stay on GayBloom or Manfinder.",
      },
    ],
    metaTitle: "Gay Dating Sites | DateFinder",
    metaDescription:
      "Compare gay dating offers with DateFinder. GayBloom is featured for the US, with Manfinder for the US, UK, Canada and France. Free signup, 18+ only.",
  },
  {
    slug: "trans-dating",
    name: "Trans dating",
    headline: "Trans dating offers: TransDate for inclusive browsing",
    intro:
      "This hub is for adults searching trans dating rather than a brand name. TransDate is the featured SOI offer for transgender singles and the people who want to meet them in the US, UK, Canada, Australia and Denmark.",
    offersHeading: "The featured trans dating platform",
    offersIntro:
      "TransDate is listed for five DateFinder markets. Read the card, then open the live site if you want a trans-inclusive community with free registration.",
    offerSlugs: ["transdate"],
    offers: [
      {
        slug: "transdate",
        bestFor: "Transgender singles and the people who want to meet them",
        features: [
          "Trans-inclusive community and profile discovery",
          "Free registration with a quick email signup",
          "Listed for the US, UK, Canada, Australia and Denmark",
        ],
        markets: "US, UK, Canada, Australia, Denmark",
      },
    ],
    countryLinks: [
      { href: "/usa", label: "USA adult dating" },
      { href: "/uk", label: "UK adult dating" },
      { href: "/canada", label: "Canada adult dating" },
      { href: "/australia", label: "Australia adult dating" },
      { href: "/denmark", label: "Denmark adult dating" },
    ],
    relatedReviewSlugs: ["transdate-review", "gaybloom-review", "manfinder-review"],
    faqs: [
      {
        question: "Which trans dating offer is featured?",
        answer:
          "TransDate is the featured trans dating offer. DateFinder lists it for the US, UK, Canada, Australia and Denmark, and features it first on the Denmark page.",
      },
      {
        question: "Is TransDate only for transgender members?",
        answer:
          "TransDate welcomes transgender singles and the people who want to meet them. Read the platform rules after you arrive.",
      },
      {
        question: "Is TransDate free to join?",
        answer:
          "TransDate is listed with free registration and a quick email signup. 18+ only.",
      },
      {
        question: "Does DateFinder host TransDate profiles?",
        answer:
          "No. DateFinder is a comparison site. Profiles and messages stay on TransDate.",
      },
    ],
    metaTitle: "Trans Dating Sites | DateFinder",
    metaDescription:
      "Compare trans dating with DateFinder. TransDate is featured for the US, UK, Canada, Australia and Denmark. Free signup, 18+ only.",
  },
  {
    slug: "mature-dating",
    name: "Mature dating",
    headline: "Mature dating offers: MilfFinder first, Grannyhunter second",
    intro:
      "This hub is for adults searching mature or senior dating rather than a brand name. MilfFinder is featured first for meeting mature women in the US, UK, France and Sweden. Grannyhunter is the second pick for older singles across the US, UK, Canada, Australia, Germany and France.",
    offersHeading: "Mature and senior dating platforms to compare",
    offersIntro:
      "Start with MilfFinder if you want mature dating. Use Grannyhunter if you are looking for a senior-oriented community across more markets.",
    offerSlugs: ["milffinder", "grannyhunter"],
    offers: [
      {
        slug: "milffinder",
        bestFor: "Adults looking to meet experienced, mature women",
        features: [
          "Mature dating niche with preference search",
          "Listed for the US, UK, France and Sweden",
          "Free registration for adults 18+",
        ],
        markets: "US, UK, France, Sweden",
      },
      {
        slug: "grannyhunter",
        bestFor: "People interested in meeting older singles",
        features: [
          "Senior dating niche with age-focused search",
          "Listed across six DateFinder country pages",
          "Quick email signup on the external platform",
        ],
        markets: "US, UK, Canada, Australia, Germany, France",
      },
    ],
    countryLinks: [
      { href: "/usa", label: "USA adult dating" },
      { href: "/uk", label: "UK adult dating" },
      { href: "/canada", label: "Canada adult dating" },
      { href: "/australia", label: "Australia adult dating" },
      { href: "/germany", label: "Germany adult dating" },
      { href: "/france", label: "France adult dating" },
      { href: "/sweden", label: "Sweden adult dating" },
    ],
    relatedReviewSlugs: ["milffinder-review", "grannyhunter-review", "realsexclub-review"],
    faqs: [
      {
        question: "Which mature dating offer is featured first?",
        answer:
          "MilfFinder is featured first for the US, UK, France and Sweden. Grannyhunter is the second pick for senior dating across more markets.",
      },
      {
        question: "How is MilfFinder different from Grannyhunter?",
        answer:
          "MilfFinder focuses on meeting mature women. Grannyhunter is senior-oriented dating for people meeting older singles.",
      },
      {
        question: "Are these mature dating sites free to join?",
        answer:
          "Both offers are listed with free registration and a quick email signup. You must be 18 or older.",
      },
      {
        question: "Does DateFinder host mature dating profiles?",
        answer:
          "No. DateFinder is a comparison site. Accounts and messages stay on MilfFinder or Grannyhunter.",
      },
    ],
    metaTitle: "Mature Dating Sites | DateFinder",
    metaDescription:
      "Compare mature dating offers with DateFinder. MilfFinder is featured for the US, UK, France and Sweden, with Grannyhunter as the senior dating pick. 18+ only.",
  },
];

export const nicheSlugs = nicheHubs.map((hub) => hub.slug);

export const nicheChooser = nicheHubs.map((hub) => ({
  slug: hub.slug,
  label: hub.name,
  href: `/${hub.slug}`,
  blurb: hub.intro.split(".")[0] + ".",
}));

export function getNicheHub(slug: string): NicheHubData | undefined {
  return nicheHubs.find((hub) => hub.slug === slug);
}

export function requireNicheHub(slug: string): NicheHubData {
  const hub = getNicheHub(slug);
  if (!hub) {
    throw new Error(`Unknown niche hub: ${slug}`);
  }
  return hub;
}
