import Link from "next/link";
import { sexEmulatorKeywordLandings } from "@/lib/sex-emulator-keyword-landings";
import { Container } from "@/components/Container";
import { ArrowRightIcon } from "@/components/Icons";

const featuredPath = "/personalized-virtual-relationship";

export function AiCompanionsSection() {
  const featured = sexEmulatorKeywordLandings.find((landing) => landing.path === featuredPath);
  const otherLandings = sexEmulatorKeywordLandings.filter((landing) => landing.path !== featuredPath);

  return (
    <section
      id="ai-companions"
      aria-labelledby="ai-companions-heading"
      className="scroll-mt-28 border-y border-brand-400/15 bg-surface/70 py-14 sm:py-20"
    >
      <Container>
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.28em] text-brand-700">
          AI Companions
        </p>
        <h2
          id="ai-companions-heading"
          className="mt-3 font-display text-3xl font-medium text-ink-900 sm:text-4xl"
        >
          Virtual companions &amp; adult games
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-ink-600">
          Separate from the dating offers above. Explore personalized virtual relationship pages and
          related interactive adult experiences — still 18+ only, still opening on third-party platforms.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-[1.2fr_1fr]">
          <Link
            href={featuredPath}
            className="group flex flex-col justify-between rounded-[1.5rem] border border-brand-400/25 bg-gradient-to-br from-brand-50 to-white px-6 py-7 shadow-sm transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-card"
          >
            <div>
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-brand-700">
                Featured experience
              </p>
              <h3 className="mt-3 font-display text-2xl font-medium text-ink-900 sm:text-3xl">
                {featured?.footerLabel ?? "Personalized virtual relationship"}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-6 text-ink-600 sm:text-base">
                Create, customize and play with a virtual companion in a browser-based adult game.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700">
              Open personalized virtual relationship
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>

          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {otherLandings.map((landing) => (
              <li key={landing.path}>
                <Link
                  href={landing.path}
                  className="flex items-center justify-between rounded-xl border border-brand-400/15 bg-white px-4 py-3 text-sm font-medium text-ink-800 transition-colors hover:border-brand-500/35 hover:bg-brand-50/60"
                >
                  <span>{landing.footerLabel}</span>
                  <ArrowRightIcon className="h-4 w-4 shrink-0 text-brand-700" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
