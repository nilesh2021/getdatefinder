import Link from "next/link";
import type { AlternativesPageData } from "@/lib/alternatives";
import { getOfferById, toPublicOffer } from "@/lib/offers";
import { goHref } from "@/lib/tracking";
import { Header } from "@/components/Header";
import { SiteFooter } from "@/components/SiteFooter";
import { Container } from "@/components/Container";
import { ExternalLinkIcon, ShieldIcon } from "@/components/Icons";
import { ExploreLinks } from "@/components/ExploreLinks";
import { MobileStickyCta } from "@/components/MobileStickyCta";

type AlternativesPageProps = {
  data: AlternativesPageData;
};

function AltCta({
  offerId,
  name,
  country,
}: {
  offerId: string;
  name: string;
  country: string;
}) {
  return (
    <a
      href={goHref(offerId, country, "alternatives")}
      data-offer={offerId}
      data-country={country}
      data-placement="alternatives"
      target="_blank"
      rel="noopener noreferrer nofollow sponsored"
      className="btn-clay inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold hover:btn-clay-hover"
    >
      Visit {name}
      <ExternalLinkIcon className="h-4 w-4 shrink-0" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function AlternativesPage({ data }: AlternativesPageProps) {
  const country = data.slug;
  const originalOffer = getOfferById(data.originalOfferId);
  const featuredPublic = originalOffer ? toPublicOffer(originalOffer) : null;
  const firstAlternative = data.alternatives[0]
    ? getOfferById(data.alternatives[0].offerId)
    : undefined;

  const resolved = data.alternatives
    .map((item) => {
      const offer = getOfferById(item.offerId);
      if (!offer) return null;
      return { ...item, offer };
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
          originalOffer ? goHref(originalOffer.id, country, "header") : undefined
        }
      />
      <main id="main" className="flex-1 pb-24 sm:pb-8">
        <section
          id="alternatives-hero"
          className="relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-ad-panel" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-hero-glow" />
          <Container>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-400/35 bg-brand-500/10 px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-brand-700">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-400" />
              {data.eyebrow}
            </p>
            <h1 className="mt-6 max-w-3xl font-display text-[2.3rem] font-medium leading-[1.05] text-ink-900 sm:text-5xl">
              {data.headline}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-ink-600 sm:text-lg sm:leading-8">
              {data.intro}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-7 text-ink-700">{data.whySwitch}</p>
            <p className="mt-6 text-sm">
              <Link
                href={data.originalReviewHref}
                className="font-semibold text-brand-700 underline-offset-2 hover:underline"
              >
                Read the original {data.originalName} review
              </Link>
            </p>
            <p className="mt-5 flex items-center gap-2 text-sm text-ink-500">
              <ShieldIcon className="h-4 w-4 shrink-0 text-brand-700" />
              External dating sites open in a new tab. Free registration happens on the platform.
            </p>
          </Container>
        </section>

        <section className="py-12 sm:py-16">
          <Container>
            <h2 className="font-display text-3xl font-medium text-ink-900">Quick comparison</h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-ink-600">
              Each alternative has its own review and a tracked visit button. Availability still depends on the destination site.
            </p>

            <ul className="mt-8 grid gap-4 md:hidden">
              {resolved.map((item) => (
                <li
                  key={item.offer.id}
                  className="rounded-2xl border border-hairline bg-surface px-5 py-5"
                >
                  <p className="font-display text-xl font-medium text-ink-900">{item.offer.name}</p>
                  <p className="mt-3 text-sm leading-6 text-ink-700">{item.why}</p>
                  <p className="mt-2 text-sm text-ink-600">Geos: {item.geos}</p>
                  {item.reviewHref ? (
                    <p className="mt-3">
                      <Link
                        href={item.reviewHref}
                        className="text-sm font-semibold text-brand-700 underline-offset-2 hover:underline"
                      >
                        Read the {item.offer.name} review
                      </Link>
                    </p>
                  ) : null}
                  <div className="mt-4">
                    <AltCta offerId={item.offer.id} name={item.offer.name} country={country} />
                  </div>
                </li>
              ))}
            </ul>

            <div className="relative mt-8 hidden overflow-x-auto md:block">
              <table className="min-w-[44rem] w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-400/20 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-brand-700">
                    <th className="py-3 pr-4 font-bold">Offer</th>
                    <th className="py-3 pr-4 font-bold">Why switch</th>
                    <th className="py-3 pr-4 font-bold">Geos</th>
                    <th className="py-3 pr-4 font-bold">Review</th>
                    <th className="py-3 font-bold">Visit</th>
                  </tr>
                </thead>
                <tbody>
                  {resolved.map((item) => (
                    <tr key={item.offer.id} className="border-b border-brand-400/15 align-top text-ink-800">
                      <td className="py-4 pr-4 font-semibold text-ink-900">{item.offer.name}</td>
                      <td className="py-4 pr-4">{item.why}</td>
                      <td className="py-4 pr-4">{item.geos}</td>
                      <td className="py-4 pr-4">
                        {item.reviewHref ? (
                          <Link
                            href={item.reviewHref}
                            className="font-semibold text-brand-700 underline-offset-2 hover:underline"
                          >
                            {item.offer.name} review
                          </Link>
                        ) : null}
                      </td>
                      <td className="py-4">
                        <AltCta offerId={item.offer.id} name={item.offer.name} country={country} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Container>
        </section>

        <section className="bg-surface-raised/60 py-12 sm:py-16">
          <Container>
            <h2 className="font-display text-2xl font-medium text-ink-900">Related country pages</h2>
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
            <h2 className="font-display text-3xl font-medium text-ink-900">Questions</h2>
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
            <p className="text-sm">
              <Link
                href={data.originalReviewHref}
                className="font-semibold text-brand-700 underline-offset-2 hover:underline"
              >
                Back to the {data.originalName} review
              </Link>
            </p>
            <ExploreLinks className="mt-4" />
          </Container>
        </section>
      </main>
      <SiteFooter />
      {firstAlternative ? (
        <MobileStickyCta
          offerId={firstAlternative.id}
          offerName={firstAlternative.name}
          country={country}
          heroId="alternatives-hero"
        />
      ) : null}
    </>
  );
}
