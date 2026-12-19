import Image from "next/image";
import Link from "next/link";
import { deHub } from "@/lib/de";
import { getOfferById, toPublicOffer } from "@/lib/offers";
import { goHref } from "@/lib/tracking";
import { Header } from "@/components/Header";
import { SiteFooter } from "@/components/SiteFooter";
import { Container } from "@/components/Container";
import { OfferLogo } from "@/components/OfferLogo";
import { CheckIcon, ExternalLinkIcon, ShieldIcon } from "@/components/Icons";
import { MobileStickyCta } from "@/components/MobileStickyCta";

const COUNTRY = "de";

function DeCta({
  slug,
  placement,
  label,
  large = false,
}: {
  slug: string;
  placement: "de_hero" | "de_card" | "header";
  label: string;
  large?: boolean;
}) {
  return (
    <a
      href={goHref(slug, COUNTRY, placement)}
      data-offer={slug}
      data-country={COUNTRY}
      data-placement={placement}
      target="_blank"
      rel="noopener noreferrer nofollow sponsored"
      className={
        large
          ? "btn-clay-lg animate-cta-glow inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-bold transition-transform hover:-translate-y-0.5 hover:btn-clay-hover sm:text-lg"
          : "btn-clay inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold hover:btn-clay-hover"
      }
    >
      {label}
      <ExternalLinkIcon className="h-4 w-4 shrink-0" />
      <span className="sr-only"> (öffnet in einem neuen Tab)</span>
    </a>
  );
}

function reviewHref(slug: string) {
  if (slug === "fremdgehen69") return "/de/fremdgehen69-erfahrungen";
  if (slug === "fuckfinder") return "/de/fuckfinder-erfahrungen";
  if (slug === "fetishpartner") return "/de/fetishpartner-erfahrungen";
  return `/${slug}-review`;
}

