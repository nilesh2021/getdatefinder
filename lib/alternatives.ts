export type AlternativeFaq = {
  question: string;
  answer: string;
};

export type AlternativeOffer = {
  offerId: string;
  why: string;
  geos: string;
  reviewHref?: string;
};

export type AlternativesPageData = {
  slug: string;
  originalOfferId: string;
  originalName: string;
  originalReviewHref: string;
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  intro: string;
  whySwitch: string;
  alternatives: AlternativeOffer[];
  countryLinks: { href: string; label: string }[];
  faqs: AlternativeFaq[];
};

export const alternativesPages: AlternativesPageData[] = [
  {
    slug: "fremdgehen69-alternatives",
    originalOfferId: "fremdgehen69",
    originalName: "Fremdgehen69",
    originalReviewHref: "/fremdgehen69-review",
    title: "Fremdgehen69 Alternatives (2026): Casual Options for DE & AT",
    description:
      "Fremdgehen69 alternatives for Germany and Austria: compare FuckFinder, RealSexClub, Singleflirt, DirtyDating and FetishPartner with free signup notes. 18+ only.",
    eyebrow: "Germany · Austria · 18+ only",
    headline: "Fremdgehen69 alternatives if discreet German dating is not the fit",
    intro:
      "Fremdgehen69 is the featured German-speaking discreet offer, but not every visitor wants that tone. Some people want a faster casual browse, a candid catalogue, flirt chat, a bolder layout, or an alternative-lifestyle niche. This page lists the approved DateFinder alternatives for Germany and Austria, with a short reason for each switch.",
    whySwitch:
      "Stay with Fremdgehen69 if privacy and German-language browsing are the point. Use the alternatives below when you want a different pace, a broader casual catalogue, or a more specific niche such as FetishPartner.",
    alternatives: [
      {
        offerId: "fuckfinder",
        why: "Faster casual browse beside Fremdgehen69 on the Germany and Austria pages.",
        geos: "DE, AT, DK, NO, SE, FI",
        reviewHref: "/fuckfinder-review",
      },
      {
        offerId: "realsexclub",
        why: "Candid adult dating layout if you want a broader catalogue than a discreet site.",
        geos: "DE and other DateFinder markets",
        reviewHref: "/realsexclub-review",
      },
      {
        offerId: "singleflirt",
        why: "Flirt-first chat for German-speaking singles who prefer conversation before meeting.",
        geos: "DE, US, CA",
        reviewHref: "/singleflirt-review",
      },
      {
        offerId: "dirtydating",
        why: "Bolder casual style when a discreet tone feels too quiet.",
        geos: "DE, CA, AU, SE",
        reviewHref: "/dirtydating-review",
      },
      {
        offerId: "fetishpartner",
        why: "Alternative lifestyle dating for open-minded adults in Germany.",
        geos: "DE",
        reviewHref: "/fetishpartner-review",
      },
    ],
    countryLinks: [
      { href: "/germany", label: "Germany adult dating" },
      { href: "/austria", label: "Austria adult dating" },
      { href: "/de", label: "Deutscher DACH Vergleich" },
    ],
    faqs: [
      {
        question: "What is the closest Fremdgehen69 alternative in Germany?",
        answer:
          "FuckFinder is the next casual option on the Germany shortlist if you want a faster browse. FetishPartner is the niche alternative for interest-based matching.",
      },
      {
        question: "Are these alternatives free to join?",
        answer:
          "The offers on this page are listed as free-registration SOI platforms. 18+ only.",
      },
      {
        question: "Should I still read the Fremdgehen69 review?",
        answer:
          "Yes. Read the original review if you are still deciding whether discreet German dating is the right fit.",
      },
      {
        question: "Does DateFinder operate these platforms?",
        answer:
          "No. DateFinder only compares approved offers and links out through /go/ redirects.",
      },
    ],
  },
  {
    slug: "fuckfinder-alternatives",
    originalOfferId: "fuckfinder",
    originalName: "FuckFinder",
    originalReviewHref: "/fuckfinder-review",
    title: "FuckFinder Alternatives (2026): Options for DE and Nordic Markets",
    description:
      "FuckFinder alternatives for Germany, Denmark, Norway, Sweden and Finland: Fremdgehen69, RealSexClub, DirtyDating and TransDate. 18+ only.",
    eyebrow: "DE · DK · NO · SE · FI · 18+ only",
    headline: "FuckFinder alternatives when a fast casual browse is not enough",
    intro:
      "FuckFinder is the practical casual pick for German-speaking and Nordic adults, but it is not the only approved option. Germany and Austria still lead with Fremdgehen69 for discreet dating. RealSexClub and DirtyDating cover candid or bolder casual browsing. Denmark features TransDate first for trans-inclusive dating. This page gathers those alternatives for DE, DK, NO, SE and FI.",
    whySwitch:
      "Keep FuckFinder if you want the shortest casual path. Switch if you need German-language discretion, a candid catalogue, a bolder tone, or a trans-inclusive community.",
    alternatives: [
      {
        offerId: "fremdgehen69",
        why: "Discreet German-speaking dating, featured for Germany and Austria.",
        geos: "DE, AT",
        reviewHref: "/fremdgehen69-review",
      },
      {
        offerId: "realsexclub",
        why: "Candid adult dating if FuckFinder feels too blunt or too thin.",
        geos: "DE and other DateFinder markets",
        reviewHref: "/realsexclub-review",
      },
      {
        offerId: "dirtydating",
        why: "Bolder casual alternative listed for Germany and Sweden.",
        geos: "DE, SE, CA, AU",
        reviewHref: "/dirtydating-review",
      },
      {
        offerId: "transdate",
        why: "Trans-inclusive dating, featured first for Denmark.",
        geos: "DK, US, UK, CA, AU",
        reviewHref: "/transdate-review",
      },
    ],
    countryLinks: [
      { href: "/germany", label: "Germany adult dating" },
      { href: "/denmark", label: "Denmark adult dating" },
      { href: "/norway", label: "Norway adult dating" },
      { href: "/sweden", label: "Sweden adult dating" },
      { href: "/finland", label: "Finland adult dating" },
    ],
    faqs: [
      {
        question: "What should I try instead of FuckFinder in Germany?",
        answer:
          "Fremdgehen69 is the featured discreet alternative. RealSexClub and DirtyDating are broader casual options on the Germany page.",
      },
      {
        question: "What is the featured alternative in Denmark?",
        answer:
          "TransDate is featured first on the Denmark page. FuckFinder remains the Nordic casual option beside it.",
      },
      {
        question: "Are these alternatives free to register?",
        answer:
          "Yes. The listed offers use free registration on the external platform. 18+ only.",
      },
      {
        question: "Where is the original FuckFinder review?",
        answer:
          "Open the FuckFinder review for the full pros, cons and country list before you switch.",
      },
    ],
  },
  {
    slug: "realsexclub-alternatives",
    originalOfferId: "realsexclub",
    originalName: "RealSexClub",
    originalReviewHref: "/realsexclub-review",
    title: "RealSexClub Alternatives (2026): Flirt, Playful and Mature Picks",
    description:
      "RealSexClub alternatives for US, UK, Canada, Australia, Germany and France: NaughtyCharm, CheekyCrush, Singleflirt and MilfFinder. 18+ only.",
    eyebrow: "US · UK · CA · AU · DE · FR · 18+ only",
    headline: "RealSexClub alternatives if candid adult dating is not your first stop",
    intro:
      "RealSexClub is the candid casual offer DateFinder features for Canada and France, and it also appears on several other shortlists. If that direct layout is too frank, the approved alternatives move toward flirt chat, playful matching or mature dating. This page covers the US, UK, Canada, Australia, Germany and France.",
    whySwitch:
      "Stay with RealSexClub for a candid catalogue. Switch to NaughtyCharm or CheekyCrush for a lighter flirt tone, Singleflirt for conversation-first matching, or MilfFinder if mature dating is the actual search.",
    alternatives: [
      {
        offerId: "naughtycharm",
        why: "Featured flirt-first option for the US and UK.",
        geos: "US, UK",
        reviewHref: "/naughtycharm-review",
      },
      {
        offerId: "cheekycrush",
        why: "Playful matching for US, UK and Australian browsing.",
        geos: "US, UK, AU",
        reviewHref: "/cheekycrush-review",
      },
      {
        offerId: "singleflirt",
        why: "Conversation-led alternative on the USA, Canada and Germany pages.",
        geos: "US, CA, DE",
        reviewHref: "/singleflirt-review",
      },
      {
        offerId: "milffinder",
        why: "Mature dating pick if RealSexClub is too general.",
        geos: "US, UK, FR, SE",
        reviewHref: "/milffinder-review",
      },
    ],
    countryLinks: [
      { href: "/usa", label: "USA adult dating" },
      { href: "/uk", label: "UK adult dating" },
      { href: "/canada", label: "Canada adult dating" },
      { href: "/australia", label: "Australia adult dating" },
      { href: "/germany", label: "Germany adult dating" },
      { href: "/france", label: "France adult dating" },
    ],
    faqs: [
      {
        question: "What is the best RealSexClub alternative in the US or UK?",
        answer:
          "NaughtyCharm is featured first on both country pages. CheekyCrush is the playful second option.",
      },
      {
        question: "What should Canadian visitors try instead?",
        answer:
          "Singleflirt is the conversation-first alternative on the Canada page. RealSexClub remains the featured candid pick.",
      },
      {
        question: "Are these alternatives free to join?",
        answer:
          "Yes. Each listed offer uses free registration on the external site. 18+ only.",
      },
      {
        question: "Where is the original RealSexClub review?",
        answer:
          "Read the RealSexClub review for geos, pros and cons, then return here to compare alternatives.",
      },
    ],
  },
  {
    slug: "manfinder-alternatives",
    originalOfferId: "manfinder",
    originalName: "Manfinder",
    originalReviewHref: "/manfinder-review",
    title: "Manfinder Alternatives (2026): Gay, Trans and Casual Options",
    description:
      "Manfinder alternatives for US, UK, Canada and France: GayBloom for the US, plus TransDate and RealSexClub. 18+ only.",
    eyebrow: "US · UK · CA · FR · 18+ only",
    headline: "Manfinder alternatives for US gay dating and nearby niches",
    intro:
      "Manfinder is the multi-market men-seeking-men offer on DateFinder, but it is not always the first gay dating click in the United States. GayBloom is the US-exclusive conversation-first alternative. TransDate covers trans-inclusive dating. RealSexClub is the broader casual option when a gay-only catalogue is not required. This page is written for the US, UK, Canada and France.",
    whySwitch:
      "Stay with Manfinder for location-based men-seeking-men browsing across four markets. Switch to GayBloom in the US for a faster conversation-first signup, TransDate for a trans-inclusive community, or RealSexClub for general casual dating.",
    alternatives: [
      {
        offerId: "gaybloom",
        why: "US-exclusive gay dating with a fast free signup. Not listed outside the United States.",
        geos: "US only",
        reviewHref: "/gaybloom-review",
      },
      {
        offerId: "transdate",
        why: "Trans-inclusive dating for adults who want a more specific community.",
        geos: "US, UK, CA, AU, DK",
        reviewHref: "/transdate-review",
      },
      {
        offerId: "realsexclub",
        why: "Candid casual dating if you want a general catalogue rather than a gay-only site.",
        geos: "US, UK, CA, FR and other markets",
        reviewHref: "/realsexclub-review",
      },
    ],
    countryLinks: [
      { href: "/usa", label: "USA adult dating" },
      { href: "/uk", label: "UK adult dating" },
      { href: "/canada", label: "Canada adult dating" },
      { href: "/france", label: "France adult dating" },
      { href: "/gay-dating", label: "Gay dating hub" },
    ],
    faqs: [
      {
        question: "What is the main Manfinder alternative in the US?",
        answer:
          "GayBloom is the featured US gay dating alternative. Manfinder remains the multi-country men-seeking-men option.",
      },
      {
        question: "Is GayBloom available in the UK, Canada or France?",
        answer:
          "No. DateFinder lists GayBloom for the United States only. Use Manfinder in those other markets.",
      },
      {
        question: "Are these alternatives free to register?",
        answer:
          "Yes. GayBloom, TransDate and RealSexClub are listed with free registration. 18+ only.",
      },
      {
        question: "Where is the original Manfinder review?",
        answer:
          "Open the Manfinder review for the full country list and pros and cons.",
      },
    ],
  },
  {
    slug: "transdate-alternatives",
    originalOfferId: "transdate",
    originalName: "TransDate",
    originalReviewHref: "/transdate-review",
    title: "TransDate Alternatives (2026): Casual and Gay Dating Options",
    description:
      "TransDate alternatives for US, UK, Canada, Australia and Denmark: NaughtyCharm, CheekyCrush, RealSexClub and GayBloom. 18+ only.",
    eyebrow: "US · UK · CA · AU · DK · 18+ only",
    headline: "TransDate alternatives if you want a broader casual or gay dating site",
    intro:
      "TransDate is the dedicated trans-inclusive offer on DateFinder, featured first for Denmark and listed as a niche pick in several other markets. If you want a general casual site or US gay dating instead, the approved alternatives are NaughtyCharm, CheekyCrush, RealSexClub and GayBloom. This page covers the US, UK, Canada, Australia and Denmark.",
    whySwitch:
      "Stay with TransDate for a trans-inclusive community. Switch to NaughtyCharm or CheekyCrush for flirt-first casual dating, RealSexClub for a candid catalogue, or GayBloom if you are in the US and looking for gay dating.",
    alternatives: [
      {
        offerId: "naughtycharm",
        why: "Featured flirt-first casual option for the US and UK.",
        geos: "US, UK",
        reviewHref: "/naughtycharm-review",
      },
      {
        offerId: "cheekycrush",
        why: "Playful matching for US, UK and Australian visitors.",
        geos: "US, UK, AU",
        reviewHref: "/cheekycrush-review",
      },
      {
        offerId: "realsexclub",
        why: "Candid casual dating across several TransDate markets, including Canada and Australia.",
        geos: "US, UK, CA, AU",
        reviewHref: "/realsexclub-review",
      },
      {
        offerId: "gaybloom",
        why: "US gay dating alternative with a fast free signup.",
        geos: "US only",
        reviewHref: "/gaybloom-review",
      },
    ],
    countryLinks: [
      { href: "/usa", label: "USA adult dating" },
      { href: "/uk", label: "UK adult dating" },
      { href: "/canada", label: "Canada adult dating" },
      { href: "/australia", label: "Australia adult dating" },
      { href: "/denmark", label: "Denmark adult dating" },
      { href: "/trans-dating", label: "Trans dating hub" },
    ],
    faqs: [
      {
        question: "Should I leave TransDate if I want a general casual site?",
        answer:
          "Yes. NaughtyCharm, CheekyCrush and RealSexClub are the broader casual alternatives, depending on your country.",
      },
      {
        question: "Is GayBloom a TransDate alternative?",
        answer:
          "Only for US visitors looking for gay dating. GayBloom is not a trans-inclusive replacement and is not listed outside the United States.",
      },
      {
        question: "Are these alternatives free to join?",
        answer:
          "Yes. The listed offers use free registration on the external platform. 18+ only.",
      },
      {
        question: "Where is the original TransDate review?",
        answer:
          "Read the TransDate review for supported countries and community notes before you switch.",
      },
    ],
  },
];

export const alternativesSlugs = alternativesPages.map((page) => page.slug);

export function getAlternativesPage(slug: string): AlternativesPageData | undefined {
  return alternativesPages.find((page) => page.slug === slug);
}

export function requireAlternativesPage(slug: string): AlternativesPageData {
  const page = getAlternativesPage(slug);
  if (!page) {
    throw new Error(`Unknown alternatives page: ${slug}`);
  }
  return page;
}
