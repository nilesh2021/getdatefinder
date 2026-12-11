/**
 * Offer catalogue.
 *
 * Every offer promoted on the site lives in this single array. To add a new
 * offer, append an entry below - the homepage grid, sitemap and any future
 * listing pages read from `offers` directly.
 *
 * `url` must be the exact affiliate/tracking link supplied by the network.
 */
export type Offer = {
  /** URL-safe unique id (used as a React key and anchor). */
  id: string;
  /** Display name of the external dating platform. */
  name: string;
  /** Exact affiliate tracking URL. Never replace with a placeholder. */
  url: string;
  /** One or two sentence, non-explicit description. */
  description: string;
  /** Short bullet list of key benefits or features. */
  features: string[];
  /** Category label shown as a chip on the card. */
  category: string;
  /** Filter tags such as Gay, Trans, Casual. Do not include affiliate data. */
  tags: string[];
  /** Optional path/URL to a logo image. Falls back to a monogram badge. */
  logo?: string;
  /** Lifestyle photo shown on the offer card. */
  image: string;
  /** Alt text for the lifestyle photo. */
  imageAlt: string;
  /** Optional list of regions where the offer is known to be available. */
  regions?: string[];
  /**
   * When false, the offer stays in the catalogue for other pages but is
   * hidden from the homepage tabs. Omitted means listed.
   */
  listed?: boolean;
};

/** Markets where the general adult offers are most relevant. */
const GENERAL_REGIONS = ["USA", "Germany", "UK", "Canada", "Australia"];
const GERMANY_REGIONS = ["Germany"];

/** Homepage spotlight order (featured first). */
export const HOME_TOP_OFFER_IDS = ["fuckfinder", "realsexclub", "singleflirt"] as const;

