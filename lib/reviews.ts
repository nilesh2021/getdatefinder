import type { Metadata } from "next";
import { hreflangPairs, languageAlternates } from "@/lib/hreflang";
import { siteConfig } from "@/lib/site";

export type ReviewFaq = {
  question: string;
  answer: string;
};

export type ReviewCountryLink = {
  href: string;
  label: string;
};

export type OfferReview = {
  slug: string;
  offerId: string;
  name: string;
  title: string;
  description: string;
  verdict: string;
  intro: string;
  bestFor: string[];
  notIdealFor: string[];
  pros: string[];
  cons: string[];
  countries: ReviewCountryLink[];
  extraMarkets?: string[];
  relatedReviewSlugs: string[];
  faqs: ReviewFaq[];
};

export const offerReviews: OfferReview[] = [
  {
    slug: "fremdgehen69-review",
    offerId: "fremdgehen69",
    name: "Fremdgehen69",
    title: "Fremdgehen69 Review (2026): Free Signup, Features & Pros/Cons",
    description:
      "Fremdgehen69 review for 2026: free signup, German-language discreet dating features, pros and cons, and who it suits in Germany and Austria. 18+ only.",
    verdict:
      "Fremdgehen69 is the strongest first stop for German-speaking adults who want discreet casual dating. Free registration and a private tone make it a practical SOI offer for Germany and Austria.",
    intro:
      "Fremdgehen69 is a German-language adult dating platform aimed at people who want private, no-strings conversations. DateFinder lists it for Germany and Austria because the interface and positioning match local browsing better than a generic English-first site.",
    bestFor: [
      "German-speaking adults in Germany or Austria",
      "People who want discreet casual dating rather than a public social profile",
      "Visitors who prefer to register quickly and browse on a phone",
    ],
    notIdealFor: [
      "People looking for a mainstream relationship app",
      "Visitors who need an English-first interface",
    ],
    pros: [
      "German-language experience for local browsing",
      "Free registration with a quick email signup",
      "Discreet positioning for private encounters",
      "Clear fit for Germany and Austria country pages",
    ],
    cons: [
      "Less useful if you want an English-first community",
      "Profiles, chat and any paid extras live on the external site",
      "Availability and moderation are controlled by Fremdgehen69, not DateFinder",
    ],
    countries: [
      { href: "/germany", label: "Germany adult dating" },
      { href: "/austria", label: "Austria adult dating" },
    ],
    relatedReviewSlugs: ["fuckfinder-review", "realsexclub-review", "fetishpartner-review"],
    faqs: [
      {
        question: "Is Fremdgehen69 free to join?",
        answer:
          "You can start with free registration and a quick email signup. Extra features, if offered, are handled on the Fremdgehen69 site after you leave DateFinder.",
      },
      {
        question: "Which countries is Fremdgehen69 listed for?",
        answer:
          "DateFinder features Fremdgehen69 for Germany and Austria, where German-speaking casual dating is the main use case.",
      },
      {
        question: "Does DateFinder host Fremdgehen69 profiles?",
        answer:
          "No. DateFinder is a comparison site. Accounts, messages and payments stay on Fremdgehen69.",
      },
      {
        question: "Who can use Fremdgehen69?",
        answer:
          "Adults only. You must be 18 or older to visit Fremdgehen69 or to use DateFinder.",
      },
    ],
  },
  {
    slug: "naughtycharm-review",
    offerId: "naughtycharm",
    name: "NaughtyCharm",
    title: "NaughtyCharm Review (2026): Free Signup, Features & Pros/Cons",
    description:
      "NaughtyCharm review for 2026: free signup, flirty chat features, pros and cons, and who it suits in the US and UK. 18+ only.",
    verdict:
      "NaughtyCharm is the featured SOI pick for the United States and the United Kingdom. It suits adults who want playful conversations and a fast free signup before deciding whether to stay.",
    intro:
      "NaughtyCharm is a flirty adult dating platform built around relaxed messaging and nearby members. DateFinder places it first on the USA and UK shortlists because the signup flow is light and the tone matches people who want chat without a long questionnaire.",
    bestFor: [
      "Adults in the US or UK who want flirty conversation first",
      "People who prefer a relaxed atmosphere over a blunt casual layout",
      "Mobile visitors who want a quick email signup",
    ],
    notIdealFor: [
      "People looking only for a niche community such as trans or senior dating",
      "Visitors who want DateFinder to host the chat itself",
    ],
    pros: [
      "Free registration and quick email signup",
      "Flirt-focused messaging with a relaxed tone",
      "Featured on both the USA and UK country pages",
      "Easy to compare against CheekyCrush and RealSexClub",
    ],
    cons: [
      "Not a niche platform for gay, trans or mature-only browsing",
      "You leave DateFinder to create the account",
      "The live NaughtyCharm site controls matching, moderation and any paid extras",
    ],
    countries: [
      { href: "/usa", label: "USA adult dating" },
      { href: "/uk", label: "UK adult dating" },
    ],
    relatedReviewSlugs: ["cheekycrush-review", "realsexclub-review", "singleflirt-review"],
    faqs: [
      {
        question: "Is NaughtyCharm free to register?",
        answer:
          "Yes. NaughtyCharm is listed as a free-registration SOI offer. You can start with a quick email signup on the external site. 18+ only.",
      },
      {
        question: "Where does DateFinder recommend NaughtyCharm?",
        answer:
          "NaughtyCharm is the featured offer on the USA and UK country pages.",
      },
      {
        question: "How is NaughtyCharm different from CheekyCrush?",
        answer:
          "Both are playful. NaughtyCharm is positioned around flirty chat, while CheekyCrush leans into light-hearted matching. Compare both on the USA or UK page.",
      },
      {
        question: "Do I need an account on DateFinder?",
        answer:
          "No. DateFinder does not host profiles. Any NaughtyCharm account is created on the external platform.",
      },
    ],
  },
  {
    slug: "cheekycrush-review",
    offerId: "cheekycrush",
    name: "CheekyCrush",
    title: "CheekyCrush Review (2026): Free Signup, Features & Pros/Cons",
    description:
      "CheekyCrush review for 2026: free signup, playful matching features, pros and cons, and who it suits in the US, UK and Australia. 18+ only.",
    verdict:
      "CheekyCrush is a strong SOI option for adults who want fun, light-hearted matches. DateFinder features it first for Australia and lists it high on the USA and UK pages.",
    intro:
      "CheekyCrush is a flirt and dating platform with a playful tone and a simple sign-up. It works well for people who want a lighter first impression than a blunt casual site, especially on mobile.",
    bestFor: [
      "Adults in the US, UK or Australia who want playful matches",
      "People who prefer a cheeky tone over a serious dating questionnaire",
      "Visitors who want free registration before exploring further",
    ],
    notIdealFor: [
      "People looking for a discreet German-language platform",
      "Visitors who only want a niche community such as trans dating",
    ],
    pros: [
      "Free registration with a simple signup",
      "Light-hearted matching that is easy to start on a phone",
      "Featured first on the Australia page",
      "Listed on the USA and UK shortlists",
    ],
    cons: [
      "Less suited to people who want a frank adult-only layout from the first screen",
      "Chat and any paid extras happen on CheekyCrush, not DateFinder",
      "Local availability is confirmed only after you leave this site",
    ],
    countries: [
      { href: "/usa", label: "USA adult dating" },
      { href: "/uk", label: "UK adult dating" },
      { href: "/australia", label: "Australia adult dating" },
    ],
    relatedReviewSlugs: ["naughtycharm-review", "realsexclub-review", "dirtydating-review"],
    faqs: [
      {
        question: "Is CheekyCrush free to join?",
        answer:
          "CheekyCrush is listed with free registration and a simple signup on the external platform. You must be 18 or older.",
      },
      {
        question: "Which country pages include CheekyCrush?",
        answer:
          "DateFinder lists CheekyCrush on the USA, UK and Australia pages. It is the featured offer for Australia.",
      },
      {
        question: "Is CheekyCrush only for casual dating?",
        answer:
          "It is positioned as a light-hearted flirt and dating platform. What you do after signup is between you and other members on CheekyCrush.",
      },
      {
        question: "Does DateFinder review CheekyCrush with user ratings?",
        answer:
          "No. DateFinder publishes a short factual summary, pros and cons, and country fit. It does not publish star ratings or testimonials.",
      },
    ],
  },
  {
    slug: "fuckfinder-review",
    offerId: "fuckfinder",
    name: "FuckFinder",
    title: "FuckFinder Review (2026): Free Signup, Features & Pros/Cons",
    description:
      "FuckFinder review for 2026: free signup, casual dating features, pros and cons, and who it suits in Germany and Nordic markets. 18+ only.",
    verdict:
      "FuckFinder remains a practical casual SOI offer for German-speaking and Nordic adults who want a fast browse. DateFinder lists it on Germany, Austria, Denmark, Norway, Sweden and Finland.",
    intro:
      "FuckFinder is a straightforward adult dating platform for casual, short-term connections. It is no longer the featured US or UK pick, but it still belongs on German-speaking shortlists and is the featured pick for Norway, Sweden and Finland. Denmark lists it beside TransDate as a $7.70-tier Nordic casual dating option.",
    bestFor: [
      "Adults in Germany or Austria who want a fast casual browse",
      "Visitors in Denmark, Norway, Sweden or Finland looking for a direct layout",
      "People who want free registration without a long questionnaire",
    ],
    notIdealFor: [
      "US, UK or Canadian visitors — those country pages now feature other SOI offers first",
      "People looking for a niche community such as trans or senior dating",
    ],
    pros: [
      "Free registration and a short path to profiles",
      "Casual, direct tone that is easy to understand",
      "Useful alternative beside Fremdgehen69 on Germany and Austria pages",
      "Featured first for Norway, Sweden and Finland, and listed for Denmark",
    ],
    cons: [
      "Removed from the USA, UK and Canada shortlists in favour of higher-EPC SOI offers",
      "Less specialised than niche platforms",
      "Account creation and any paid features happen on FuckFinder",
    ],
    countries: [
      { href: "/germany", label: "Germany adult dating" },
      { href: "/austria", label: "Austria adult dating" },
      { href: "/denmark", label: "Denmark adult dating" },
      { href: "/norway", label: "Norway adult dating" },
      { href: "/sweden", label: "Sweden adult dating" },
      { href: "/finland", label: "Finland adult dating" },
    ],
    relatedReviewSlugs: ["fremdgehen69-review", "realsexclub-review", "dirtydating-review"],
    faqs: [
      {
        question: "Is FuckFinder free to register?",
        answer:
          "FuckFinder is listed as a free-registration offer. You can start with a quick email signup on the external site. 18+ only.",
      },
      {
        question: "Which markets is this FuckFinder review written for?",
        answer:
          "This review covers Germany, Austria, Denmark, Norway, Sweden and Finland. DateFinder has country pages for each of those markets.",
      },
      {
        question: "Why is FuckFinder not featured on the USA page?",
        answer:
          "The USA, UK and Canada shortlists now lead with other SOI offers. FuckFinder remains on German-speaking and Nordic pages as a casual alternative.",
      },
      {
        question: "Does DateFinder operate FuckFinder?",
        answer:
          "No. FuckFinder is a third-party platform. DateFinder only compares and links to it.",
      },
    ],
  },
  {
    slug: "realsexclub-review",
    offerId: "realsexclub",
    name: "RealSexClub",
    title: "RealSexClub Review (2026): Free Signup, Features & Pros/Cons",
    description:
      "RealSexClub review for 2026: free signup, candid adult dating features, pros and cons, and supported countries. 18+ only.",
    verdict:
      "RealSexClub is a reliable candid adult dating option across several DateFinder markets. It is the featured pick for Canada and France, and appears on the USA, UK, Australia and Germany shortlists.",
    intro:
      "RealSexClub is a casual adult dating platform for people who want a direct layout and a short path from browse to chat. It is broad enough to sit on multiple country pages without replacing more specialised niche offers.",
    bestFor: [
      "Adults who want candid, adult-oriented dating rather than a soft flirt app",
      "Canadian and French visitors — RealSexClub is featured first on both country pages",
      "People in the US, UK, Australia or Germany who want a simple casual layout",
    ],
    notIdealFor: [
      "People looking only for a trans, gay or senior niche",
      "Visitors who want DateFinder to store messages",
    ],
    pros: [
      "Free registration with a mobile-friendly signup",
      "Candid adult dating layout that is easy to scan",
      "Listed on USA, Canada, UK, Australia, Germany and France pages",
      "Useful comparison point against flirt-first offers",
    ],
    cons: [
      "Less specialised than niche platforms such as TransDate",
      "You still leave DateFinder to create the account",
      "The live RealSexClub site controls matching, moderation and any paid extras",
    ],
    countries: [
      { href: "/usa", label: "USA adult dating" },
      { href: "/canada", label: "Canada adult dating" },
      { href: "/uk", label: "UK adult dating" },
      { href: "/australia", label: "Australia adult dating" },
      { href: "/germany", label: "Germany adult dating" },
      { href: "/france", label: "France adult dating" },
    ],
    relatedReviewSlugs: ["naughtycharm-review", "cheekycrush-review", "dirtydating-review"],
    faqs: [
      {
        question: "Is RealSexClub free to join?",
        answer:
          "RealSexClub is listed with free registration and a quick signup on the external platform. 18+ only.",
      },
      {
        question: "Where is RealSexClub featured?",
        answer:
          "RealSexClub is the featured offer on the Canada and France pages and is also listed for the USA, UK, Australia and Germany.",
      },
      {
        question: "How is RealSexClub different from NaughtyCharm?",
        answer:
          "RealSexClub is more candid and adult-oriented. NaughtyCharm is more flirt-focused. Compare both on the USA or UK page.",
      },
      {
        question: "Are RealSexClub links affiliate links?",
        answer:
          "Yes. Visit buttons go through DateFinder's /go/ redirect. If you register, we may earn a commission at no extra cost to you.",
      },
    ],
  },
  {
    slug: "transdate-review",
    offerId: "transdate",
    name: "TransDate",
    title: "TransDate Review (2026): Free Signup, Features & Pros/Cons",
    description:
      "TransDate review for 2026: free signup, trans-inclusive dating features, pros and cons, and supported countries. 18+ only.",
    verdict:
      "TransDate is the niche SOI pick for trans-inclusive dating. DateFinder features it first for Denmark, highlights it on the Canada page, and lists it for the USA, UK and Australia.",
    intro:
      "TransDate is a dating platform for transgender singles and the people who want to meet them. It is not a general casual site — it is listed under other niches so visitors can find a more specific community.",
    bestFor: [
      "Transgender adults looking for a more specific dating community",
      "People who want to meet trans singles in a dedicated space",
      "Visitors in the US, UK, Canada, Australia or Denmark",
    ],
    notIdealFor: [
      "People looking only for a general casual dating layout",
      "Visitors who want DateFinder to moderate the community",
    ],
    pros: [
      "Free registration with a quick email signup",
      "Trans-inclusive positioning and profile discovery",
      "Highlighted as the top niche pick for Canada",
      "Featured first on the Denmark page and listed on USA, UK and Australia",
    ],
    cons: [
      "Smaller focus than general casual platforms",
      "You still leave DateFinder to create the account",
      "Community rules and any paid extras are controlled by TransDate",
    ],
    countries: [
      { href: "/usa", label: "USA adult dating" },
      { href: "/uk", label: "UK adult dating" },
      { href: "/canada", label: "Canada adult dating" },
      { href: "/australia", label: "Australia adult dating" },
      { href: "/denmark", label: "Denmark adult dating" },
    ],
    relatedReviewSlugs: ["gaybloom-review", "manfinder-review", "fuckfinder-review"],
    faqs: [
      {
        question: "Is TransDate free to register?",
        answer:
          "TransDate is listed as a free-registration SOI offer. You can start with a quick email signup on the external site. 18+ only.",
      },
      {
        question: "Which country pages include TransDate?",
        answer:
          "DateFinder features TransDate first on the Denmark page, lists it under other niches on the USA, UK, Canada and Australia pages, and highlights it as the top niche pick for Canada.",
      },
      {
        question: "Is TransDate only for transgender members?",
        answer:
          "TransDate welcomes transgender singles and the people who want to meet them. Read the platform rules after you arrive.",
      },
      {
        question: "Does DateFinder host TransDate profiles?",
        answer:
          "No. DateFinder is a comparison site. Profiles and messages stay on TransDate.",
      },
    ],
  },
  {
    slug: "gaybloom-review",
    offerId: "gaybloom",
    name: "GayBloom",
    title: "GayBloom Review (2026): Free Signup, Features & Pros/Cons",
    description:
      "GayBloom review for 2026: fast free signup for US gay dating, conversation-first features, pros and cons. 18+ only.",
    verdict:
      "GayBloom is the US-exclusive gay dating pick on DateFinder. Fast free signup and a conversation-first layout make it the first stop for American adults looking for gay dating.",
    intro:
      "GayBloom is a modern gay dating website built around genuine conversations. DateFinder lists it only for the United States, where a quick email signup lets adults start browsing without a long form. Use the gay dating hub if you also want to compare Manfinder for other markets.",
    bestFor: [
      "US adults looking for gay dating with a fast free signup",
      "People who want conversation-first matching rather than a blunt casual layout",
      "Mobile visitors who want to register quickly and browse",
    ],
    notIdealFor: [
      "Adults outside the United States — DateFinder lists GayBloom as US-exclusive",
      "People looking for a general casual dating site rather than a gay community",
    ],
    pros: [
      "Fast free signup with a quick email registration",
      "US-exclusive listing on DateFinder",
      "Conversation-first design for gay dating",
      "Featured first on the gay dating hub",
    ],
    cons: [
      "Not listed for UK, Canada or European country pages",
      "You leave DateFinder to create the account",
      "Matching, moderation and any paid extras stay on GayBloom",
    ],
    countries: [{ href: "/usa", label: "USA adult dating" }],
    relatedReviewSlugs: ["manfinder-review", "transdate-review", "naughtycharm-review"],
    faqs: [
      {
        question: "Is GayBloom free to join?",
        answer:
          "Yes. GayBloom is listed with free registration and a fast email signup. You must be 18 or older.",
      },
      {
        question: "Which country is GayBloom listed for?",
        answer:
          "DateFinder lists GayBloom for the United States only. It is the featured offer on the gay dating hub.",
      },
      {
        question: "How is GayBloom different from Manfinder?",
        answer:
          "GayBloom is US-exclusive and conversation-first. Manfinder is listed for the US, UK, Canada and France as a broader men-seeking-men option.",
      },
      {
        question: "Does DateFinder host GayBloom profiles?",
        answer:
          "No. DateFinder is a comparison site. Profiles and messages stay on GayBloom.",
      },
    ],
  },
  {
    slug: "manfinder-review",
    offerId: "manfinder",
    name: "Manfinder",
    title: "Manfinder Review (2026): Free Signup, Features & Pros/Cons",
    description:
      "Manfinder review for 2026: free signup, gay dating features, pros and cons, and who it suits in the US, UK, Canada and France. 18+ only.",
    verdict:
      "Manfinder is a practical gay dating SOI offer for men seeking men. DateFinder lists it for the United States, United Kingdom, Canada and France.",
    intro:
      "Manfinder is a gay dating website for men who want dates, chats and local connections. DateFinder places it on the gay dating hub and under other niches on the USA, UK and Canada pages. France lists it on the main shortlist beside RealSexClub.",
    bestFor: [
      "Men seeking men in the US, UK, Canada or France",
      "People who want location-based browsing and direct messaging",
      "Visitors who prefer free registration before exploring further",
    ],
    notIdealFor: [
      "People looking only for a general casual dating layout",
      "US visitors who want the conversation-first GayBloom option first",
    ],
    pros: [
      "Free registration with a quick email signup",
      "Men-seeking-men focus with location-based browsing",
      "Listed for the US, UK, Canada and France",
      "Second featured pick on the gay dating hub",
    ],
    cons: [
      "Not a general casual platform for mixed audiences",
      "You leave DateFinder to create the account",
      "The live Manfinder site controls matching and any paid extras",
    ],
    countries: [
      { href: "/usa", label: "USA adult dating" },
      { href: "/uk", label: "UK adult dating" },
      { href: "/canada", label: "Canada adult dating" },
      { href: "/france", label: "France adult dating" },
    ],
    relatedReviewSlugs: ["gaybloom-review", "transdate-review", "realsexclub-review"],
    faqs: [
      {
        question: "Is Manfinder free to register?",
        answer:
          "Manfinder is listed as a free-registration offer. You can start with a quick email signup on the external site. 18+ only.",
      },
      {
        question: "Which country pages include Manfinder?",
        answer:
          "DateFinder lists Manfinder for the USA, UK, Canada and France. It is the second featured offer on the gay dating hub.",
      },
      {
        question: "Is Manfinder only for gay dating?",
        answer:
          "Yes. Manfinder is positioned as a gay dating website for men who want to meet other men.",
      },
      {
        question: "Does DateFinder operate Manfinder?",
        answer:
          "No. Manfinder is a third-party platform. DateFinder only compares and links to it.",
      },
    ],
  },
  {
    slug: "milffinder-review",
    offerId: "milffinder",
    name: "MilfFinder",
    title: "MilfFinder Review (2026): Free Signup, Features & Pros/Cons",
    description:
      "MilfFinder review for 2026: free signup, mature dating features, pros and cons, and who it suits in the US, UK, France and Sweden. 18+ only.",
    verdict:
      "MilfFinder is the mature dating SOI pick on DateFinder. It suits adults looking to meet experienced, mature women in the US, UK, France and Sweden.",
    intro:
      "MilfFinder is a dating platform aimed at adults who want to meet mature women online. DateFinder lists it on the USA, UK, France and Sweden pages and features it first on the mature dating hub.",
    bestFor: [
      "Adults in the US, UK, France or Sweden looking for mature dating",
      "People who want preference search and a simple interface",
      "Visitors who want free registration before deciding whether to stay",
    ],
    notIdealFor: [
      "People looking only for a senior-oriented community such as Grannyhunter",
      "Visitors who want a general casual dating layout",
    ],
    pros: [
      "Free registration with a quick email signup",
      "Mature dating niche with preference search",
      "Listed for the US, UK, France and Sweden",
      "Featured first on the mature dating hub",
    ],
    cons: [
      "Narrower than general casual platforms",
      "You leave DateFinder to create the account",
      "Matching and any paid extras stay on MilfFinder",
    ],
    countries: [
      { href: "/usa", label: "USA adult dating" },
      { href: "/uk", label: "UK adult dating" },
      { href: "/france", label: "France adult dating" },
      { href: "/sweden", label: "Sweden adult dating" },
    ],
    relatedReviewSlugs: ["grannyhunter-review", "realsexclub-review", "naughtycharm-review"],
    faqs: [
      {
        question: "Is MilfFinder free to join?",
        answer:
          "MilfFinder is listed with free registration and a quick email signup. 18+ only.",
      },
      {
        question: "Which country pages include MilfFinder?",
        answer:
          "DateFinder lists MilfFinder for the USA, UK, France and Sweden. It is the featured offer on the mature dating hub.",
      },
      {
        question: "How is MilfFinder different from Grannyhunter?",
        answer:
          "MilfFinder focuses on meeting mature women. Grannyhunter is senior-oriented dating for people meeting older singles, and it is listed for more markets.",
      },
      {
        question: "Does DateFinder host MilfFinder profiles?",
        answer:
          "No. DateFinder is a comparison site. Profiles and messages stay on MilfFinder.",
      },
    ],
  },
  {
    slug: "singleflirt-review",
    offerId: "singleflirt",
    name: "Singleflirt",
    title: "Singleflirt Review (2026): Free Signup, Features & Pros/Cons",
    description:
      "Singleflirt review for 2026: free signup, flirt-focused chat features, pros and cons, and who it suits in the US, Canada, Germany and Italy. 18+ only.",
    verdict:
      "Singleflirt is a flirt-first SOI offer for singles who want playful conversations. DateFinder lists it for the United States, Canada and Germany. This review also notes Italy as a supported market.",
    intro:
      "Singleflirt is a flirt-focused dating platform for singles who want easy, playful conversations and local matches. DateFinder places it on the USA, Canada and Germany shortlists. Italy is noted as a supported market even though DateFinder does not yet have an Italy country page.",
    bestFor: [
      "Singles in the US, Canada or Germany who want flirty chat first",
      "Adults in Italy looking for a conversation-led dating layout",
      "People who prefer a warm tone over a blunt casual site",
    ],
    notIdealFor: [
      "UK visitors — Singleflirt was removed from the UK shortlist",
      "People looking only for a niche community such as trans or mature dating",
    ],
    pros: [
      "Free registration with a light signup",
      "Conversation-first matching and local browsing",
      "Listed on the USA, Canada and Germany pages",
      "Useful comparison against NaughtyCharm and RealSexClub",
    ],
    cons: [
      "Removed from the UK shortlist in favour of higher-EPC SOI offers",
      "Italy is covered in this review, but DateFinder does not yet have an Italy country page",
      "Chat and any paid extras happen on Singleflirt, not DateFinder",
    ],
    countries: [
      { href: "/usa", label: "USA adult dating" },
      { href: "/canada", label: "Canada adult dating" },
      { href: "/germany", label: "Germany adult dating" },
    ],
    extraMarkets: ["Italy"],
    relatedReviewSlugs: ["naughtycharm-review", "realsexclub-review", "cheekycrush-review"],
    faqs: [
      {
        question: "Is Singleflirt free to register?",
        answer:
          "Singleflirt is listed as a free-registration offer. You can start with a quick email signup on the external site. 18+ only.",
      },
      {
        question: "Which markets is this Singleflirt review written for?",
        answer:
          "This review covers the United States, Canada, Germany and Italy. DateFinder currently has country pages for the USA, Canada and Germany.",
      },
      {
        question: "Why is Singleflirt not on the UK page?",
        answer:
          "The UK shortlist now leads with other SOI offers. Singleflirt remains listed for the USA, Canada and Germany.",
      },
      {
        question: "Does DateFinder operate Singleflirt?",
        answer:
          "No. Singleflirt is a third-party platform. DateFinder only compares and links to it.",
      },
    ],
  },
  {
    slug: "grannyhunter-review",
    offerId: "grannyhunter",
    name: "Grannyhunter",
    title: "Grannyhunter Review (2026): Free Signup, Features & Pros/Cons",
    description:
      "Grannyhunter review for 2026: free signup, senior dating features, pros and cons, and supported countries. 18+ only.",
    verdict:
      "Grannyhunter is the senior dating SOI pick on DateFinder. It suits adults meeting older singles across the US, UK, Canada, Australia, Germany and France.",
    intro:
      "Grannyhunter is a senior-oriented adult dating platform with age-focused search. DateFinder lists it under other niches on several country pages and features it second on the mature dating hub, after MilfFinder.",
    bestFor: [
      "Adults looking to meet older singles",
      "People in the US, UK, Canada, Australia, Germany or France",
      "Visitors who want a simple, easy-to-navigate layout",
    ],
    notIdealFor: [
      "People looking only for a general casual dating site",
      "Visitors who want DateFinder to host profiles",
    ],
    pros: [
      "Free registration with a quick email signup",
      "Senior dating niche with age-focused search",
      "Listed across six DateFinder country pages",
      "Second featured pick on the mature dating hub",
    ],
    cons: [
      "Narrower than general casual platforms",
      "You leave DateFinder to create the account",
      "Community rules and any paid extras are controlled by Grannyhunter",
    ],
    countries: [
      { href: "/usa", label: "USA adult dating" },
      { href: "/uk", label: "UK adult dating" },
      { href: "/canada", label: "Canada adult dating" },
      { href: "/australia", label: "Australia adult dating" },
      { href: "/germany", label: "Germany adult dating" },
      { href: "/france", label: "France adult dating" },
    ],
    relatedReviewSlugs: ["milffinder-review", "realsexclub-review", "dirtydating-review"],
    faqs: [
      {
        question: "Is Grannyhunter free to join?",
        answer:
          "Grannyhunter is listed with free registration and a quick email signup. 18+ only.",
      },
      {
        question: "Which country pages include Grannyhunter?",
        answer:
          "DateFinder lists Grannyhunter for the USA, UK, Canada, Australia, Germany and France. It is the second featured offer on the mature dating hub.",
      },
      {
        question: "How is Grannyhunter different from MilfFinder?",
        answer:
          "Grannyhunter is senior-oriented dating. MilfFinder is aimed at adults looking to meet mature women and is listed for the US, UK, France and Sweden.",
      },
      {
        question: "Does DateFinder host Grannyhunter profiles?",
        answer:
          "No. DateFinder is a comparison site. Profiles and messages stay on Grannyhunter.",
      },
    ],
  },
  {
    slug: "dirtydating-review",
    offerId: "dirtydating",
    name: "DirtyDating",
    title: "DirtyDating Review (2026): Free Signup, Features & Pros/Cons",
    description:
      "DirtyDating review for 2026: free signup, bold casual dating features, pros and cons, and who it suits in Canada, Australia, Germany and Sweden. 18+ only.",
    verdict:
      "DirtyDating is a bold casual SOI offer for adults who want a direct layout. DateFinder lists it for Canada, Australia, Germany and Sweden.",
    intro:
      "DirtyDating is an adult dating website for people who prefer a bold, casual approach. DateFinder places it on the Canada, Australia, Germany and Sweden shortlists as a candid alternative beside RealSexClub, CheekyCrush or FuckFinder.",
    bestFor: [
      "Adults in Canada, Australia, Germany or Sweden who want a bold casual browse",
      "People who prefer a direct tone over a soft flirt app",
      "Visitors who want free registration and a short path to chat",
    ],
    notIdealFor: [
      "People looking only for a niche community such as gay or trans dating",
      "Visitors who want a discreet German-language platform first",
    ],
    pros: [
      "Free registration with a quick email signup",
      "Bold, direct casual dating style",
      "Listed on Canada, Australia, Germany and Sweden pages",
      "Easy to compare against RealSexClub and FuckFinder",
    ],
    cons: [
      "Less suited to people who want a playful first impression",
      "You leave DateFinder to create the account",
      "The live DirtyDating site controls matching and any paid extras",
    ],
    countries: [
      { href: "/canada", label: "Canada adult dating" },
      { href: "/australia", label: "Australia adult dating" },
      { href: "/germany", label: "Germany adult dating" },
      { href: "/sweden", label: "Sweden adult dating" },
    ],
    relatedReviewSlugs: ["realsexclub-review", "fuckfinder-review", "singleflirt-review"],
    faqs: [
      {
        question: "Is DirtyDating free to register?",
        answer:
          "DirtyDating is listed as a free-registration offer. You can start with a quick email signup on the external site. 18+ only.",
      },
      {
        question: "Which country pages include DirtyDating?",
        answer:
          "DateFinder lists DirtyDating for Canada, Australia, Germany and Sweden.",
      },
      {
        question: "How is DirtyDating different from RealSexClub?",
        answer:
          "Both are candid. DirtyDating leans bolder and more casual. RealSexClub is featured first for Canada and France.",
      },
      {
        question: "Does DateFinder operate DirtyDating?",
        answer:
          "No. DirtyDating is a third-party platform. DateFinder only compares and links to it.",
      },
    ],
  },
  {
    slug: "fetishpartner-review",
    offerId: "fetishpartner",
    name: "FetishPartner",
    title: "FetishPartner Review (2026): Free Signup, Features & Pros/Cons",
    description:
      "FetishPartner review for 2026: free signup, alternative lifestyle dating features, pros and cons, and who it suits in Germany. 18+ only.",
    verdict:
      "FetishPartner is the alternative lifestyle SOI pick for Germany. It suits open-minded adults with specific interests who want private profiles and free registration.",
    intro:
      "FetishPartner is an alternative lifestyle dating platform for open-minded adults. DateFinder lists it under other niches on the Germany and Austria pages because the interest-based matching is more specific than a general casual site.",
    bestFor: [
      "Open-minded adults in Germany looking for alternative lifestyle dating",
      "People who want interest-based matching and private profiles",
      "Visitors who prefer free registration before exploring further",
    ],
    notIdealFor: [
      "People looking only for a general casual dating layout",
      "Visitors outside the German-speaking markets DateFinder currently covers",
    ],
    pros: [
      "Free registration with a quick email signup",
      "Interest-based matching for alternative lifestyles",
      "Listed as a niche pick for Germany",
      "Private profiles on the external platform",
    ],
    cons: [
      "Narrower than general casual platforms",
      "This review is written for Germany; DateFinder also lists it on Austria",
      "Matching, moderation and any paid extras stay on FetishPartner",
    ],
    countries: [
      { href: "/germany", label: "Germany adult dating" },
      { href: "/austria", label: "Austria adult dating" },
    ],
    relatedReviewSlugs: ["fremdgehen69-review", "fuckfinder-review", "dirtydating-review"],
    faqs: [
      {
        question: "Is FetishPartner free to join?",
        answer:
          "FetishPartner is listed with free registration and a quick email signup. 18+ only.",
      },
      {
        question: "Which country pages include FetishPartner?",
        answer:
          "This review is written for Germany. DateFinder lists FetishPartner under other niches on the Germany and Austria pages.",
      },
      {
        question: "Is FetishPartner a general dating site?",
        answer:
          "No. FetishPartner is positioned as an alternative lifestyle dating platform for open-minded adults with specific interests.",
      },
      {
        question: "Does DateFinder host FetishPartner profiles?",
        answer:
          "No. DateFinder is a comparison site. Profiles and messages stay on FetishPartner.",
      },
    ],
  },
];

