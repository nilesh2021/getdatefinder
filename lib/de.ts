export type DeFaq = {
  question: string;
  answer: string;
};

export type DeOfferCopy = {
  slug: string;
  bestFor: string;
  features: [string, string, string];
};

export type DeHubData = {
  slug: "de";
  title: string;
  description: string;
  headline: string;
  intro: string;
  offersHeading: string;
  offersIntro: string;
  offerSlugs: string[];
  offers: DeOfferCopy[];
  faqs: DeFaq[];
};

export type DeReviewData = {
  slug: string;
  offerId: string;
  name: string;
  title: string;
  description: string;
  headline: string;
  intro: string;
  verdict: string;
  bestFor: string[];
  notIdealFor: string[];
  pros: string[];
  cons: string[];
  englishReviewHref: string;
  relatedHrefs: { href: string; label: string }[];
  faqs: DeFaq[];
};

export const deHub: DeHubData = {
  slug: "de",
  title: "Casual Dating Vergleich für Deutschland & Österreich | DateFinder",
  description:
    "Casual Dating Vergleich für Deutschland und Österreich: Fremdgehen69, FuckFinder, RealSexClub, Singleflirt, DirtyDating, FetishPartner und Grannyhunter. Kostenlose Anmeldung, 18+.",
  headline: "Casual Dating Vergleich für Deutschland & Österreich",
  intro:
    "Diese deutschsprachige Übersicht richtet sich an Erwachsene aus Deutschland und Österreich, die Casual Dating ohne langes Formular vergleichen möchten. Fremdgehen69 steht an erster Stelle, weil die Seite auf diskrete, deutschsprachige Kontakte ausgelegt ist. Danach folgen direktere Casual-Angebote und zwei Nischen für Fetisch und Senioren. Die Registrierung findet auf der jeweiligen Plattform statt, nicht auf DateFinder.",
  offersHeading: "Sieben Angebote für den DACH-Vergleich",
  offersIntro:
    "Jede Karte nennt, wofür das Angebot am besten passt. Die Besuch-Buttons öffnen die externe Seite über einen getrackten /go/-Link mit country=de.",
  offerSlugs: [
    "fremdgehen69",
    "fuckfinder",
    "realsexclub",
    "singleflirt",
    "dirtydating",
    "fetishpartner",
    "grannyhunter",
  ],
  offers: [
    {
      slug: "fremdgehen69",
      bestFor: "Diskretes, deutschsprachiges Casual Dating",
      features: [
        "Deutschsprachige Oberfläche für den lokalen Einstieg",
        "Ausgelegt auf private Kontakte ohne langes Profiltheater",
        "Kostenlose Anmeldung für Erwachsene ab 18",
      ],
    },
    {
      slug: "fuckfinder",
      bestFor: "Schneller Casual-Überblick ohne Umwege",
      features: [
        "Direkte Casual-Struktur",
        "Kurzer Weg von der Startseite zu den Profilen",
        "Kostenlose Registrierung auf der externen Seite",
      ],
    },
    {
      slug: "realsexclub",
      bestFor: "Offenes Adult-Dating mit klarer Struktur",
      features: [
        "Übersichtliche Casual-Dating-Ansicht",
        "Gut nutzbar auf dem Smartphone",
        "Schnelle E-Mail-Anmeldung",
      ],
    },
    {
      slug: "singleflirt",
      bestFor: "Flirt und Chat, bevor es ernster wird",
      features: [
        "Gespräch zuerst, Treffen später",
        "Leichter Einstieg nach dem Klick",
        "Kostenlos starten, 18+",
      ],
    },
    {
      slug: "dirtydating",
      bestFor: "Direkteres, frecheres Casual Dating",
      features: [
        "Klare Casual-Ansprache",
        "Chat und Stöbern ohne langen Fragebogen",
        "Schnelle Anmeldung per E-Mail",
      ],
    },
    {
      slug: "fetishpartner",
      bestFor: "Fetisch und alternative Vorlieben",
      features: [
        "Interessenbasiertes Matching",
        "Private Profile auf der Plattform",
        "Kostenlose Registrierung für Erwachsene",
      ],
    },
    {
      slug: "grannyhunter",
      bestFor: "Senioren-Dating und ältere Singles",
      features: [
        "Altersbezogene Suche",
        "Einfache Navigation",
        "Kostenloser Einstieg, 18+",
      ],
    },
  ],
  faqs: [
    {
      question: "Welches Angebot steht im DACH-Vergleich an erster Stelle?",
      answer:
        "Fremdgehen69 ist das Featured-Angebot für Deutschland und Österreich, weil es auf diskretes, deutschsprachiges Casual Dating ausgelegt ist.",
    },
    {
      question: "Ist Fremdgehen69 kostenlos?",
      answer:
        "Ja. Fremdgehen69 ist als Angebot mit kostenloser Anmeldung gelistet. Zusätzliche Funktionen, falls vorhanden, liegen auf der externen Plattform. Nur für Erwachsene ab 18.",
    },
    {
      question: "Brauche ich ein Konto bei DateFinder?",
      answer:
        "Nein. DateFinder vergleicht nur Angebote. Profile, Nachrichten und Zahlungen bleiben auf der jeweiligen Dating-Seite.",
    },
    {
      question: "Gibt es auch englische Länderseiten?",
      answer:
        "Ja. Die englischen Seiten für Deutschland und Österreich bleiben unter /germany und /austria erreichbar.",
    },
  ],
};

