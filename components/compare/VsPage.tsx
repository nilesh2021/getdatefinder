import Link from "next/link";
import type { VsPageData, VsSide } from "@/lib/comparisons";
import { getOfferById, toPublicOffer } from "@/lib/offers";
import { goHref } from "@/lib/tracking";
import { Header } from "@/components/Header";
import { SiteFooter } from "@/components/SiteFooter";
import { Container } from "@/components/Container";
import { CheckIcon, ExternalLinkIcon, ShieldIcon } from "@/components/Icons";
import { ExploreLinks } from "@/components/ExploreLinks";
import { MobileStickyCta } from "@/components/MobileStickyCta";

type VsPageProps = {
  data: VsPageData;
};

function VsCta({
  offerId,
  name,
  country,
  placement,
  large = false,
}: {
  offerId: string;
  name: string;
  country: string;
  placement: "vs_hero" | "vs_table" | "header";
  large?: boolean;
}) {
  return (
    <a
      href={goHref(offerId, country, placement)}
      data-offer={offerId}
      data-country={country}
      data-placement={placement}
      target="_blank"
      rel="noopener noreferrer nofollow sponsored"
      className={
        large
          ? "btn-clay-lg animate-cta-glow inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-transform hover:-translate-y-0.5 hover:btn-clay-hover sm:w-auto sm:text-base"
          : "btn-clay inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold hover:btn-clay-hover"
      }
    >
      Visit {name}
      <ExternalLinkIcon className="h-4 w-4 shrink-0" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function SideCard({
  side,
  country,
}: {
  side: VsSide;
  country: string;
}) {
  return (
    <article className="flex h-full flex-col rounded-[1.35rem] border border-hairline bg-surface px-5 py-6 shadow-card sm:px-6">
      <h2 className="font-display text-2xl font-medium text-ink-900">{side.name}</h2>
      <p className="mt-3 text-sm font-medium text-brand-700">Best for: {side.bestFor}</p>
      <p className="mt-2 text-sm text-ink-600">Geos: {side.geos}</p>
      <p className="mt-1 text-sm text-ink-600">Signup: {side.signup}</p>
      <ul className="mt-4 space-y-2">
        {side.pros.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm text-ink-700">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-brand-400/30 text-brand-700">
              <CheckIcon className="h-3 w-3" />
            </span>
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-5">
        <VsCta offerId={side.offerId} name={side.name} country={country} placement="vs_hero" />
        <Link
          href={side.reviewHref}
          className="mt-3 inline-flex w-full items-center justify-center text-sm font-semibold text-brand-700 underline-offset-2 hover:underline"
        >
          Read the {side.name} review
        </Link>
      </div>
    </article>
  );
}

export function VsPage({ data }: VsPageProps) {
  const country = data.slug;
  const leftOffer = getOfferById(data.left.offerId);
  const rightOffer = getOfferById(data.right.offerId);
  const featuredPublic = leftOffer ? toPublicOffer(leftOffer) : null;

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
        ctaHref={leftOffer ? goHref(leftOffer.id, country, "header") : undefined}
      />
      <main id="main" className="flex-1 pb-24 sm:pb-8">
        <section
          id="vs-hero"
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
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {leftOffer ? (
                <VsCta
                  offerId={leftOffer.id}
                  name={leftOffer.name}
                  country={country}
                  placement="vs_hero"
                  large
                />
              ) : null}
              {rightOffer ? (
                <VsCta
                  offerId={rightOffer.id}
                  name={rightOffer.name}
                  country={country}
                  placement="vs_hero"
                  large
                />
              ) : null}
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm text-ink-500">
              <ShieldIcon className="h-4 w-4 shrink-0 text-brand-700" />
              External dating sites open in a new tab. Free registration happens on the platform.
            </p>
          </Container>
        </section>

        <section className="py-12 sm:py-16">
          <Container>
            <h2 className="font-display text-3xl font-medium text-ink-900">Side-by-side comparison</h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-ink-600">
              Compare best-for fit, supported geos, signup flow, and pros and cons before you open either offer.
            </p>

            <div className="mt-8 grid gap-5 md:hidden">
              <SideCard side={data.left} country={country} />
              <SideCard side={data.right} country={country} />
            </div>

            <div className="relative mt-8 hidden overflow-x-auto md:block">
              <table className="min-w-[48rem] w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-400/20 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-brand-700">
                    <th className="py-3 pr-4 font-bold">Compare</th>
                    <th className="py-3 pr-4 font-bold">{data.left.name}</th>
                    <th className="py-3 font-bold">{data.right.name}</th>
                  </tr>
                </thead>
                <tbody className="text-ink-800">
                  <tr className="border-b border-brand-400/15 align-top">
                    <th className="py-4 pr-4 font-semibold text-ink-900">Best for</th>
                    <td className="py-4 pr-4">{data.left.bestFor}</td>
                    <td className="py-4">{data.right.bestFor}</td>
                  </tr>
                  <tr className="border-b border-brand-400/15 align-top">
                    <th className="py-4 pr-4 font-semibold text-ink-900">Supported geos</th>
                    <td className="py-4 pr-4">{data.left.geos}</td>
                    <td className="py-4">{data.right.geos}</td>
                  </tr>
                  <tr className="border-b border-brand-400/15 align-top">
                    <th className="py-4 pr-4 font-semibold text-ink-900">Signup flow</th>
                    <td className="py-4 pr-4">{data.left.signup}</td>
                    <td className="py-4">{data.right.signup}</td>
                  </tr>
                  <tr className="border-b border-brand-400/15 align-top">
                    <th className="py-4 pr-4 font-semibold text-ink-900">Pros</th>
                    <td className="py-4 pr-4">
                      <ul className="space-y-2">
                        {data.left.pros.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="py-4">
                      <ul className="space-y-2">
                        {data.right.pros.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                  <tr className="border-b border-brand-400/15 align-top">
                    <th className="py-4 pr-4 font-semibold text-ink-900">Cons</th>
                    <td className="py-4 pr-4">
                      <ul className="space-y-2">
                        {data.left.cons.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="py-4">
                      <ul className="space-y-2">
                        {data.right.cons.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                  <tr className="align-top">
                    <th className="py-4 pr-4 font-semibold text-ink-900">Visit</th>
                    <td className="py-4 pr-4">
                      <VsCta
                        offerId={data.left.offerId}
                        name={data.left.name}
                        country={country}
                        placement="vs_table"
                      />
                      <Link
                        href={data.left.reviewHref}
                        className="mt-3 inline-flex text-sm font-semibold text-brand-700 underline-offset-2 hover:underline"
                      >
                        {data.left.name} review
                      </Link>
                    </td>
                    <td className="py-4">
                      <VsCta
                        offerId={data.right.offerId}
                        name={data.right.name}
                        country={country}
                        placement="vs_table"
                      />
                      <Link
                        href={data.right.reviewHref}
                        className="mt-3 inline-flex text-sm font-semibold text-brand-700 underline-offset-2 hover:underline"
                      >
                        {data.right.name} review
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Container>
        </section>

        <section className="bg-surface-raised/60 py-12 sm:py-16">
          <Container>
            <h2 className="font-display text-3xl font-medium text-ink-900">{data.verdictHeading}</h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-ink-700">{data.verdict}</p>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <div className="rounded-[1.35rem] border border-hairline bg-white px-5 py-6 shadow-sm">
                <h3 className="font-display text-xl font-medium text-ink-900">{data.left.name}</h3>
                <p className="mt-3 text-sm leading-7 text-ink-700">{data.chooseLeft}</p>
              </div>
              <div className="rounded-[1.35rem] border border-hairline bg-white px-5 py-6 shadow-sm">
                <h3 className="font-display text-xl font-medium text-ink-900">{data.right.name}</h3>
                <p className="mt-3 text-sm leading-7 text-ink-700">{data.chooseRight}</p>
              </div>
            </div>
          </Container>
        </section>

        <section className="py-12 sm:py-16">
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
            <p className="mt-4 text-sm">
              <Link href="/reviews" className="font-semibold text-brand-700 underline-offset-2 hover:underline">
                Browse all DateFinder reviews
              </Link>
            </p>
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

        <section className="pb-12 sm:pb-16">
          <Container>
            <div className="relative overflow-hidden rounded-[2rem] border border-hairline bg-cta-glow px-6 py-14 text-center sm:px-12">
              <h2 className="font-display text-3xl font-medium text-ink-900 sm:text-4xl">
                Ready to choose a platform?
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-ink-600">
                Both offers use free registration. The account is created on the dating site, not on DateFinder.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <VsCta
                  offerId={data.left.offerId}
                  name={data.left.name}
                  country={country}
                  placement="vs_hero"
                  large
                />
                <VsCta
                  offerId={data.right.offerId}
                  name={data.right.name}
                  country={country}
                  placement="vs_hero"
                  large
                />
              </div>
            </div>
          </Container>
        </section>

        <section className="border-t border-brand-400/15 py-10">
          <Container>
            <ExploreLinks />
          </Container>
        </section>
      </main>
      <SiteFooter />
      {leftOffer ? (
        <MobileStickyCta
          offerId={leftOffer.id}
          offerName={leftOffer.name}
          country={country}
          heroId="vs-hero"
        />
      ) : null}
    </>
  );
}
