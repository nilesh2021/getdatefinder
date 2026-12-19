import Image from "next/image";
import Link from "next/link";
import { getOfferById, toPublicOffer } from "@/lib/offers";
import type { NicheHubData } from "@/lib/niches";
import { getReviewBySlug } from "@/lib/reviews";
import { goHref } from "@/lib/tracking";
import { Header } from "@/components/Header";
import { SiteFooter } from "@/components/SiteFooter";
import { Container } from "@/components/Container";
import { OfferLogo } from "@/components/OfferLogo";
import { CheckIcon, ExternalLinkIcon, ShieldIcon } from "@/components/Icons";
import { ExploreLinks } from "@/components/ExploreLinks";
import { ReviewLink } from "@/components/ReviewLink";
import { MobileStickyCta } from "@/components/MobileStickyCta";

type NicheHubPageProps = {
  data: NicheHubData;
};

export function NicheHubPage({ data }: NicheHubPageProps) {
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

  const relatedReviews = data.relatedReviewSlugs
    .map((slug) => getReviewBySlug(slug))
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
        ctaHref={featuredOffer ? goHref(featuredOffer.id, country, "header") : undefined}
      />
      <main id="main" className="flex-1 pb-24 sm:pb-16">
        <section
          id="niche-hero"
          aria-labelledby="niche-hero-heading"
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
              id="niche-hero-heading"
              className="mt-6 max-w-3xl font-display text-[2.3rem] font-medium leading-[1.05] text-ink-900 sm:text-5xl"
            >
              {data.headline}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-ink-600 sm:text-lg sm:leading-8">
              {data.intro}
            </p>
            {featuredOffer ? (
              <div className="mt-8">
                <a
                  href={goHref(featuredOffer.id, country, "hero")}
                  data-offer={featuredOffer.id}
                  data-country={country}
                  data-placement="hero"
                  target="_blank"
                  rel="noopener noreferrer nofollow sponsored"
                  className="btn-clay-lg animate-cta-glow inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-bold transition-transform hover:-translate-y-0.5 hover:btn-clay-hover sm:text-lg"
                >
                  Start with {featuredOffer.name}
                  <ExternalLinkIcon className="h-4 w-4 shrink-0" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            ) : null}
            <p className="mt-5 flex items-center gap-2 text-sm text-ink-500">
              <ShieldIcon className="h-4 w-4 shrink-0 text-brand-700" />
              External dating sites open in a new tab. Free registration happens on the platform.
            </p>
          </Container>
        </section>

        <section className="py-12 sm:py-16">
          <Container>
            <h2 className="font-display text-3xl font-medium text-ink-900 sm:text-4xl">
              {data.offersHeading}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-ink-600">{data.offersIntro}</p>
            <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {resolvedOffers.map(({ copy, offer }, index) => (
                <li key={offer.id}>
                  <article className="flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-hairline bg-surface shadow-card">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={offer.image}
                        alt={offer.imageAlt}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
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
                      <p className="mt-2 text-sm text-ink-600">Markets: {copy.markets}</p>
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
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {["Free registration", "Quick email signup", "18+ only"].map((cue) => (
                          <li
                            key={cue}
                            className="rounded-full border border-brand-400/20 bg-brand-500/10 px-3 py-1 text-xs font-medium text-ink-800"
                          >
                            {cue}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto pt-5">
                        <a
                          href={goHref(offer.id, country, "card")}
                          data-offer={offer.id}
                          data-country={country}
                          data-placement="card"
                          target="_blank"
                          rel="noopener noreferrer nofollow sponsored"
                          className="btn-clay inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold hover:btn-clay-hover"
                        >
                          Visit {offer.name}
                          <ExternalLinkIcon className="h-4 w-4 shrink-0" />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                        <ReviewLink offerId={offer.id} />
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section className="py-12 sm:py-16">
          <Container>
            <h2 className="font-display text-2xl font-medium text-ink-900">Supported countries</h2>
            <ul className="mt-5 flex flex-wrap gap-3">
              {data.countryLinks.map((link) => (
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
              {data.name} questions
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

        <section className="border-t border-brand-400/15 py-10">
          <Container>
            <h2 className="font-display text-xl font-medium text-ink-900">Related reviews</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {relatedReviews.map((review) => (
                <li key={review.slug}>
                  <Link
                    href={`/${review.slug}`}
                    className="inline-flex rounded-full border border-brand-500/35 bg-white px-4 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50"
                  >
                    {review.name} review
                  </Link>
                </li>
              ))}
            </ul>
            <ExploreLinks currentSlug={country} className="mt-6" />
          </Container>
        </section>
      </main>
      <SiteFooter />
      {featuredOffer ? (
        <MobileStickyCta
          offerId={featuredOffer.id}
          offerName={featuredOffer.name}
          country={country}
          heroId="niche-hero"
        />
      ) : null}
    </>
  );
}
