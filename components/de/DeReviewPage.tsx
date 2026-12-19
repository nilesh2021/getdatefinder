import Link from "next/link";
import type { DeReviewData } from "@/lib/de";
import { getOfferById, toPublicOffer } from "@/lib/offers";
import { goHref } from "@/lib/tracking";
import { Header } from "@/components/Header";
import { SiteFooter } from "@/components/SiteFooter";
import { Container } from "@/components/Container";
import { CheckIcon, ExternalLinkIcon, ShieldIcon } from "@/components/Icons";
import { MobileStickyCta } from "@/components/MobileStickyCta";

type DeReviewPageProps = {
  review: DeReviewData;
};

function DeReviewCta({
  offerId,
  name,
  placement,
  large = false,
}: {
  offerId: string;
  name: string;
  placement: "de_hero" | "de_card" | "header";
  large?: boolean;
}) {
  return (
    <a
      href={goHref(offerId, "de", placement)}
      data-offer={offerId}
      data-country="de"
      data-placement={placement}
      target="_blank"
      rel="noopener noreferrer nofollow sponsored"
      className={
        large
          ? "btn-clay-lg animate-cta-glow inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-bold transition-transform hover:-translate-y-0.5 hover:btn-clay-hover sm:w-auto sm:text-lg"
          : "btn-clay inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold hover:btn-clay-hover"
      }
    >
      {name} besuchen
      <ExternalLinkIcon className="h-4 w-4 shrink-0" />
      <span className="sr-only"> (öffnet in einem neuen Tab)</span>
    </a>
  );
}

export function DeReviewPage({ review }: DeReviewPageProps) {
  const offer = getOfferById(review.offerId);
  const publicOffer = offer ? toPublicOffer(offer) : null;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "de-DE",
    mainEntity: review.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header
        featured={publicOffer}
        ctaHref={offer ? goHref(offer.id, "de", "header") : undefined}
      />
      <main id="main" className="flex-1 pb-24 sm:pb-8">
        <section
          id="de-review-hero"
          className="relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-ad-panel" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-hero-glow" />
          <Container>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-400/35 bg-brand-500/10 px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-brand-700">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-400" />
              {review.name} Erfahrungen · 18+
            </p>
            <h1 className="mt-6 max-w-3xl font-display text-[2.3rem] font-medium leading-[1.05] text-ink-900 sm:text-5xl">
              {review.headline}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-ink-600 sm:text-lg sm:leading-8">
              {review.intro}
            </p>
            <div className="mt-8 rounded-[1.5rem] border border-brand-400/25 bg-white px-5 py-5 shadow-sm sm:px-6">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-brand-700">
                Kurzfazit
              </p>
              <p className="mt-3 text-base leading-7 text-ink-800">{review.verdict}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {["Kostenlose Anmeldung", "Schnelle E-Mail-Registrierung", "Nur 18+"].map((cue) => (
                  <li
                    key={cue}
                    className="rounded-full border border-brand-400/20 bg-brand-500/10 px-3 py-1 text-xs font-medium text-ink-800"
                  >
                    {cue}
                  </li>
                ))}
              </ul>
              {offer ? (
                <div className="mt-5">
                  <DeReviewCta offerId={offer.id} name={offer.name} placement="de_hero" large />
                </div>
              ) : null}
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm text-ink-500">
              <ShieldIcon className="h-4 w-4 shrink-0 text-brand-700" />
              Externe Dating-Seiten öffnen in einem neuen Tab. Die Anmeldung findet auf der Plattform statt.
            </p>
            <p className="mt-4 text-sm">
              <Link
                href={review.englishReviewHref}
                className="font-semibold text-brand-700 underline-offset-2 hover:underline"
              >
                English {review.name} review
              </Link>
            </p>
          </Container>
        </section>

        <section className="py-12 sm:py-16">
          <Container>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-[1.35rem] border border-hairline bg-surface px-5 py-6 shadow-card sm:px-6">
                <h2 className="font-display text-2xl font-medium text-ink-900">Vorteile</h2>
                <ul className="mt-4 space-y-2.5">
                  {review.pros.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ink-700">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-brand-400/30 text-brand-700">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[1.35rem] border border-hairline bg-surface px-5 py-6 shadow-card sm:px-6">
                <h2 className="font-display text-2xl font-medium text-ink-900">Nachteile</h2>
                <ul className="mt-4 space-y-2.5">
                  {review.cons.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-ink-700">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-surface-raised/60 py-12 sm:py-16">
          <Container>
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h2 className="font-display text-2xl font-medium text-ink-900">Für wen es passt</h2>
                <ul className="mt-4 space-y-2 text-sm leading-7 text-ink-700">
                  {review.bestFor.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-display text-2xl font-medium text-ink-900">Wann eine andere Seite sinnvoller ist</h2>
                <ul className="mt-4 space-y-2 text-sm leading-7 text-ink-700">
                  {review.notIdealFor.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        <section className="py-12 sm:py-16">
          <Container>
            <h2 className="font-display text-2xl font-medium text-ink-900">Weiterführende Seiten</h2>
            <ul className="mt-5 flex flex-wrap gap-3">
              {review.relatedHrefs.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex rounded-full border border-brand-500/35 bg-white px-4 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section className="py-12 sm:py-16">
          <Container>
            <h2 className="font-display text-3xl font-medium text-ink-900">
              Fragen zu {review.name}
            </h2>
            <dl className="mx-auto mt-8 max-w-3xl space-y-4">
              {review.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-hairline bg-surface px-5 py-5 sm:px-6"
                >
                  <dt className="font-display text-lg font-medium text-ink-900">{faq.question}</dt>
                  <dd className="mt-2 text-sm leading-7 text-ink-600 sm:text-base">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>

        {offer ? (
          <section className="pb-12 sm:pb-16">
            <Container>
              <div className="relative overflow-hidden rounded-[2rem] border border-hairline bg-cta-glow px-6 py-14 text-center sm:px-12">
                <h2 className="font-display text-3xl font-medium text-ink-900 sm:text-4xl">
                  {offer.name} kostenlos testen?
                </h2>
                <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-ink-600">
                  Kostenlose Anmeldung, schnelle E-Mail-Registrierung, nur 18+. Das Konto entsteht auf {offer.name}, nicht auf DateFinder.
                </p>
                <div className="mt-8 flex justify-center">
                  <DeReviewCta offerId={offer.id} name={offer.name} placement="de_card" large />
                </div>
              </div>
            </Container>
          </section>
        ) : null}
      </main>
      <SiteFooter />
      {offer ? (
        <MobileStickyCta
          offerId={offer.id}
          offerName={offer.name}
          country="de"
          heroId="de-review-hero"
          visitLabel="Besuchen"
          subtitle="Kostenlos · 18+"
          dismissLabel="Leiste schließen"
        />
      ) : null}
    </>
  );
}
