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
  faqs: CountryFaq[];
  metaTitle: string;
  metaDescription: string;
  offersHeading?: string;
  offersIntro?: string;
  compareHeading?: string;
  compareIntro?: string;
  faqHeading?: string;
  bottomCtaHeading?: string;
};
