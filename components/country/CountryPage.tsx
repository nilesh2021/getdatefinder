import Image from "next/image";
import Link from "next/link";
import type { CountryPageData } from "@/lib/countries/types";
import { getOfferById, toPublicOffer } from "@/lib/offers";
import { goHref } from "@/lib/tracking";
import { Container } from "@/components/Container";
import { Header } from "@/components/Header";
import { OfferLogo } from "@/components/OfferLogo";
import { CheckIcon, ExternalLinkIcon, ShieldIcon } from "@/components/Icons";
import { ExploreLinks } from "@/components/ExploreLinks";
import { ReviewLink } from "@/components/ReviewLink";
import { MobileStickyCta } from "@/components/MobileStickyCta";
import { SiteFooter } from "@/components/SiteFooter";

type CountryPageProps = {
  data: CountryPageData;
};

function OfferCta({
  slug,
  country,
  placement,
  label,
  large = false,
}: {
  slug: string;
  country: string;
  placement: string;
  label: string;
  large?: boolean;
}) {
  return (
    <a
      href={goHref(slug, country, placement)}
      data-offer={slug}
      data-country={country}
      data-placement={placement}
      target="_blank"
      rel="noopener noreferrer nofollow sponsored"
      className={
        large
          ? "btn-clay-lg animate-cta-glow inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-bold transition-transform hover:-translate-y-0.5 hover:btn-clay-hover sm:text-lg"
          : "btn-clay inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-transform hover:-translate-y-px hover:btn-clay-hover"
      }
    >
      {label}
      <ExternalLinkIcon className="h-4 w-4 shrink-0" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function CountryPage({ data }: CountryPageProps) {
  const country = data.slug;
  const featuredSlug = data.offerSlugs[0];
  const featuredOffer = featuredSlug ? getOfferById(featuredSlug) : undefined;
  const featuredPublic = featuredOffer ? toPublicOffer(featuredOffer) : null;

  const resolvedOffers = data.offers
    .map((copy) => {
      const offer = getOfferById(copy.slug);
      if (!offer) return null;
      return { copy, offer: toPublicOffer(offer) };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const resolvedNiches = (data.nicheOffers ?? [])
    .map((niche) => {
      const offer = getOfferById(niche.slug);
      if (!offer) return null;
      return { ...niche, offer: toPublicOffer(offer) };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faqs.map((faq) => ({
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
        ctaHref={
          featuredOffer ? goHref(featuredOffer.id, country, "header") : undefined
        }
      />

      <main id="main" className="flex-1 pb-24 sm:pb-16">
        {/* Hero */}
        <section
          id="country-hero"
          aria-labelledby="country-hero-heading"
          className="relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-ad-panel" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-hero-glow" />
          <Container>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-400/35 bg-brand-500/10 px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-brand-700">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-400" />
              {data.name} · 18+ only
            </p>
            <h1
              id="country-hero-heading"
              className="mt-6 max-w-3xl font-display text-[2.4rem] font-medium leading-[1.02] text-ink-900 sm:text-5xl lg:text-[3.4rem]"
            >
              {data.headline}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-ink-600 sm:text-lg sm:leading-8">
              {data.intro}
            </p>
            {featuredOffer ? (
              <div className="mt-8">
                <OfferCta
                  slug={featuredOffer.id}
                  country={country}
                  placement="hero"
                  label={`Start with ${featuredOffer.name}`}
                  large
                />
              </div>
            ) : null}
            <p className="mt-5 flex items-center gap-2 text-sm text-ink-500">
              <ShieldIcon className="h-4 w-4 shrink-0 text-brand-700" />
              External dating sites open in a new tab.
            </p>
            {country === "germany" || country === "austria" ? (
              <p className="mt-4 text-sm">
                <Link
                  href="/de"
                  className="font-semibold text-brand-700 underline-offset-2 hover:underline"
                >
                  Deutsch (DE/AT)
                </Link>
              </p>
            ) : null}
          </Container>
        </section>

        {/* Offer cards */}
        <section aria-labelledby="country-offers-heading" className="py-12 sm:py-16">
          <Container>
            <h2
              id="country-offers-heading"
              className="font-display text-3xl font-medium text-ink-900 sm:text-4xl"
            >
              {data.offersHeading ?? `Offers for ${data.name}`}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-ink-600">
              {data.offersIntro ??
                "Each card summarises what the platform is best for. Visit buttons open the live site through a tracked affiliate link. Use Read full review when a DateFinder review is available."}
            </p>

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
                          Featured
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
                      <p className="mt-3 text-sm font-medium text-brand-700">Best for: {copy.bestFor}</p>
                      <ul className="mt-4 space-y-2.5" aria-label={`${offer.name} features`}>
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
                        <OfferCta
                          slug={offer.id}
                          country={country}
                          placement="card"
                          label={`Visit ${offer.name}`}
                        />
                        <ReviewLink offerId={offer.id} />
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* Comparison table */}
        <section aria-labelledby="country-compare-heading" className="bg-surface-raised/60 py-12 sm:py-16">
          <Container>
            <h2
              id="country-compare-heading"
              className="font-display text-3xl font-medium text-ink-900 sm:text-4xl"
            >
              {data.compareHeading ?? "Quick comparison"}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-ink-600">
              {data.compareIntro ??
                "Scan focus, pace and vibe, then open the platform from the row button."}
            </p>

            {/* Mobile: stacked comparison cards */}
            <ul className="mt-8 grid grid-cols-1 gap-4 sm:hidden">
              {resolvedOffers.map(({ copy, offer }) => (
                <li
                  key={offer.id}
                  className="rounded-2xl border border-hairline bg-surface px-5 py-5"
                >
                  <p className="font-display text-xl font-medium text-ink-900">{offer.name}</p>
                  <dl className="mt-4 space-y-2 text-sm text-ink-700">
                    <div className="flex justify-between gap-3">
                      <dt className="font-semibold text-brand-700">Focus</dt>
                      <dd className="text-right">{copy.comparison.focus}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="font-semibold text-brand-700">Pace</dt>
                      <dd className="text-right">{copy.comparison.pace}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="font-semibold text-brand-700">Vibe</dt>
                      <dd className="text-right">{copy.comparison.vibe}</dd>
                    </div>
                  </dl>
                  <a
                    href={goHref(offer.id, country, "table")}
                    data-offer={offer.id}
                    data-country={country}
                    data-placement="table"
                    target="_blank"
                    rel="noopener noreferrer nofollow sponsored"
                    className="btn-clay mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-3 text-sm font-bold hover:btn-clay-hover"
                  >
                    Open
                    <ExternalLinkIcon className="h-3.5 w-3.5" />
                    <span className="sr-only"> {offer.name}</span>
                  </a>
                </li>
              ))}
            </ul>

            {/* sm+: comparison table */}
            <div className="relative mt-8 hidden overflow-x-auto sm:block">
              <table className="min-w-[36rem] w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-400/20 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-brand-700">
                    <th className="py-3 pr-4 font-bold">Offer</th>
                    <th className="py-3 pr-4 font-bold">Focus</th>
                    <th className="py-3 pr-4 font-bold">Pace</th>
                    <th className="py-3 pr-4 font-bold">Vibe</th>
                    <th className="py-3 font-bold">Visit</th>
                  </tr>
                </thead>
                <tbody>
                  {resolvedOffers.map(({ copy, offer }) => (
                    <tr key={offer.id} className="border-b border-brand-400/15 text-ink-800">
                      <td className="py-4 pr-4 font-semibold text-ink-900">{offer.name}</td>
                      <td className="py-4 pr-4">{copy.comparison.focus}</td>
                      <td className="py-4 pr-4">{copy.comparison.pace}</td>
                      <td className="py-4 pr-4">{copy.comparison.vibe}</td>
                      <td className="py-4">
                        <a
                          href={goHref(offer.id, country, "table")}
                          data-offer={offer.id}
                          data-country={country}
                          data-placement="table"
                          target="_blank"
                          rel="noopener noreferrer nofollow sponsored"
                          className="btn-clay inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold whitespace-nowrap hover:btn-clay-hover"
                        >
                          Open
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

        {/* FAQ */}
        <section aria-labelledby="country-faq-heading" className="py-12 sm:py-16">
          <Container>
            <h2
              id="country-faq-heading"
              className="font-display text-3xl font-medium text-ink-900 sm:text-4xl"
            >
              {data.faqHeading ?? `Questions about ${data.name} offers`}
            </h2>
            <dl className="mx-auto mt-8 max-w-3xl space-y-4">
              {data.faqs.map((faq) => (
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

        {/* Bottom CTA */}
        {featuredOffer ? (
          <section aria-labelledby="country-bottom-cta" className="pb-12 sm:pb-16">
            <Container>
              <div className="relative overflow-hidden rounded-[2rem] border border-hairline bg-cta-glow px-6 py-14 text-center sm:px-12">
                <h2
                  id="country-bottom-cta"
                  className="font-display text-3xl font-medium text-ink-900 sm:text-4xl"
                >
                  {data.bottomCtaHeading ?? `Ready to try ${featuredOffer.name}?`}
                </h2>
                <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-ink-600">
                  Open the featured offer for {data.name}, or jump back to any card above to compare
                  first.
                </p>
                <div className="mt-8 flex justify-center">
                  <OfferCta
                    slug={featuredOffer.id}
                    country={country}
                    placement="bottom"
                    label={`Visit ${featuredOffer.name}`}
                    large
                  />
                </div>
              </div>
            </Container>
          </section>
        ) : null}

        {resolvedNiches.length > 0 ? (
          <section aria-labelledby="country-niches-heading" className="border-t border-brand-400/15 py-10">
            <Container>
              <h2 id="country-niches-heading" className="font-display text-xl font-medium text-ink-900">
                {data.nicheHeading ?? "Other niches"}
              </h2>
              <p className="mt-1 text-sm text-ink-600">
                {data.nicheIntro ?? "Compare niche platforms for this market, then open the one that fits."}
              </p>
              <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                {resolvedNiches.map((niche) => (
                  <li
                    key={niche.slug}
                    className={`rounded-2xl border bg-white px-5 py-5 shadow-sm ${
                      niche.highlight
                        ? "border-brand-500/45 ring-1 ring-brand-400/30"
                        : "border-brand-400/20"
                    }`}
                  >
                    {niche.highlight ? (
                      <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-brand-700">
                        Top niche pick
                      </p>
                    ) : null}
                    <p className="mt-1 font-display text-lg font-medium text-ink-900">{niche.offer.name}</p>
                    <p className="mt-2 text-sm leading-6 text-ink-600">{niche.blurb}</p>
                    <a
                      href={goHref(niche.offer.id, country, "niche")}
                      data-offer={niche.offer.id}
                      data-country={country}
                      data-placement="niche"
                      target="_blank"
                      rel="noopener noreferrer nofollow sponsored"
                      className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-brand-500/35 bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 shadow-sm transition-colors hover:border-brand-500/60 hover:bg-brand-50"
                    >
                      Visit {niche.offer.name}
                      <ExternalLinkIcon className="h-4 w-4" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    <ReviewLink offerId={niche.offer.id} className="items-start justify-start" />
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        ) : null}

        <section aria-labelledby="country-related-heading" className="border-t border-brand-400/15 py-10">
          <Container>
            <h2 id="country-related-heading" className="font-display text-xl font-medium text-ink-900">
              More DateFinder pages
            </h2>
            <ExploreLinks currentSlug={country} className="mt-3" />
          </Container>
        </section>
      </main>

      <SiteFooter />
      {featuredOffer ? (
        <MobileStickyCta
          offerId={featuredOffer.id}
          offerName={featuredOffer.name}
          country={country}
          heroId="country-hero"
        />
      ) : null}
    </>
  );
}
