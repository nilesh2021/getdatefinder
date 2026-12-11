import type { CountryPageData } from "@/lib/countries/types";

export const usa: CountryPageData = {
  slug: "usa",
  name: "United States",
  headline: "Adult dating offers for the United States",
  intro:
    "Compare a short list of adult dating platforms that work well for adults in the US. Read the summaries, check what each site is best for, then open the one that matches what you want.",
  offerSlugs: ["fuckfinder", "realsexclub", "singleflirt"],
  offers: [
    {
      slug: "fuckfinder",
      bestFor: "Adults who want casual, no-pressure connections",
      features: [
        "Direct browsing without a long questionnaire",
        "Built for short-term and casual meetups",
        "Opens on the live site in a new tab",
      ],
      comparison: {
        focus: "Casual connections",
        pace: "Fast browse",
        vibe: "Straightforward",
      },
    },
    {
      slug: "realsexclub",
      bestFor: "Adults looking for candid, adult-oriented dating",
      features: [
        "Casual dating layout that is easy to scan",
        "Mobile-friendly sign-up on the platform",
        "Clear path from browse to chat",
      ],
      comparison: {
        focus: "Adult dating",
        pace: "Steady",
        vibe: "Candid",
      },
    },
    {
      slug: "singleflirt",
      bestFor: "Singles who prefer flirty chat before meeting",
      features: [
        "Chat-first experience for playful conversations",
        "Browse people nearby on the platform",
        "Light sign-up flow on the external site",
      ],
      comparison: {
        focus: "Flirt and chat",
        pace: "Conversation first",
        vibe: "Playful",
      },
    },
  ],
  faqs: [
    {
      question: "Are these dating sites available in the United States?",
      answer:
        "The offers on this page are selected for adults in the United States. Availability can still vary by platform, so the external site is the final source of truth after you click through.",
    },
    {
      question: "Do I create an account on DateFinder Offers?",
      answer:
        "No. This page only helps you compare options. Any registration happens on the third-party dating platform you choose to visit.",
    },
    {
      question: "Why do the buttons go to /go/ links?",
      answer:
        "Offer buttons use cloaked affiliate links. They open the external dating website in a new tab and may include tracking parameters so we can see which country page and placement led to the visit.",
    },
    {
      question: "Is this site only for adults?",
      answer:
        "Yes. You must be 18 or older to use DateFinder Offers and to visit any linked dating platform.",
    },
  ],
  metaTitle: "USA Adult Dating Offers | DateFinder Offers",
  metaDescription:
    "Compare adult dating platforms for the United States. See FuckFinder, RealSexClub and Singleflirt side by side, then visit the site that fits you. 18+ only.",
};
