import Link from "next/link";
import { getOfferById } from "@/lib/offers";
import { offerReviews, reviewHubGroups } from "@/lib/reviews";
import { goHref } from "@/lib/tracking";
import { Header } from "@/components/Header";
import { SiteFooter } from "@/components/SiteFooter";
import { Container } from "@/components/Container";
import { ExternalLinkIcon } from "@/components/Icons";
import { ExploreLinks } from "@/components/ExploreLinks";
import { alternativesHubLinks, vsHubLinks } from "@/lib/intent-links";

function supportedCountries(review: (typeof offerReviews)[number]) {
  const labels = review.countries.map((country) => country.label.replace(" adult dating", ""));
  if (review.extraMarkets?.length) {
    return [...labels, ...review.extraMarkets].join(", ");
  }
  return labels.join(", ");
}

export function ReviewsHub() {
  return (
    <>
      <Header />
      <main id="main" className="flex-1 pb-16">
        <section className="relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-ad-panel" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-hero-glow" />
          <Container>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-400/35 bg-brand-500/10 px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-brand-700">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-400" />
              Offer reviews · 18+ only
            </p>
            <h1 className="mt-6 max-w-3xl font-display text-[2.3rem] font-medium leading-[1.05] text-ink-900 sm:text-5xl">
              DateFinder reviews of SOI dating offers
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-ink-600 sm:text-lg sm:leading-8">
              Read a short review before you register. Each page covers free signup, features, pros
              and cons, and the country pages where DateFinder lists the offer.
            </p>
          </Container>
        </section>

        {reviewHubGroups.map((group) => {
          const reviews = group.slugs
            .map((slug) => offerReviews.find((review) => review.slug === slug))
            .filter((review): review is (typeof offerReviews)[number] => Boolean(review));

          return (
            <section key={group.id} className="py-10 sm:py-14">
              <Container>
                <h2 className="font-display text-3xl font-medium text-ink-900">{group.heading}</h2>
                <p className="mt-3 max-w-2xl text-base leading-7 text-ink-600">{group.intro}</p>
                <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
                  {reviews.map((review) => {
                    const offer = getOfferById(review.offerId);
                    return (
                      <li key={review.slug}>
                        <article className="flex h-full flex-col rounded-[1.35rem] border border-hairline bg-surface px-5 py-6 shadow-card sm:px-6">
                          <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-brand-700">
                            {offer?.category ?? "Dating offer"}
                          </p>
                          <h3 className="mt-2 font-display text-2xl font-medium text-ink-900">
                            {review.name}
                          </h3>
                          <p className="mt-3 text-sm leading-6 text-ink-600">{review.verdict}</p>
                          <p className="mt-3 text-sm text-ink-700">
                            Supported countries: {supportedCountries(review)}
                          </p>
                          <div className="mt-auto flex flex-col gap-3 pt-5 sm:flex-row sm:items-center">
                            <Link
                              href={`/${review.slug}`}
                              className="inline-flex items-center justify-center rounded-full border border-brand-500/35 bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50"
                            >
                              Read review
                            </Link>
                            {offer ? (
                              <a
                                href={goHref(offer.id, "reviews", "card")}
                                data-offer={offer.id}
                                data-country="reviews"
                                data-placement="card"
                                target="_blank"
                                rel="noopener noreferrer nofollow sponsored"
                                className="btn-clay inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold hover:btn-clay-hover"
                              >
                                Visit {offer.name}
                                <ExternalLinkIcon className="h-4 w-4 shrink-0" />
                                <span className="sr-only"> (opens in a new tab)</span>
                              </a>
                            ) : null}
                          </div>
                        </article>
                      </li>
                    );
                  })}
                </ul>
              </Container>
            </section>
          );
        })}

        <section className="py-10 sm:py-14">
          <Container>
            <h2 className="font-display text-3xl font-medium text-ink-900">Head-to-head comparisons</h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-ink-600">
              Open a VS page when you already have two shortlisted offers and want a side-by-side verdict.
            </p>
            <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {vsHubLinks.map((item) => (
                <li key={item.href}>
                  <article className="flex h-full flex-col rounded-[1.35rem] border border-hairline bg-surface px-5 py-6 shadow-card sm:px-6">
                    <h3 className="font-display text-2xl font-medium text-ink-900">{item.label}</h3>
                    <p className="mt-3 text-sm leading-6 text-ink-600">{item.blurb}</p>
                    <div className="mt-auto pt-5">
                      <Link
                        href={item.href}
                        className="inline-flex items-center justify-center rounded-full border border-brand-500/35 bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50"
                      >
                        Open comparison
                      </Link>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section className="py-10 sm:py-14">
          <Container>
            <h2 className="font-display text-3xl font-medium text-ink-900">Offer alternatives</h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-ink-600">
              Use these pages when the original offer is close, but you want another approved SOI option for the same markets.
            </p>
            <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {alternativesHubLinks.map((item) => (
                <li key={item.href}>
                  <article className="flex h-full flex-col rounded-[1.35rem] border border-hairline bg-surface px-5 py-6 shadow-card sm:px-6">
                    <h3 className="font-display text-2xl font-medium text-ink-900">{item.label}</h3>
                    <p className="mt-3 text-sm leading-6 text-ink-600">{item.blurb}</p>
                    <div className="mt-auto pt-5">
                      <Link
                        href={item.href}
                        className="inline-flex items-center justify-center rounded-full border border-brand-500/35 bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50"
                      >
                        See alternatives
                      </Link>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section className="border-t border-brand-400/15 py-10">
          <Container>
            <ExploreLinks />
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
