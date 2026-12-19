export type VsFaq = {
  question: string;
  answer: string;
};

export type VsSide = {
  offerId: string;
  name: string;
  bestFor: string;
  geos: string;
  signup: string;
  pros: string[];
  cons: string[];
  reviewHref: string;
};

export type VsPageData = {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  intro: string;
  left: VsSide;
  right: VsSide;
  verdictHeading: string;
  verdict: string;
  chooseLeft: string;
  chooseRight: string;
  countryLinks: { href: string; label: string }[];
  faqs: VsFaq[];
};

export const vsPages: VsPageData[] = [
  {
    slug: "naughtycharm-vs-cheekycrush",
    title: "NaughtyCharm vs CheekyCrush (2026): Which Free Signup Fits You?",
    description:
      "NaughtyCharm vs CheekyCrush for US and UK adults: compare best-for fit, geos, signup flow, pros and cons, then open the SOI offer that matches how you like to chat. 18+ only.",
    eyebrow: "US · UK comparison · 18+ only",
    headline: "NaughtyCharm vs CheekyCrush for playful US and UK dating",
    intro:
      "Both platforms are flirt-first SOI offers with free registration, but they do not feel the same after the first click. NaughtyCharm is built around nearby chat and a relaxed inbox. CheekyCrush leans on light-hearted matching before the conversation starts. This page is written for adults browsing from the United States or the United Kingdom who want a fast free signup and a clear winner for their style.",
    left: {
      offerId: "naughtycharm",
      name: "NaughtyCharm",
      bestFor: "US and UK adults who want flirty chat with nearby members",
      geos: "United States, United Kingdom",
      signup: "Free registration with a quick email signup",
      pros: [
        "Featured first on the USA and UK shortlists",
        "Conversation-led layout that suits phone browsing",
        "Easy to start without a long questionnaire",
      ],
      cons: [
        "Less useful if you want a niche community",
        "Account creation happens on NaughtyCharm, not DateFinder",
      ],
      reviewHref: "/naughtycharm-review",
    },
    right: {
      offerId: "cheekycrush",
      name: "CheekyCrush",
      bestFor: "Singles who prefer playful matching over a blunt casual site",
      geos: "United States, United Kingdom, Australia",
      signup: "Free registration with a simple signup",
      pros: [
        "Light-hearted matching that is easy on mobile",
        "Listed on USA, UK and Australia pages",
        "Softer first impression than a frank adult layout",
      ],
      cons: [
        "Less direct if you want candid adult dating immediately",
        "You still leave DateFinder to create the account",
      ],
      reviewHref: "/cheekycrush-review",
    },
    verdictHeading: "Which should you choose?",
    verdict:
      "Choose NaughtyCharm if you already know you want flirty messages and nearby members with almost no setup. Choose CheekyCrush if you would rather browse playful matches first and keep the tone cheeky rather than chat-heavy. On DateFinder, NaughtyCharm is the featured US and UK pick; CheekyCrush sits second on both of those shortlists.",
    chooseLeft:
      "Pick NaughtyCharm when the first thing you want is a relaxed inbox and a featured US or UK SOI offer.",
    chooseRight:
      "Pick CheekyCrush when you want fun matching, a lighter tone, and a platform that is also listed for Australia.",
    countryLinks: [
      { href: "/usa", label: "USA adult dating" },
      { href: "/uk", label: "UK adult dating" },
    ],
    faqs: [
      {
        question: "Is NaughtyCharm or CheekyCrush free to join?",
        answer:
          "Both are listed as free-registration SOI offers. You can start with a quick email signup on the external site. 18+ only.",
      },
      {
        question: "Which one is featured for the US and UK?",
        answer:
          "NaughtyCharm is featured first on the USA and UK pages. CheekyCrush is listed second on both shortlists.",
      },
      {
        question: "Can I read a full review before I register?",
        answer:
          "Yes. Open the NaughtyCharm review or the CheekyCrush review, then use the visit buttons on this comparison if you are ready.",
      },
      {
        question: "Does DateFinder host either community?",
        answer:
          "No. DateFinder only compares the offers. Profiles, messages and any paid extras stay on the platform you visit.",
      },
    ],
  },
  {
    slug: "fremdgehen69-vs-fuckfinder",
    title: "Fremdgehen69 vs FuckFinder (2026): Discreet or Fast Casual?",
    description:
      "Fremdgehen69 vs FuckFinder for Germany: compare discreet German-language dating with a fast casual browse, including geos, signup, pros and cons. 18+ only.",
    eyebrow: "Germany comparison · 18+ only",
    headline: "Fremdgehen69 vs FuckFinder: privacy first or speed first in Germany",
    intro:
      "German adults often land on this pair for opposite reasons. Fremdgehen69 is the discreet, German-speaking option DateFinder features first. FuckFinder is the faster casual browse that sits beside it when privacy is less important than getting to profiles quickly. This comparison is written for Germany, where both offers appear on the same shortlist.",
    left: {
      offerId: "fremdgehen69",
      name: "Fremdgehen69",
      bestFor: "German-speaking adults who want discreet casual dating",
      geos: "Germany, Austria",
      signup: "Free registration aimed at a private, German-language start",
      pros: [
        "German-language experience for local browsing",
        "Discreet positioning for private encounters",
        "Featured first on the Germany page",
      ],
      cons: [
        "Less useful if you need an English-first interface",
        "Narrower than a general casual catalogue",
      ],
      reviewHref: "/fremdgehen69-review",
    },
    right: {
      offerId: "fuckfinder",
      name: "FuckFinder",
      bestFor: "Adults in Germany who want a fast casual dating browse",
      geos: "Germany, Austria, Denmark, Norway, Sweden, Finland",
      signup: "Free registration with a short path to profiles",
      pros: [
        "Direct casual layout that is easy to scan",
        "Useful second option beside Fremdgehen69 in Germany",
        "Also listed for Nordic country pages",
      ],
      cons: [
        "Less private in tone than a discreet German-language site",
        "Not the featured pick on the Germany shortlist",
      ],
      reviewHref: "/fuckfinder-review",
    },
    verdictHeading: "Which should you choose?",
    verdict:
      "Start with Fremdgehen69 if you want German-language browsing and a low-profile feel. Switch to FuckFinder if you would rather skip the discreet framing and move through a straightforward casual catalogue. Both use free registration after you leave DateFinder.",
    chooseLeft:
      "Pick Fremdgehen69 when privacy, German copy and a featured Germany listing matter more than speed.",
    chooseRight:
      "Pick FuckFinder when you want a faster casual browse and do not need a discreet German-first layout.",
    countryLinks: [
      { href: "/germany", label: "Germany adult dating" },
      { href: "/de", label: "Deutscher DACH Vergleich" },
    ],
    faqs: [
      {
        question: "Which offer is featured for Germany?",
        answer:
          "Fremdgehen69 is featured first on the Germany page. FuckFinder is listed second as a faster casual alternative.",
      },
      {
        question: "Ist Fremdgehen69 kostenlos?",
        answer:
          "Fremdgehen69 is listed with free registration. FuckFinder is also a free-signup SOI offer. 18+ only.",
      },
      {
        question: "Where can I read German Erfahrungen?",
        answer:
          "Open the German pages for Fremdgehen69 Erfahrungen and FuckFinder Erfahrungen if you prefer Deutsch.",
      },
      {
        question: "Does this comparison cover Austria?",
        answer:
          "Both offers also appear on the Austria page. This VS page is written for the Germany shortlist, with a link to the German DACH hub.",
      },
    ],
  },
  {
    slug: "gaybloom-vs-manfinder",
    title: "GayBloom vs Manfinder (2026): US Gay Dating Compared",
    description:
      "GayBloom vs Manfinder for US gay dating: compare conversation-first signup, geos, pros and cons, then choose the SOI offer that fits. 18+ only.",
    eyebrow: "US gay dating comparison · 18+ only",
    headline: "GayBloom vs Manfinder for men seeking men in the United States",
    intro:
      "US gay dating search usually comes down to two approved DateFinder offers. GayBloom is US-exclusive and built around genuine conversations with a fast free signup. Manfinder is the broader men-seeking-men option that also appears on UK, Canada and France pages. This comparison stays focused on the United States, where both can be opened from DateFinder.",
    left: {
      offerId: "gaybloom",
      name: "GayBloom",
      bestFor: "US adults who want fast free signup for gay dating",
      geos: "United States only",
      signup: "Fast free signup with a quick email registration",
      pros: [
        "US-exclusive listing on DateFinder",
        "Conversation-first design",
        "Featured first on the gay dating hub",
      ],
      cons: [
        "Not listed for UK, Canada or France",
        "Smaller market focus than Manfinder",
      ],
      reviewHref: "/gaybloom-review",
    },
    right: {
      offerId: "manfinder",
      name: "Manfinder",
      bestFor: "Men seeking men who want location-based browsing",
      geos: "United States, United Kingdom, Canada, France",
      signup: "Free registration with a quick email signup",
      pros: [
        "Listed for four DateFinder markets",
        "Direct messaging and location browsing",
        "Second featured pick on the gay dating hub",
      ],
      cons: [
        "Less conversation-first than GayBloom",
        "Not the featured US gay dating pick",
      ],
      reviewHref: "/manfinder-review",
    },
    verdictHeading: "Which should you choose?",
    verdict:
      "If you are in the US and want the fastest conversation-first gay dating signup, start with GayBloom. If you want a men-seeking-men catalogue that also works when you travel to the UK, Canada or France, Manfinder is the more portable choice.",
    chooseLeft:
      "Pick GayBloom for US-only gay dating with a fast free signup and a conversation-first layout.",
    chooseRight:
      "Pick Manfinder when location browsing and multi-country coverage matter more than a US-exclusive community.",
    countryLinks: [
      { href: "/usa", label: "USA adult dating" },
      { href: "/gay-dating", label: "Gay dating hub" },
    ],
    faqs: [
      {
        question: "Is GayBloom available outside the United States?",
        answer:
          "DateFinder lists GayBloom as US-exclusive. Manfinder is the gay dating option for the UK, Canada and France as well as the US.",
      },
      {
        question: "Are both gay dating offers free to join?",
        answer:
          "Yes. GayBloom and Manfinder are listed with free registration and a quick email signup. 18+ only.",
      },
      {
        question: "Which one is featured on the gay dating hub?",
        answer:
          "GayBloom is featured first. Manfinder is the second pick.",
      },
      {
        question: "Does DateFinder host gay dating profiles?",
        answer:
          "No. Profiles and messages stay on GayBloom or Manfinder after you leave this site.",
      },
    ],
  },
  {
    slug: "milffinder-vs-grannyhunter",
    title: "MilfFinder vs Grannyhunter (2026): Mature or Senior Dating?",
    description:
      "MilfFinder vs Grannyhunter for US, UK and France: compare mature dating with senior dating, including geos, signup, pros and cons. 18+ only.",
    eyebrow: "US · UK · FR comparison · 18+ only",
    headline: "MilfFinder vs Grannyhunter: mature dating or senior dating",
    intro:
      "These two offers sit next to each other on the mature dating hub, but they answer different searches. MilfFinder is for adults who want to meet experienced, mature women. Grannyhunter is senior-oriented dating for people meeting older singles. This page compares them for the United States, United Kingdom and France, where both offers are approved for DateFinder.",
    left: {
      offerId: "milffinder",
      name: "MilfFinder",
      bestFor: "Adults looking to meet experienced, mature women",
      geos: "United States, United Kingdom, France, Sweden",
      signup: "Free registration with preference search",
      pros: [
        "Mature dating niche with a simple interface",
        "Featured first on the mature dating hub",
        "Listed for the US, UK, France and Sweden",
      ],
      cons: [
        "Narrower than a general casual site",
        "Not the senior-oriented option",
      ],
      reviewHref: "/milffinder-review",
    },
    right: {
      offerId: "grannyhunter",
      name: "Grannyhunter",
      bestFor: "People interested in meeting older singles",
      geos: "United States, United Kingdom, Canada, Australia, Germany, France",
      signup: "Free registration with age-focused search",
      pros: [
        "Senior dating niche with easy navigation",
        "Listed across six DateFinder country pages",
        "Second featured pick on the mature dating hub",
      ],
      cons: [
        "Less specific if you only want mature-women dating",
        "You leave DateFinder to create the account",
      ],
      reviewHref: "/grannyhunter-review",
    },
    verdictHeading: "Which should you choose?",
    verdict:
      "Choose MilfFinder if your search is specifically about meeting mature women in the US, UK or France. Choose Grannyhunter if you want senior dating and a wider set of country pages, including Canada, Australia and Germany.",
    chooseLeft:
      "Pick MilfFinder for mature-women dating with preference search and a featured hub listing.",
    chooseRight:
      "Pick Grannyhunter for senior-oriented dating and broader country coverage.",
    countryLinks: [
      { href: "/usa", label: "USA adult dating" },
      { href: "/uk", label: "UK adult dating" },
      { href: "/france", label: "France adult dating" },
      { href: "/mature-dating", label: "Mature dating hub" },
    ],
    faqs: [
      {
        question: "Are MilfFinder and Grannyhunter the same niche?",
        answer:
          "No. MilfFinder focuses on meeting mature women. Grannyhunter is senior dating for people meeting older singles.",
      },
      {
        question: "Which countries does this comparison cover?",
        answer:
          "This VS page is written for the United States, United Kingdom and France, where both offers are listed.",
      },
      {
        question: "Are both free to join?",
        answer:
          "Both are listed with free registration and a quick email signup. 18+ only.",
      },
      {
        question: "Where are the full reviews?",
        answer:
          "Read the MilfFinder review and the Grannyhunter review, then return here if you still want a side-by-side choice.",
      },
    ],
  },
  {
    slug: "realsexclub-vs-singleflirt",
    title: "RealSexClub vs Singleflirt (2026): Candid Dating or Flirty Chat?",
    description:
      "RealSexClub vs Singleflirt for US, Canada and Germany: compare candid adult dating with flirt-first chat, geos, signup, pros and cons. 18+ only.",
    eyebrow: "US · CA · DE comparison · 18+ only",
    headline: "RealSexClub vs Singleflirt for candid dating or flirty chat",
    intro:
      "RealSexClub and Singleflirt often appear on the same shortlists, but they start from different moods. RealSexClub is the candid adult dating layout DateFinder features for Canada. Singleflirt is the warmer, conversation-first option for singles who want to flirt before they meet. This comparison covers the United States, Canada and Germany, where both offers are listed.",
    left: {
      offerId: "realsexclub",
      name: "RealSexClub",
      bestFor: "Adults who want a candid, adult-oriented dating layout",
      geos: "USA, Canada, UK, Australia, Germany, France",
      signup: "Free registration with a mobile-friendly signup",
      pros: [
        "Direct casual layout that is easy to scan",
        "Featured first for Canada",
        "Listed across six DateFinder markets",
      ],
      cons: [
        "Less chat-led than Singleflirt",
        "Not a niche community",
      ],
      reviewHref: "/realsexclub-review",
    },
    right: {
      offerId: "singleflirt",
      name: "Singleflirt",
      bestFor: "Singles who prefer flirty chat before meeting",
      geos: "USA, Canada, Germany, Italy",
      signup: "Free registration with a light signup flow",
      pros: [
        "Conversation-first matching",
        "Warm tone for people who dislike cold opens",
        "Listed on USA, Canada and Germany pages",
      ],
      cons: [
        "Removed from the UK shortlist",
        "Less candid than RealSexClub",
      ],
      reviewHref: "/singleflirt-review",
    },
    verdictHeading: "Which should you choose?",
    verdict:
      "Choose RealSexClub if you want a frank adult dating catalogue and a platform that is featured for Canada. Choose Singleflirt if you would rather start with playful messages and a lighter signup. Both remain free-registration SOI offers on DateFinder.",
    chooseLeft:
      "Pick RealSexClub when candid browsing and broader country coverage matter more than flirt chat.",
    chooseRight:
      "Pick Singleflirt when you want conversation first and a warmer tone on the USA, Canada or Germany pages.",
    countryLinks: [
      { href: "/usa", label: "USA adult dating" },
      { href: "/canada", label: "Canada adult dating" },
      { href: "/germany", label: "Germany adult dating" },
    ],
    faqs: [
      {
        question: "Which offer is featured for Canada?",
        answer:
          "RealSexClub is featured first on the Canada page. Singleflirt is listed second.",
      },
      {
        question: "Are both free to register?",
        answer:
          "Yes. RealSexClub and Singleflirt are listed with free registration. 18+ only.",
      },
      {
        question: "Is Singleflirt still listed for the UK?",
        answer:
          "No. This comparison covers the US, Canada and Germany. The UK shortlist no longer includes Singleflirt.",
      },
      {
        question: "Can I read both reviews first?",
        answer:
          "Yes. Open the RealSexClub review and the Singleflirt review, then use the visit buttons on this page.",
      },
    ],
  },
];

export const vsSlugs = vsPages.map((page) => page.slug);

export function getVsPage(slug: string): VsPageData | undefined {
  return vsPages.find((page) => page.slug === slug);
}

export function requireVsPage(slug: string): VsPageData {
  const page = getVsPage(slug);
  if (!page) {
    throw new Error(`Unknown VS page: ${slug}`);
  }
  return page;
}
