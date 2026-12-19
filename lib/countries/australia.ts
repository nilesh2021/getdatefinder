import type { CountryPageData } from "@/lib/countries/types";

export const australia: CountryPageData = {
  slug: "australia",
  name: "Australia",
  headline: "Australian adult dating sites for local, mobile-first browsing",
  intro:
    "This Australia page is written for adults comparing platforms from Sydney, Melbourne, Brisbane, Perth, Adelaide and regional towns. CheekyCrush leads the shortlist, with RealSexClub and DirtyDating beside it. DateFinder does not host profiles — registration happens on the site you open.",
  offerSlugs: ["cheekycrush", "realsexclub", "dirtydating"],
  offersHeading: "Three platforms Australians can compare quickly",
  offersIntro:
    "Each card is written for Australian browsing: phone-first visits, after-work sessions, and a preference for getting to chat without a long form. Use the best-for line before you click through.",
  compareHeading: "Australia comparison at a glance",
  compareIntro:
    "Scan focus, pace and vibe, then open the row that matches whether you want playful matches, candid adult dating or a bolder casual style.",
  faqHeading: "Australia dating questions",
  bottomCtaHeading: "Ready to open the featured Australia pick?",
  offers: [
    {
      slug: "cheekycrush",
      bestFor: "Australians who want fun, light-hearted matches",
      features: [
        "Playful matching that suits a relaxed first look",
        "Simple sign-up that works well on a phone",
        "Free registration for adults 18+",
      ],
      comparison: {
        focus: "Playful dating",
        pace: "Quick browse",
        vibe: "Cheeky",
      },
    },
    {
      slug: "realsexclub",
      bestFor: "Adults in Australia who prefer a candid dating layout",
      features: [
        "Casual adult dating structure that is easy to scan",
        "Mobile-friendly browse after you leave DateFinder",
        "A broader option when you want more than flirt chat",
      ],
      comparison: {
        focus: "Adult dating",
        pace: "Steady",
        vibe: "Candid",
      },
    },
    {
      slug: "dirtydating",
      bestFor: "Australians who prefer a bold, casual approach",
      features: [
        "Direct casual browsing with a no-nonsense tone",
        "Chat and browse without a long questionnaire",
        "Quick email signup on the external platform",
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
      blurb: "Trans-inclusive dating for Australian adults and the people who want to meet them.",
    },
    {
      slug: "grannyhunter",
      blurb: "Senior-oriented dating for people meeting older singles.",
    },
  ],
  faqs: [
    {
      question: "Is this Australia page only for people living in Australia?",
      answer:
        "It is written for adults browsing from Australia, including capital cities and regional areas. A platform can still refuse access after you leave DateFinder, so treat the destination site as the final check.",
    },
    {
      question: "Which offer is featured for Australia?",
      answer:
        "CheekyCrush is listed first for playful Australian matches. RealSexClub and DirtyDating follow as candid and bold casual alternatives. TransDate and Grannyhunter sit under other niches.",
    },
    {
      question: "Do I need to create an account on DateFinder?",
      answer:
        "No. DateFinder is a comparison site. Any free registration or email signup happens on the third-party platform you choose to visit.",
    },
    {
      question: "Is there an age limit?",
      answer:
        "Yes. You must be 18 or older to use DateFinder and to visit any linked dating offer.",
    },
  ],
  metaTitle: "Australia Adult Dating Sites | DateFinder",
  metaDescription:
    "Compare adult dating platforms for Australia. See CheekyCrush, RealSexClub and DirtyDating written for Australian browsing, then visit the site that fits. 18+ only.",
};
