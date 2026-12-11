import type { CountryPageData } from "@/lib/countries/types";

export const uk: CountryPageData = {
  slug: "uk",
  name: "United Kingdom",
  headline: "Adult dating offers for the United Kingdom",
  intro:
    "Three adult dating platforms curated for adults in the UK. Skim the cards, glance at the comparison table, then open the offer that feels right for you.",
  offerSlugs: ["fuckfinder", "realsexclub", "singleflirt"],
  offers: [
    {
      slug: "fuckfinder",
      bestFor: "Adults after casual connections without the fluff",
      features: [
        "Built for short-term and casual browsing",
        "Minimal steps before you reach live profiles",
        "Opens the external site in a new tab",
      ],
      comparison: {
        focus: "Casual connections",
        pace: "Fast browse",
        vibe: "Blunt",
      },
    },
    {
      slug: "realsexclub",
      bestFor: "Adults who want a clear adult dating layout",
      features: [
        "Casual dating focus with a simple structure",
        "Easy to start on a phone or desktop",
        "Straight path from this page to the platform",
      ],
      comparison: {
        focus: "Adult dating",
        pace: "Steady",
        vibe: "Candid",
      },
    },
    {
      slug: "singleflirt",
      bestFor: "People who like to flirt in chat before meeting",
      features: [
        "Conversation-led matching on the platform",
        "Browse singles and start light chats",
        "Quick external sign-up when you are ready",
      ],
      comparison: {
        focus: "Flirt and chat",
        pace: "Chat first",
        vibe: "Playful",
      },
    },
  ],
  faqs: [
    {
      question: "Are these offers meant for the UK?",
      answer:
        "Yes. This page highlights platforms that suit adults browsing from the United Kingdom. Exact availability is confirmed on the destination site after you click.",
    },
    {
      question: "How should I choose between the three?",
      answer:
        "Use the “best for” line and the comparison table. FuckFinder suits direct casual browsing, RealSexClub suits candid adult dating, and Singleflirt suits people who want flirty chat first.",
    },
    {
      question: "Do you host profiles or messages?",
      answer:
        "No. DateFinder Offers is a comparison and referral site. Profiles, chats and accounts live on the third-party platforms we link to.",
    },
    {
      question: "Is there an age limit?",
      answer:
        "Yes. You must be 18 or older to use this site and to visit any of the linked dating offers.",
    },
  ],
  metaTitle: "UK Adult Dating Offers | DateFinder Offers",
  metaDescription:
    "Compare adult dating platforms for the United Kingdom. See FuckFinder, RealSexClub and Singleflirt, then visit the site that fits you. 18+ only.",
};
