import Image from "next/image";
import {
  HOME_TOP_OFFER_IDS,
  getOffersByIds,
  toPublicOffer,
} from "@/lib/offers";
import { goHref } from "@/lib/tracking";
import { Container } from "@/components/Container";
import { OfferLogo } from "@/components/OfferLogo";
import { ExternalLinkIcon } from "@/components/Icons";
import { ReviewLink } from "@/components/ReviewLink";

export function HomeTopOffers() {
  const offers = getOffersByIds(HOME_TOP_OFFER_IDS).map(toPublicOffer);

  return (
    <section
      id="offers"
      aria-labelledby="home-offers-heading"
      className="scroll-mt-28 py-14 sm:py-20"
    >
      <Container>
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.28em] text-brand-700">
          Dating offers
        </p>
        <h2
          id="home-offers-heading"
          className="mt-3 font-display text-3xl font-medium text-ink-900 sm:text-4xl"
        >
          Top platforms to explore
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-ink-600">
          Three adult dating platforms to start with. Prefer a country shortlist? Use the chooser
          above, or open the reviews hub for every SOI offer.
        </p>

        <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {offers.map((offer, index) => (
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
                  ) : (
                    <span className="absolute top-3.5 left-3.5 rounded-full border border-brand-500/20 bg-white/80 px-3 py-1 text-[0.65rem] font-medium tracking-[0.16em] text-ink-800 uppercase backdrop-blur-md">
                      {offer.category}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col px-5 pt-4 pb-5 sm:px-6 sm:pb-6">
                  <div className="flex items-center gap-3">
                    <OfferLogo offer={offer} size={36} />
                    <h3 className="font-display text-[1.35rem] font-medium text-ink-900">
                      {offer.name}
                    </h3>
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-ink-600">
                    {offer.description}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2" aria-label={`${offer.name} features`}>
                    {offer.features.slice(0, 3).map((feature) => (
                      <li
                        key={feature}
                        className="rounded-full border border-brand-400/20 bg-brand-500/10 px-2.5 py-0.5 text-xs text-ink-700"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-5">
                    <a
                      href={goHref(offer.id, "home", "home_card")}
                      data-offer={offer.id}
                      data-country="home"
                      data-placement="home_card"
                      target="_blank"
                      rel="noopener noreferrer nofollow sponsored"
                      className="btn-clay-lg inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-base font-bold hover:btn-clay-hover"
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
  );
}
