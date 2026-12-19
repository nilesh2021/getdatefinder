"use client";

import { useEffect, useState } from "react";
import { goHref } from "@/lib/tracking";
import { ExternalLinkIcon } from "@/components/Icons";

type MobileStickyCtaProps = {
  offerId: string;
  offerName: string;
  country: string;
  heroId: string;
  visitLabel?: string;
  subtitle?: string;
  dismissLabel?: string;
};

export function MobileStickyCta({
  offerId,
  offerName,
  country,
  heroId,
  visitLabel = "Visit",
  subtitle = "Free to join · 18+",
  dismissLabel = "Dismiss signup bar",
}: MobileStickyCtaProps) {
  const [pastHero, setPastHero] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(heroId);
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setPastHero(!entry.isIntersecting);
      },
      { threshold: 0, rootMargin: "-72px 0px 0px 0px" },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, [heroId]);

  if (dismissed || !pastHero) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-brand-400/20 bg-background/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl sm:hidden"
      role="region"
      aria-label={`${offerName} quick signup`}
    >
      <div className="mx-auto flex max-w-lg items-center gap-2">
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-sm font-medium text-ink-900">{offerName}</p>
          <p className="text-xs text-ink-500">{subtitle}</p>
        </div>
        <a
          href={goHref(offerId, country, "sticky_mobile")}
          data-offer={offerId}
          data-country={country}
          data-placement="sticky_mobile"
          target="_blank"
          rel="noopener noreferrer nofollow sponsored"
          className="btn-clay inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-bold hover:btn-clay-hover"
        >
          {visitLabel}
          <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0" />
          <span className="sr-only"> {offerName} (opens in a new tab)</span>
        </a>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label={dismissLabel}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg leading-none text-ink-500 transition-colors hover:bg-brand-500/10 hover:text-ink-800"
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
    </div>
  );
}
