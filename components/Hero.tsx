import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { ArrowRightIcon, ShieldIcon } from "@/components/Icons";
import { countryChooser } from "@/lib/countries";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pb-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-ad-panel" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-hero-glow" />

      <Container>
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="relative z-10 max-w-xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-400/35 bg-brand-500/10 px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-brand-700">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-400" />
              DateFinder adult dating · 18+ only
            </p>

            <h1
              id="hero-heading"
              className="mt-6 font-display text-[2.65rem] font-medium leading-[0.95] text-ink-900 sm:text-5xl lg:text-[3.75rem]"
            >
              DateFinder compares adult dating sites by{" "}
              <span className="text-accent-italic">country</span>
            </h1>

            <p className="mt-5 max-w-md text-base leading-7 text-ink-600 sm:text-lg sm:leading-8">
              GetDateFinder helps adults compare dating platforms without creating an account here.
              Open a country shortlist or a companion page, then visit the external site that fits.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/#countries"
                className="btn-clay-lg inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-bold hover:btn-clay-hover"
              >
                Choose your country
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/#offers"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-500/35 bg-white px-7 py-3.5 text-base font-semibold text-brand-700 shadow-sm transition-colors hover:border-brand-500/60 hover:bg-brand-50"
              >
                See top offers
              </Link>
            </div>

            <p className="mt-5 text-sm leading-6 text-ink-600">
              Jump to{" "}
              {countryChooser.map((item, index) => (
                <span key={item.slug}>
                  <Link href={item.href} className="font-semibold text-brand-700 underline-offset-2 hover:underline">
                    {item.label}
                  </Link>
                  {index < countryChooser.length - 1 ? ", " : ""}
                </span>
              ))}
              {" or "}
              <Link
                href="/personalized-virtual-relationship"
                className="font-semibold text-brand-700 underline-offset-2 hover:underline"
              >
                personalized virtual relationship
              </Link>
              .
            </p>

            <p className="mt-6 flex items-center gap-2.5 text-sm text-ink-500">
              <ShieldIcon className="h-4 w-4 shrink-0 text-brand-700" />
              External dating sites open in a new tab. You must be 18 or older.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none lg:justify-self-end">
            <div
              aria-hidden="true"
              className="absolute -inset-3 -z-10 rounded-[2rem] bg-brand-500/20 blur-2xl"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-brand-400/25 shadow-card-hover sm:aspect-[5/6]">
              <Image
                src="/images/hero-couple.jpg"
                alt="Adult couple sharing a close moment on an evening date"
                fill
                priority
                sizes="(min-width: 1024px) 520px, 90vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.28em] text-brand-700">
                  USA · Germany · UK · Canada
                </p>
                <p className="mt-2 font-display text-2xl font-medium text-ink-900 sm:text-3xl">
                  Country shortlists ready
                </p>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-ink-700">
                  Compare a few offers per market, then visit the platform that fits you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
