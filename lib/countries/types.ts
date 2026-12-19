export type CountryFaq = {
  question: string;
  answer: string;
};

/** Per-offer copy used on a country landing (keeps catalogue descriptions separate). */
export type CountryOfferCopy = {
  slug: string;
  /** One-line positioning under the offer name. */
  bestFor: string;
  /** Exactly three short bullets for the card. */
  features: [string, string, string];
  /** Cells for the comparison table (no numbers). */
  comparison: {
    focus: string;
    pace: string;
    vibe: string;
  };
};

export type CountryNicheOffer = {
  slug: string;
  blurb: string;
  /** Highlight the top niche pick for this market. */
  highlight?: boolean;
};

export type CountryPageData = {
  /** URL segment, e.g. "usa". */
  slug: string;
  /** Display name, e.g. "United States". */
  name: string;
  headline: string;
  intro: string;
  /** Offer slugs in display order; first entry is featured. */
  offerSlugs: string[];
  offers: CountryOfferCopy[];
  nicheOffers?: CountryNicheOffer[];
  faqs: CountryFaq[];
  metaTitle: string;
  metaDescription: string;
  offersHeading?: string;
  offersIntro?: string;
  compareHeading?: string;
  compareIntro?: string;
  faqHeading?: string;
  bottomCtaHeading?: string;
  nicheHeading?: string;
  nicheIntro?: string;
};