export const deReviews: DeReviewData[] = [
  {
    slug: "de/fremdgehen69-erfahrungen",
    offerId: "fremdgehen69",
    name: "Fremdgehen69",
    title: "Fremdgehen69 Erfahrungen (2026): Kostenlos anmelden, Ablauf & Fazit",
    description:
      "Fremdgehen69 Erfahrungen für Deutschland und Österreich: kostenlose Anmeldung, diskretes Casual Dating, Vorteile, Nachteile und FAQ. 18+.",
    headline: "Fremdgehen69 Erfahrungen: kostenlos starten und diskret vergleichen",
    intro:
      "Wer nach Fremdgehen69 Erfahrungen oder Fremdgehen69 kostenlos sucht, möchte meist wissen, ob der Einstieg ohne Bezahlschranke klappt und ob die Seite wirklich diskret wirkt. DateFinder fasst das Angebot für Deutschland und Österreich zusammen: deutschsprachiger Fokus, private Casual-Kontakte und eine kostenlose Registrierung auf der externen Plattform.",
    verdict:
      "Fremdgehen69 bleibt der sinnvollste erste Schritt für deutschsprachige Erwachsene, die diskretes Casual Dating suchen. Die kostenlose Anmeldung senkt die Einstiegshürde. Wer lieber einen schnelleren, offeneren Casual-Überblick will, sollte FuckFinder daneben vergleichen.",
    bestFor: [
      "Erwachsene in Deutschland oder Österreich, die auf Deutsch stöbern möchten",
      "Personen, die Diskretion wichtiger finden als eine laute Casual-Optik",
      "Mobile Nutzerinnen und Nutzer, die schnell per E-Mail starten wollen",
    ],
    notIdealFor: [
      "Wer eine englischsprachige Community braucht",
      "Wer ein klassisches Beziehungsportal sucht",
    ],
    pros: [
      "Kostenlose Anmeldung mit kurzem E-Mail-Start",
      "Deutschsprachiger Fokus für DE und AT",
      "Diskrete Positionierung statt öffentlichem Social-Profil",
      "Featured-Angebot auf den Länderseiten und im DACH-Vergleich",
    ],
    cons: [
      "Weniger passend, wenn Englisch die Hauptsprache sein soll",
      "Profile, Chat und mögliche Extras liegen auf Fremdgehen69, nicht auf DateFinder",
      "Moderation und Verfügbarkeit steuert die Plattform selbst",
    ],
    englishReviewHref: "/fremdgehen69-review",
    relatedHrefs: [
      { href: "/de", label: "DACH-Vergleich" },
      { href: "/germany", label: "Germany adult dating" },
      { href: "/austria", label: "Austria adult dating" },
      { href: "/fremdgehen69-vs-fuckfinder", label: "Fremdgehen69 vs FuckFinder" },
      { href: "/fremdgehen69-alternatives", label: "Fremdgehen69 Alternativen" },
      { href: "/de/fuckfinder-erfahrungen", label: "FuckFinder Erfahrungen" },
    ],
    faqs: [
      {
        question: "Ist Fremdgehen69 kostenlos?",
        answer:
          "Ja. Sie können mit einer kostenlosen Anmeldung und einer schnellen E-Mail-Registrierung starten. Ob später kostenpflichtige Extras erscheinen, entscheidet Fremdgehen69. Nur ab 18.",
      },
      {
        question: "Für welche Länder gelten diese Fremdgehen69 Erfahrungen?",
        answer:
          "Diese Seite ist für Deutschland und Österreich geschrieben. DateFinder führt Fremdgehen69 dort als Featured-Angebot.",
      },
      {
        question: "Was sagen die Erfahrungen zum Ablauf?",
        answer:
          "Der Einstieg ist bewusst kurz gehalten: externe Seite öffnen, kostenlos registrieren, Profile ansehen. DateFinder speichert keine Nachrichten.",
      },
      {
        question: "Gibt es eine englische Bewertung?",
        answer:
          "Ja. Die englische Review-Seite liegt unter /fremdgehen69-review und ist per hreflang mit dieser Seite verknüpft.",
      },
    ],
  },
  {
    slug: "de/fuckfinder-erfahrungen",
    offerId: "fuckfinder",
    name: "FuckFinder",
    title: "FuckFinder Erfahrungen (2026): Casual Dating, Anmeldung & Fazit",
    description:
      "FuckFinder Erfahrungen für Deutschland: schneller Casual-Einstieg, kostenlose Anmeldung, Vorteile, Nachteile und FAQ. 18+.",
    headline: "FuckFinder Erfahrungen: direkter Casual-Einstieg für Deutschland",
    intro:
      "FuckFinder Erfahrungen drehen sich in Deutschland vor allem um Tempo. Viele Besucherinnen und Besucher wollen ohne langes Onboarding zu Profilen kommen. DateFinder listet FuckFinder auf der deutschen Länderseite als zweite Option hinter Fremdgehen69: weniger diskret, dafür geradliniger im Casual-Überblick.",
    verdict:
      "FuckFinder passt, wenn Sie einen schnellen Casual-Browse wollen und keine deutschsprachige Diskretionsseite brauchen. Die Anmeldung ist kostenlos. Wer zuerst Privatsphäre und deutsche Ansprache sucht, bleibt bei Fremdgehen69.",
    bestFor: [
      "Erwachsene in Deutschland, die schnell Casual-Profile sehen möchten",
      "Personen, denen eine direkte Ansprache wichtiger ist als Diskretion",
      "Nutzerinnen und Nutzer, die kostenlos per E-Mail starten wollen",
    ],
    notIdealFor: [
      "Wer zuerst ein deutschsprachiges Diskretionsangebot sucht",
      "Wer eine Nischen-Community wie Fetisch oder Senioren-Dating möchte",
    ],
    pros: [
      "Kostenlose Registrierung mit kurzem Weg zu den Profilen",
      "Klare Casual-Struktur, leicht auf dem Smartphone",
      "Sinnvolle Alternative neben Fremdgehen69",
      "Auch für nordische Länderseiten relevant",
    ],
    cons: [
      "Weniger privat im Ton als Fremdgehen69",
      "Nicht das Featured-Angebot auf der Deutschland-Seite",
      "Konto und mögliche Extras liegen auf FuckFinder",
    ],
    englishReviewHref: "/fuckfinder-review",
    relatedHrefs: [
      { href: "/de", label: "DACH-Vergleich" },
      { href: "/germany", label: "Germany adult dating" },
      { href: "/fremdgehen69-vs-fuckfinder", label: "Fremdgehen69 vs FuckFinder" },
      { href: "/fuckfinder-alternatives", label: "FuckFinder Alternativen" },
      { href: "/de/fremdgehen69-erfahrungen", label: "Fremdgehen69 Erfahrungen" },
    ],
    faqs: [
      {
        question: "Ist FuckFinder kostenlos?",
        answer:
          "FuckFinder ist als Angebot mit kostenloser Anmeldung gelistet. Der Start läuft über eine schnelle E-Mail-Registrierung auf der externen Seite. Nur ab 18.",
      },
      {
        question: "Für wen sind diese FuckFinder Erfahrungen gedacht?",
        answer:
          "Diese deutsche Seite richtet sich an Erwachsene in Deutschland, die einen direkten Casual-Überblick suchen.",
      },
      {
        question: "Warum steht FuckFinder nicht an erster Stelle?",
        answer:
          "Auf der Deutschland-Seite und im DACH-Vergleich führt DateFinder Fremdgehen69, weil Diskretion und deutsche Ansprache dort im Vordergrund stehen.",
      },
      {
        question: "Wo finde ich die englische Bewertung?",
        answer:
          "Die englische Review-Seite liegt unter /fuckfinder-review.",
      },
    ],
  },
  {
    slug: "de/fetishpartner-erfahrungen",
    offerId: "fetishpartner",
    name: "FetishPartner",
    title: "FetishPartner Erfahrungen (2026): Fetisch-Dating, Anmeldung & Fazit",
    description:
      "FetishPartner Erfahrungen für Deutschland: interessenbasiertes Fetisch-Dating, kostenlose Anmeldung, Vorteile, Nachteile und FAQ. 18+.",
    headline: "FetishPartner Erfahrungen: Fetisch-Dating mit klarem Nischenfokus",
    intro:
      "FetishPartner Erfahrungen sind vor allem für Erwachsene interessant, denen allgemeines Casual Dating zu unspezifisch ist. DateFinder führt das Angebot in Deutschland als Nischenoption: interessenbasiertes Matching, private Profile und eine kostenlose Anmeldung auf der externen Plattform.",
    verdict:
      "FetishPartner ist die passende Wahl, wenn Fetisch und alternative Vorlieben der eigentliche Suchgrund sind. Für allgemeines Casual Dating in Deutschland bleiben Fremdgehen69 und FuckFinder die breiteren Einstiege.",
    bestFor: [
      "Aufgeschlossene Erwachsene in Deutschland mit konkreten Vorlieben",
      "Personen, die interessenbasiertes Matching statt eines allgemeinen Katalogs wollen",
      "Nutzerinnen und Nutzer, die zuerst kostenlos starten möchten",
    ],
    notIdealFor: [
      "Wer nur ein allgemeines Casual-Dating-Layout sucht",
      "Wer außerhalb des deutschen Marktes stöbert, den DateFinder hier abdeckt",
    ],
    pros: [
      "Kostenlose Anmeldung mit kurzem E-Mail-Start",
      "Klarer Fetisch- und Lifestyle-Fokus",
      "Private Profile auf der Plattform",
      "Als Nischenangebot auf der Deutschland-Seite gelistet",
    ],
    cons: [
      "Enger als allgemeine Casual-Seiten",
      "Diese Erfahrungen sind für Deutschland geschrieben",
      "Matching und mögliche Extras steuert FetishPartner selbst",
    ],
    englishReviewHref: "/fetishpartner-review",
    relatedHrefs: [
      { href: "/de", label: "DACH-Vergleich" },
      { href: "/germany", label: "Germany adult dating" },
      { href: "/fremdgehen69-alternatives", label: "Fremdgehen69 Alternativen" },
      { href: "/de/fremdgehen69-erfahrungen", label: "Fremdgehen69 Erfahrungen" },
    ],
    faqs: [
      {
        question: "Ist FetishPartner kostenlos?",
        answer:
          "Ja. FetishPartner ist mit kostenloser Anmeldung gelistet. Der Start erfolgt per E-Mail auf der externen Seite. Nur ab 18.",
      },
      {
        question: "Für wen sind diese FetishPartner Erfahrungen gedacht?",
        answer:
          "Für Erwachsene in Deutschland, die Fetisch-Dating und interessenbasiertes Matching suchen.",
      },
      {
        question: "Ist FetishPartner eine allgemeine Dating-Seite?",
        answer:
          "Nein. DateFinder führt FetishPartner als Nischenangebot für alternative Vorlieben, nicht als Mainstream-Casual-Seite.",
      },
      {
        question: "Wo liegt die englische Bewertung?",
        answer:
          "Die englische Review-Seite liegt unter /fetishpartner-review.",
      },
    ],
  },
];

export const deReviewSlugs = deReviews.map((review) => review.slug);

export function getDeReview(slug: string): DeReviewData | undefined {
  return deReviews.find((review) => review.slug === slug);
}

export function requireDeReview(slug: string): DeReviewData {
  const review = getDeReview(slug);
  if (!review) {
    throw new Error(`Unknown German review: ${slug}`);
  }
  return review;
}
