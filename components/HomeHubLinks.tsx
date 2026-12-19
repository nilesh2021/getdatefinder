import Link from "next/link";
import { nicheChooser } from "@/lib/niches";
import { Container } from "@/components/Container";
import { ArrowRightIcon } from "@/components/Icons";

const hubs = [
  {
    href: "/reviews",
    label: "Offer reviews",
    blurb: "Read all 13 SOI offer reviews, grouped by casual and niche dating.",
  },
  ...nicheChooser.map((item) => ({
    href: item.href,
    label: item.label,
    blurb: item.blurb,
  })),
];

export function HomeHubLinks() {
  return (
    <section
      id="hubs"
      aria-labelledby="hubs-heading"
      className="scroll-mt-28 py-12 sm:py-16"
    >
      <Container>
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.28em] text-brand-700">
          Reviews and niches
        </p>
        <h2
          id="hubs-heading"
          className="mt-3 font-display text-3xl font-medium text-ink-900 sm:text-4xl"
        >
          Browse reviews or a niche hub
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-ink-600">
          Use these pages to reach every offer review in one or two clicks, or to compare gay,
          trans and mature dating without starting from a country shortlist.
        </p>
        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {hubs.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group flex h-full flex-col rounded-2xl border border-brand-400/20 bg-white px-5 py-5 shadow-sm transition-[transform,border-color,box-shadow] hover:-translate-y-0.5 hover:border-brand-500/45 hover:shadow-card"
              >
                <span className="font-display text-xl font-medium text-ink-900">{item.label}</span>
                <span className="mt-2 flex-1 text-sm leading-6 text-ink-600">{item.blurb}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                  Open page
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