export const offers: Offer[] = [
  {
    id: "fuckfinder",
    name: "FuckFinder",
    url: "https://t.datsk5.com/358917/7346?aff_sub5=SF_006OG000004lmDN",
    description:
      "A straightforward adult dating platform for adults seeking casual, short-term connections.",
    features: ["Casual connections", "Fast browsing", "Discreet experience"],
    category: "Casual dating",
    tags: ["Adult"],
    regions: GENERAL_REGIONS,
    image: "/images/real-men.jpg",
    imageAlt: "A smiling woman in a denim jacket standing against a blue wall",
  },
  {
    id: "realsexclub",
    name: "RealSexClub",
    url: "https://t.datsk5.com/358917/7964?aff_sub5=SF_006OG000004lmDN",
    description:
      "A casual adult dating platform for adults who want a direct, no-nonsense way to meet people online.",
    features: ["Casual dating focus", "Quick sign-up on the platform", "Mobile friendly"],
    category: "Casual dating",
    tags: ["Adult"],
    regions: GENERAL_REGIONS,
    image: "/images/real-couple.jpg",
    imageAlt: "Two people forming a heart shape with their hands at sunset",
  },
  {
    id: "singleflirt",
    name: "Singleflirt",
    url: "https://t.datsk5.com/358917/5528?aff_sub5=SF_006OG000004lmDN",
    description:
      "A flirt-focused dating platform for singles who want easy, playful conversations and local matches.",
    features: ["Flirt focused chat", "Browse local singles", "Quick sign-up on the platform"],
    category: "Flirt and chat",
    tags: ["Adult"],
    regions: GENERAL_REGIONS,
    image: "/images/real-portrait.jpg",
    imageAlt: "Portrait of a woman against a pink background",
  },
  {
    id: "fremdgehen69",
    name: "Fremdgehen69",
    url: "https://t.datsk5.com/358917/5282/0?po=6456&aff_sub5=SF_006OG000004lmDN",
    description:
      "A discreet German-language adult dating platform for people open to private, no-strings encounters.",
    features: ["Discreet profiles", "German-speaking focus", "Private messaging"],
    category: "Discreet dating",
    tags: ["Adult"],
    regions: GERMANY_REGIONS,
    listed: false,
    image: "/images/real-couple.jpg",
    imageAlt: "Two people forming a heart shape with their hands at sunset",
  },
  {
    id: "manfinder",
    name: "Manfinder",
    url: "https://t.datsk5.com/358917/6488?aff_sub5=SF_006OG000004lmDN",
    description:
      "A gay dating website for men who want to meet other men for dates, chats and connections.",
    features: ["Men seeking men", "Location based browsing", "Direct messaging"],
    category: "Gay dating",
    tags: ["Gay"],
    regions: GENERAL_REGIONS,
    listed: false,
    image: "/images/real-man.jpg",
    imageAlt: "Portrait of a man in a grey sweater",
  },
  {
    id: "pridepair",
    name: "PridePair",
    url: "https://t.aslr1.com/358917/10379/0?po=6456&aff_sub5=SF_006OG000004lmDN",
    description:
      "An LGBTQ+ friendly dating website built around inclusive matching and welcoming communities.",
    features: ["LGBTQ+ inclusive", "Community oriented", "Profile based discovery"],
    category: "Gay dating",
    tags: ["Gay"],
    listed: false,
    image: "/images/real-portrait.jpg",
    imageAlt: "Portrait of a woman against a pink background",
  },
  {
    id: "naughtycharm",
    name: "NaughtyCharm",
    url: "https://t.aslr1.com/358917/10376/0?po=6456&aff_sub5=SF_006OG000004lmDN",
    description:
      "A flirty adult dating platform designed for playful conversations and relaxed connections.",
    features: ["Flirt focused messaging", "Relaxed atmosphere", "Browse nearby members"],
    category: "Flirt and chat",
    tags: ["Adult"],
    listed: false,
    image: "/images/real-mature.jpg",
    imageAlt: "Portrait of a woman outdoors at sunset",
  },
  {
    id: "milffinder",
    name: "MilfFinder",
    url: "https://t.aslr1.com/358917/4999?aff_sub5=SF_006OG000004lmDN",
    description:
      "A dating platform aimed at adults looking to meet experienced, mature women online.",
    features: ["Mature dating niche", "Search by preference", "Simple interface"],
    category: "Mature dating",
    tags: ["Adult"],
    listed: false,
    image: "/images/real-mature.jpg",
    imageAlt: "Portrait of a woman outdoors at sunset",
  },
  {
    id: "litlatinz",
    name: "LitLatinz",
    url: "https://t.aslr1.com/358917/7410?aff_sub5=SF_006OG000004lmDN",
    description:
      "A dating platform focused on meeting Latin singles and people who love Latin culture.",
    features: ["Latin dating niche", "Cultural focus", "International reach"],
    category: "Latin dating",
    tags: ["Adult"],
    listed: false,
    image: "/images/real-dance.jpg",
    imageAlt: "People dancing together in a city square at night",
  },
  {
    id: "grannyhunter",
    name: "Grannyhunter",
    url: "https://t.aslr1.com/358917/7570?aff_sub5=SF_006OG000004lmDN",
    description:
      "A senior-oriented adult dating platform for people interested in meeting older singles.",
    features: ["Senior dating niche", "Age focused search", "Easy to navigate"],
    category: "Senior dating",
    tags: ["Adult"],
    listed: false,
    image: "/images/real-couple.jpg",
    imageAlt: "Two people forming a heart shape with their hands at sunset",
  },
  {
    id: "gaybloom",
    name: "GayBloom",
    url: "https://t.aslr1.com/358917/10378/0?po=6456&aff_sub5=SF_006OG000004lmDN",
    description:
      "A modern gay dating website with a fresh design and a focus on genuine conversations.",
    features: ["Modern design", "Conversation first", "Inclusive community"],
    category: "Gay dating",
    tags: ["Gay"],
    listed: false,
    image: "/images/real-man-2.jpg",
    imageAlt: "Portrait of a man looking at the camera",
  },
  {
    id: "fetishpartner",
    name: "FetishPartner",
    url: "https://t.aslr1.com/358917/5055?aff_sub5=SF_006OG000004lmDN",
    description:
      "An alternative lifestyle dating platform for open-minded adults with specific interests.",
    features: ["Alternative lifestyle niche", "Interest based matching", "Private profiles"],
    category: "Alternative dating",
    tags: ["Adult"],
    listed: false,
    image: "/images/real-dance.jpg",
    imageAlt: "People dancing together in a city square at night",
  },
  {
    id: "dirtydating",
    name: "DirtyDating",
    url: "https://t.aslr1.com/358917/5421?aff_sub5=SF_006OG000004lmDN",
    description:
      "An adult dating website for adults who prefer a bold, casual approach to meeting people online.",
    features: ["Casual dating focus", "Bold, direct style", "Chat and browse"],
    category: "Casual dating",
    tags: ["Adult"],
    listed: false,
    image: "/images/real-men.jpg",
    imageAlt: "A smiling woman in a denim jacket standing against a blue wall",
  },
  {
    id: "cheekycrush",
    name: "CheekyCrush",
    url: "https://t.aslr1.com/358917/10377/0?po=6456&aff_sub5=SF_006OG000004lmDN",
    description:
      "A light-hearted flirt and dating platform for adults looking for fun, playful matches.",
    features: ["Playful matching", "Light-hearted vibe", "Simple sign-up on the platform"],
    category: "Flirt and chat",
    tags: ["Adult"],
    listed: false,
    image: "/images/real-portrait.jpg",
    imageAlt: "Portrait of a woman against a pink background",
  },
  {
    id: "transdate",
    name: "TransDate",
    url: "https://t.aslr1.com/358917/6497?aff_sub5=SF_006OG000004lmDN",
    description:
      "A trans-inclusive dating website welcoming transgender singles and the people who want to meet them.",
    features: ["Trans inclusive", "Respectful community", "Profile based discovery"],
    category: "Trans dating",
    tags: ["Trans"],
    listed: false,
    image: "/images/real-portrait.jpg",
    imageAlt: "Portrait of a woman against a pink background",
  },
  {
    id: "sinparty",
    name: "SinParty",
    url: "https://t.camsk5.com/358917/10525/0?po=6533&aff_sub5=SF_006OG000004lmDN",
    description:
      "A brand-new freemium live cam platform for adults who want to watch live creators.",
    features: ["Free to join", "Live creators", "Private shows"],
    category: "Live cams",
    tags: ["CAM"],
    listed: false,
    image: "/images/real-mature.jpg",
    imageAlt: "Portrait of a woman outdoors at sunset",
  },
  {
    id: "sexemulator",
    name: "SexEmulator",
    url: "https://t.bbwafx.com/358917/9294/0?aff_sub5=SF_006OG000004lmDN",
    description:
      "SexEmulator is a fully interactive adult game where you create, customize and train your own virtual sex doll and explore your fantasies.",
    features: [
      "Create and customize your sex doll",
      "Train skills and preferences",
      "Premade pornstar dolls",
    ],
    category: "Adult games",
    tags: ["Games"],
    listed: false,
    image: "/images/sex-emulator-doll.jpg",
    imageAlt: "Sex Emulator character creator with a 3D virtual sex doll",
  },
];

/** Offers shown on the homepage tabs. Hidden offers stay in `offers` for other pages. */
export const listedOffers = offers.filter((offer) => offer.listed !== false);

/** Card data safe to send to the browser. Affiliate URLs are excluded. */
export type PublicOffer = Omit<Offer, "url">;

export function toPublicOffer(offer: Offer): PublicOffer {
  return {
    id: offer.id,
    name: offer.name,
    description: offer.description,
    features: offer.features,
    category: offer.category,
    tags: offer.tags,
    logo: offer.logo,
    image: offer.image,
    imageAlt: offer.imageAlt,
    regions: offer.regions,
  };
}

export function getOfferById(id: string): Offer | undefined {
  return offers.find((offer) => offer.id === id);
}

/** Resolve offer catalogue entries in the given order. Skips unknown ids. */
export function getOffersByIds(ids: readonly string[]): Offer[] {
  return ids
    .map((id) => getOfferById(id))
    .filter((offer): offer is Offer => Boolean(offer));
}
