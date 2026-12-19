export type LpQuizOption = {
  id: string;
  label: string;
};

export type LpOfferConfig = {
  slug: string;
  name: string;
  lang: "en" | "de";
  defaultCountry: string;
  supportedCountries: string[];
  title: string;
  description: string;
  eyebrow: string;
  step1Question: string;
  step1Yes: string;
  step1No: string;
  blockedTitle: string;
  blockedBody: string;
  step2Question: string;
  step2Options: LpQuizOption[];
  step3Question: string;
  step3Options: LpQuizOption[];
  resultHeading: string;
  resultIntro: string;
  bullets: [string, string, string];
  ctaLabel: string;
  progressLabel: string;
};

const ageOptionsEn: LpQuizOption[] = [
  { id: "18-29", label: "18–29" },
  { id: "30-44", label: "30–44" },
  { id: "45+", label: "45+" },
  { id: "any", label: "Any" },
];

const ageOptionsDe: LpQuizOption[] = [
  { id: "18-29", label: "18–29" },
  { id: "30-44", label: "30–44" },
  { id: "45+", label: "45+" },
  { id: "any", label: "Egal" },
];

/**
 * Paid / off-page landers. Add a new offer by appending another entry
 * that uses an existing approved /go/ slug.
 */
export const lpOffers: LpOfferConfig[] = [
  {
    slug: "fremdgehen69",
    name: "Fremdgehen69",
    lang: "de",
    defaultCountry: "de",
    supportedCountries: ["de", "at"],
    title: "Fremdgehen69 | 18+ Schnellstart",
    description:
      "Kurzer 18+ Check für diskretes Casual Dating mit Fremdgehen69. Kostenlose Anmeldung auf der externen Seite.",
    eyebrow: "18+ · Diskretes Casual Dating",
    step1Question: "Bist du 18+ und offen für diskrete, lokale Kontakte?",
    step1Yes: "Ja, weiter",
    step1No: "Nein",
    blockedTitle: "Nur für Erwachsene ab 18",
    blockedBody:
      "Diese Seite ist nur für volljährige Besucherinnen und Besucher gedacht. Du kannst das Fenster jetzt schließen.",
    step2Question: "Welche Art von Kontakt suchst du gerade?",
    step2Options: [
      { id: "discreet", label: "Diskret und privat" },
      { id: "chat", label: "Erst schreiben, dann entscheiden" },
      { id: "local", label: "Möglichst in der Nähe" },
    ],
    step3Question: "Welche Altersgruppe interessiert dich?",
    step3Options: ageOptionsDe,
    resultHeading: "Dein Startpunkt: Fremdgehen69",
    resultIntro:
      "Fremdgehen69 ist auf deutschsprachiges, diskretes Casual Dating ausgelegt. Die Anmeldung läuft auf der externen Seite.",
    bullets: [
      "Kostenlose Anmeldung",
      "Schnelle Registrierung auf dem Smartphone",
      "Diskreter Zugang zur Plattform",
    ],
    ctaLabel: "Fremdgehen69 öffnen",
    progressLabel: "Fortschritt",
  },
  {
    slug: "gaybloom",
    name: "GayBloom",
    lang: "en",
    defaultCountry: "us",
    supportedCountries: ["us"],
    title: "GayBloom | 18+ Quick Start",
    description:
      "A short 18+ quiz for adults looking for gay dating conversations on GayBloom. Free signup happens on the external site.",
    eyebrow: "18+ · Gay dating",
    step1Question: "Are you 18+ and open to gay dating conversations?",
    step1Yes: "Yes, continue",
    step1No: "No",
    blockedTitle: "Adults 18+ only",
    blockedBody:
      "This page is only for adults. You can close this window now.",
    step2Question: "What kind of connection are you hoping to find?",
    step2Options: [
      { id: "chat", label: "Genuine conversation first" },
      { id: "local", label: "Local gay dating" },
      { id: "casual", label: "Casual and low-pressure" },
    ],
    step3Question: "Which age range are you interested in?",
    step3Options: ageOptionsEn,
    resultHeading: "Your match: GayBloom",
    resultIntro:
      "GayBloom is a US gay dating offer built around conversation-first signup. Registration happens on GayBloom, not on this page.",
    bullets: [
      "Free signup",
      "Quick mobile registration",
      "Discreet access to the platform",
    ],
    ctaLabel: "Continue to GayBloom",
    progressLabel: "Progress",
  },
  {
    slug: "transdate",
    name: "TransDate",
    lang: "en",
    defaultCountry: "us",
    supportedCountries: ["us", "uk", "ca", "au", "dk"],
    title: "TransDate | 18+ Quick Start",
    description:
      "A short 18+ quiz for adults looking for respectful trans-inclusive dating on TransDate. Free signup happens on the external site.",
    eyebrow: "18+ · Trans-inclusive dating",
    step1Question: "Are you 18+ and looking for a respectful trans-inclusive dating space?",
    step1Yes: "Yes, continue",
    step1No: "No",
    blockedTitle: "Adults 18+ only",
    blockedBody:
      "This page is only for adults. You can close this window now.",
    step2Question: "What matters most in the community you want to browse?",
    step2Options: [
      { id: "respect", label: "A respectful, inclusive vibe" },
      { id: "profiles", label: "Profile-based discovery" },
      { id: "chat", label: "Private conversation first" },
    ],
    step3Question: "Which age range are you interested in?",
    step3Options: ageOptionsEn,
    resultHeading: "Your match: TransDate",
    resultIntro:
      "TransDate is a trans-inclusive dating offer for adults. Profiles and messages stay on TransDate after you leave this page.",
    bullets: [
      "Free signup",
      "Quick mobile registration",
      "Discreet access to the platform",
    ],
    ctaLabel: "Continue to TransDate",
    progressLabel: "Progress",
  },
  {
    slug: "naughtycharm",
    name: "NaughtyCharm",
    lang: "en",
    defaultCountry: "us",
    supportedCountries: ["us", "uk"],
    title: "NaughtyCharm | 18+ Quick Start",
    description:
      "A short 18+ quiz for adults open to casual local connections on NaughtyCharm. Free signup happens on the external site.",
    eyebrow: "18+ · Casual dating",
    step1Question: "Are you 18+ and open to casual local connections?",
    step1Yes: "Yes, continue",
    step1No: "No",
    blockedTitle: "Adults 18+ only",
    blockedBody:
      "This page is only for adults. You can close this window now.",
    step2Question: "What vibe are you looking for?",
    step2Options: [
      { id: "flirty", label: "Flirty chat with nearby members" },
      { id: "relaxed", label: "A relaxed inbox, no long questionnaire" },
      { id: "local", label: "Casual local connections" },
    ],
    step3Question: "Which age range are you interested in?",
    step3Options: ageOptionsEn,
    resultHeading: "Your match: NaughtyCharm",
    resultIntro:
      "NaughtyCharm is a flirt-first casual dating offer. The account is created on NaughtyCharm after you continue.",
    bullets: [
      "Free signup",
      "Quick mobile registration",
      "Discreet access to the platform",
    ],
    ctaLabel: "Continue to NaughtyCharm",
    progressLabel: "Progress",
  },
  {
    slug: "cheekycrush",
    name: "CheekyCrush",
    lang: "en",
    defaultCountry: "us",
    supportedCountries: ["us", "uk", "au"],
    title: "CheekyCrush | 18+ Quick Start",
    description:
      "A short 18+ quiz for adults open to playful casual dating on CheekyCrush. Free signup happens on the external site.",
    eyebrow: "18+ · Casual dating",
    step1Question: "Are you 18+ and open to playful casual dating?",
    step1Yes: "Yes, continue",
    step1No: "No",
    blockedTitle: "Adults 18+ only",
    blockedBody:
      "This page is only for adults. You can close this window now.",
    step2Question: "How do you prefer to start?",
    step2Options: [
      { id: "playful", label: "Playful matching first" },
      { id: "light", label: "A light-hearted, cheeky tone" },
      { id: "browse", label: "Browse casually on my phone" },
    ],
    step3Question: "Which age range are you interested in?",
    step3Options: ageOptionsEn,
    resultHeading: "Your match: CheekyCrush",
    resultIntro:
      "CheekyCrush is a light-hearted casual dating offer. Signup happens on CheekyCrush after you continue.",
    bullets: [
      "Free signup",
      "Quick mobile registration",
      "Discreet access to the platform",
    ],
    ctaLabel: "Continue to CheekyCrush",
    progressLabel: "Progress",
  },
];

export const lpOfferSlugs = lpOffers.map((offer) => offer.slug);

export function getLpOffer(slug: string): LpOfferConfig | undefined {
  return lpOffers.find((offer) => offer.slug === slug);
}

export function requireLpOffer(slug: string): LpOfferConfig {
  const offer = getLpOffer(slug);
  if (!offer) {
    throw new Error(`Unknown LP offer: ${slug}`);
  }
  return offer;
}
