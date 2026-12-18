import Link from "next/link";
import { Container } from "@/components/Container";
import { ArrowRightIcon } from "@/components/Icons";

export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-heading" className="py-16 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2.25rem] border border-hairline bg-cta-glow px-6 py-16 text-center sm:px-12 sm:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-brand-500/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-brand-300/50 to-transparent"
          />

          <p className="relative inline-flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.32em] text-brand-700">
            <span aria-hidden="true" className="h-px w-8 bg-brand-400/50" />
            Next step
            <span aria-hidden="true" className="h-px w-8 bg-brand-400/50" />
          </p>
          <h2
            id="final-cta-heading"
            className="relative mx-auto mt-6 max-w-2xl font-display text-4xl font-medium leading-[1.02] text-ink-900 sm:text-5xl lg:text-[3.4rem]"
          >
            Choose a <span className="text-accent-italic">country</span> and compare offers
          </h2>
          <p className="relative mx-auto mt-6 max-w-lg text-base leading-8 text-ink-600 sm:text-lg">
            Open the USA, Germany, UK or Canada pages for a focused shortlist, or read the
            personalized virtual relationship guide before you visit an external platform.
          </p>

          <div className="relative mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/#countries"
              className="btn-clay-lg inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-bold hover:btn-clay-hover"
            >
              Choose your country
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/personalized-virtual-relationship"
              className="inline-flex items-center gap-2 rounded-full border border-brand-500/35 bg-white px-7 py-3.5 text-base font-semibold text-brand-700 shadow-sm hover:bg-brand-50"
            >
              Personalized virtual relationship
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
