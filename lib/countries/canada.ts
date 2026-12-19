import type { CountryPageData } from "@/lib/countries/types";

export const canada: CountryPageData = {
  slug: "canada",
  name: "Canada",
  headline: "Canadian adult dating sites, compared for local browsing",
  intro:
    "DateFinder's Canada page is written for adults comparing dating platforms from Toronto, Vancouver, Montreal, Calgary and smaller cities. RealSexClub leads the shortlist, followed by Singleflirt and DirtyDating. Accounts and conversations happen on the destination site, not here.",
  offerSlugs: ["realsexclub", "singleflirt", "dirtydating"],
  offersHeading: "Three platforms Canadians can weigh side by side",
  offersIntro:
    "Each card is localised for Canadian browsing habits: mobile-first visits, a preference for discretion, and a mix of English-first and bilingual cities. Use the best-for line before you click through.",
  compareHeading: "Canada comparison at a glance",
  compareIntro:
    "Scan how each site feels to use, then open the row that matches whether you want candour, conversation or a bolder casual style.",
  faqHeading: "Canada dating questions",
  bottomCtaHeading: "Ready to open the featured Canada pick?",
  offers: [
    {
      slug: "realsexclub",
      bestFor: "Adults in Canada who prefer a frank adult dating layout",
      features: [
        "Candid adult dating structure that is easy to scan",
        "Sign-up handled on the platform, not on DateFinder",
        "A broader option when niche sites feel too narrow",
      ],
      comparison: {
        focus: "Frank adult dating",
        pace: "Unhurried scan",
        vibe: "Open",
      },
    },
    {
      slug: "singleflirt",
      bestFor: "Singles who would rather flirt in chat before meeting",
      features: [
        "Conversation-first flow for people who dislike cold opens",
        "Browse nearby singles from Canadian cities on the platform",
        "Light onboarding once you leave this comparison page",
      ],
      comparison: {
        focus: "Flirt then meet",
        pace: "Chat led",
        vibe: "Warm",
      },
    },
    {
      slug: "dirtydating",
      bestFor: "Canadians who prefer a bold, casual dating style",
      features: [
        "Direct casual browsing with a no-nonsense tone",
        "Chat and browse without a long questionnaire",
        "Free registration for adults 18+",
      ],
      comparison: {
        focus: "Bold casual",
        pace: "Fast browse",
        vibe: "Direct",
      },
    },
  ],
  nicheOffers: [
    {
      slug: "transdate",
      blurb: "Top niche pick for Canada: trans-inclusive dating with a respectful community.",
      highlight: true,
    },
    {
      slug: "manfinder",
      blurb: "Men seeking men for dates, chats and connections.",
    },
    {
      slug: "grannyhunter",
      blurb: "Senior-oriented dating for adults meeting older singles.",
    },
  ],
  nicheIntro: "Start with TransDate, then compare other niche options for Canadian adults.",
  faqs: [
    {
      question: "Is this Canada page only for people living in Canada?",
      answer:
        "It is written for adults browsing from Canada, including major cities and smaller towns. A platform can still refuse access after you leave DateFinder, so treat the destination site as the final check.",
    },
    {
      question: "Will these dating sites work if I browse in French?",
      answer:
        "Some platforms detect language and region after you arrive. DateFinder itself is in English. If you prefer French, check the destination site's language options once it opens.",
    },
    {
      question: "How should someone in Canada choose among the featured offers?",
      answer:
        "Pick RealSexClub if you want a frank adult dating layout, Singleflirt if you would rather start with flirty chat, and DirtyDating if you prefer a bolder casual style. TransDate is the highlighted niche pick.",
    },
    {
      question: "Does DateFinder store my Canadian profile or messages?",
      answer:
        "No. DateFinder is a comparison site. Profiles, chats and payments stay on the third-party dating platforms. You must be 18 or older to use this site or any linked offer.",
    },
  ],
  metaTitle: "Canada Adult Dating Sites | DateFinder",
  metaDescription:
    "Compare adult dating platforms for Canada with DateFinder. See RealSexClub, Singleflirt and DirtyDating written for Canadian browsing, then visit the site that fits. 18+ only.",
};