export const reviewSlugs = offerReviews.map((review) => review.slug);

export const reviewHubGroups = [
  {
    id: "mainstream",
    heading: "Mainstream Casual Dating",
    intro:
      "General casual and flirt offers for adults who want a fast free signup before they browse.",
    slugs: [
      "fremdgehen69-review",
      "naughtycharm-review",
      "cheekycrush-review",
      "fuckfinder-review",
      "realsexclub-review",
      "singleflirt-review",
      "dirtydating-review",
    ],
  },
  {
    id: "niche",
    heading: "Niche Dating",
    intro:
      "Gay, trans, mature, senior and alternative lifestyle offers for more specific search intent.",
    slugs: [
      "gaybloom-review",
      "manfinder-review",
      "transdate-review",
      "milffinder-review",
      "grannyhunter-review",
      "fetishpartner-review",
    ],
  },
] as const;

export function getReviewBySlug(slug: string): OfferReview | undefined {
  return offerReviews.find((review) => review.slug === slug);
}

export function getReviewByOfferId(offerId: string): OfferReview | undefined {
  return offerReviews.find((review) => review.offerId === offerId);
}

export function getReviewHref(offerId: string): string | undefined {
  const review = getReviewByOfferId(offerId);
  return review ? `/${review.slug}` : undefined;
}

export function requireReview(slug: string): OfferReview {
  const review = getReviewBySlug(slug);
  if (!review) {
    throw new Error(`Unknown review slug: ${slug}`);
  }
  return review;
}

const reviewHreflang: Record<string, { en: string; de: string }> = {
  "fremdgehen69-review": hreflangPairs.fremdgehen69,
  "fuckfinder-review": hreflangPairs.fuckfinder,
  "fetishpartner-review": hreflangPairs.fetishpartner,
};

export function reviewMetadata(slug: string): Metadata {
  const review = requireReview(slug);
  const pair = reviewHreflang[review.slug];
  return {
    title: { absolute: review.title },
    description: review.description,
    alternates: {
      canonical: `/${review.slug}`,
      ...(pair ? { languages: languageAlternates(pair.en, pair.de) } : {}),
    },
    openGraph: {
      title: review.title,
      description: review.description,
      url: `/${review.slug}`,
      type: "article",
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      title: review.title,
      description: review.description,
    },
  };
}