export function DeHubPage() {
  const featuredSlug = deHub.offerSlugs[0];
  const featuredOffer = featuredSlug ? getOfferById(featuredSlug) : undefined;
  const featuredPublic = featuredOffer ? toPublicOffer(featuredOffer) : null;

  const resolvedOffers = deHub.offers
    .map((copy) => {
      const offer = getOfferById(copy.slug);
      if (!offer) return null;
      return { copy, offer: toPublicOffer(offer) };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "de-DE",
    mainEntity: deHub.faqs.map((faq) => ({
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
        featured={featuredPublic}
        ctaHref={featuredOffer ? goHref(featuredOffer.id, COUNTRY, "header") : undefined}
      />
      <main id="main" className="flex-1 pb-24 sm:pb-16">
        <section
          id="de-hero"
          className="relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-ad-panel" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-hero-glow" />
          <Container>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-400/35 bg-brand-500/10 px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-brand-700">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-400" />
              Deutschland & Österreich · 18+
            </p>
            <h1 className="mt-6 max-w-3xl font-display text-[2.4rem] font-medium leading-[1.02] text-ink-900 sm:text-5xl lg:text-[3.4rem]">
              {deHub.headline}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-ink-600 sm:text-lg sm:leading-8">
              {deHub.intro}
            </p>
            {featuredOffer ? (
              <div className="mt-8">
                <DeCta
                  slug={featuredOffer.id}
                  placement="de_hero"
                  label={`Mit ${featuredOffer.name} starten`}
                  large
                />
              </div>
            ) : null}
            <p className="mt-5 flex items-center gap-2 text-sm text-ink-500">
              <ShieldIcon className="h-4 w-4 shrink-0 text-brand-700" />
              Externe Dating-Seiten öffnen in einem neuen Tab.
            </p>
            <p className="mt-4 text-sm">
              <Link href="/germany" className="font-semibold text-brand-700 underline-offset-2 hover:underline">
                English Germany page
              </Link>
              {" · "}
              <Link href="/austria" className="font-semibold text-brand-700 underline-offset-2 hover:underline">
                Austria adult dating
              </Link>
            </p>
          </Container>
        </section>

        <section className="py-12 sm:py-16">
          <Container>
            <h2 className="font-display text-3xl font-medium text-ink-900 sm:text-4xl">
              {deHub.offersHeading}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-ink-600">{deHub.offersIntro}</p>
            <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {resolvedOffers.map(({ copy, offer }, index) => (
                <li key={offer.id}>
                  <article className="flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-hairline bg-surface shadow-card">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={offer.image}
                        alt={offer.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 360px, 100vw"
                        className="object-cover"
                      />
                      {index === 0 ? (
                        <span className="absolute top-3.5 left-3.5 rounded-full border border-white/60 bg-brand-600 px-3 py-1 text-[0.65rem] font-bold tracking-[0.14em] text-white uppercase">
                          Empfehlung
                        </span>
                      ) : null}
                    </div>
                    <div className="flex flex-1 flex-col px-5 pt-4 pb-5 sm:px-6 sm:pb-6">
                      <div className="flex items-center gap-3">
                        <OfferLogo offer={offer} size={36} />
                        <h3 className="font-display text-[1.35rem] font-medium text-ink-900">
                          {offer.name}
                        </h3>
                      </div>
                      <p className="mt-3 text-sm font-medium text-brand-700">Am besten für: {copy.bestFor}</p>
                      <ul className="mt-4 space-y-2.5">
                        {copy.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5 text-sm text-ink-700">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-brand-400/30 text-brand-700">
                              <CheckIcon className="h-3 w-3" />
                            </span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto pt-5">
                        <DeCta
                          slug={offer.id}
                          placement="de_card"
                          label={`${offer.name} besuchen`}
                        />
                        <Link
                          href={reviewHref(offer.id)}
                          className="mt-3 inline-flex w-full items-center justify-center text-sm font-semibold text-brand-700 underline-offset-2 hover:underline"
                        >
                          {offer.id === "fremdgehen69" ||
                          offer.id === "fuckfinder" ||
                          offer.id === "fetishpartner"
                            ? `${offer.name} Erfahrungen lesen`
                            : `${offer.name} Review lesen`}
                        </Link>
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section className="bg-surface-raised/60 py-12 sm:py-16">
          <Container>
            <h2 className="font-display text-3xl font-medium text-ink-900">Kurzer Vergleich</h2>
            <div className="relative mt-8 overflow-x-auto">
              <table className="min-w-[36rem] w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-400/20 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-brand-700">
                    <th className="py-3 pr-4 font-bold">Angebot</th>
                    <th className="py-3 pr-4 font-bold">Am besten für</th>
                    <th className="py-3 font-bold">Besuchen</th>
                  </tr>
                </thead>
                <tbody>
                  {resolvedOffers.map(({ copy, offer }) => (
                    <tr key={offer.id} className="border-b border-brand-400/15 text-ink-800">
                      <td className="py-4 pr-4 font-semibold text-ink-900">{offer.name}</td>
                      <td className="py-4 pr-4">{copy.bestFor}</td>
                      <td className="py-4">
                        <a
                          href={goHref(offer.id, COUNTRY, "de_card")}
                          data-offer={offer.id}
                          data-country={COUNTRY}
                          data-placement="de_card"
                          target="_blank"
                          rel="noopener noreferrer nofollow sponsored"
                          className="btn-clay inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold whitespace-nowrap hover:btn-clay-hover"
                        >
                          Öffnen
                          <ExternalLinkIcon className="h-3.5 w-3.5" />
                          <span className="sr-only"> {offer.name}</span>
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Container>
        </section>

        <section className="py-12 sm:py-16">
          <Container>
            <h2 className="font-display text-3xl font-medium text-ink-900">Häufige Fragen</h2>
            <dl className="mx-auto mt-8 max-w-3xl space-y-4">
              {deHub.faqs.map((faq) => (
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
      </main>
      <SiteFooter />
      {featuredOffer ? (
        <MobileStickyCta
          offerId={featuredOffer.id}
          offerName={featuredOffer.name}
          country={COUNTRY}
          heroId="de-hero"
          visitLabel="Besuchen"
          subtitle="Kostenlos · 18+"
          dismissLabel="Leiste schließen"
        />
      ) : null}
    </>
  );
}
