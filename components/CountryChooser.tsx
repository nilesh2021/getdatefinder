import Link from "next/link";
import { countryChooser } from "@/lib/countries";
import { Container } from "@/components/Container";
import { ArrowRightIcon } from "@/components/Icons";

export function CountryChooser() {
  return (
    <section
      id="countries"
      aria-labelledby="countries-heading"
      className="scroll-mt-28 border-y border-brand-400/15 bg-surface-raised/50 py-12 sm:py-16"
    >
      <Container>
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.28em] text-brand-700">
          Choose your country
        </p>
        <h2
          id="countries-heading"
          className="mt-3 font-display text-3xl font-medium text-ink-900 sm:text-4xl"
        >
          Where are you browsing from?
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-ink-600">
          DateFinder lists crawlable country pages for the USA, UK, Canada, Australia, Germany,
          Austria, France, Denmark, Sweden, Norway and Finland. Each shortlist is written for that
          market so you can compare adult dating sites before you click.
        </p>

        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {countryChooser.map((item) => (
            <li key={item.slug}>
              <Link
                href={item.href}
                className="group flex h-full flex-col rounded-2xl border border-brand-400/20 bg-white px-5 py-5 shadow-sm transition-[transform,border-color,box-shadow] hover:-translate-y-0.5 hover:border-brand-500/45 hover:shadow-card"
              >
                <span className="font-display text-2xl font-medium text-ink-900">{item.label}</span>
                <span className="mt-2 flex-1 text-sm leading-6 text-ink-600">{item.blurb}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                  View offers
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
