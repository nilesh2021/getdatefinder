"use client";

import { useMemo, useState } from "react";
import type { LpOfferConfig } from "@/lib/lp-offers";
import { goHref } from "@/lib/tracking";
import { CheckIcon, ExternalLinkIcon } from "@/components/Icons";

type LpQuizProps = {
  offer: LpOfferConfig;
  country: string;
  placement: string;
};

type QuizStep = 1 | 2 | 3 | "blocked" | "loading" | "result";

function trackLpEvent(
  eventName: "lp_quiz_start" | "lp_quiz_complete",
  payload: { offer: string; country: string; placement: string },
) {
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, payload);
  }
}

export function LpQuiz({ offer, country, placement }: LpQuizProps) {
  const [step, setStep] = useState<QuizStep>(1);
  const ctaHref = useMemo(
    () => goHref(offer.slug, country, placement),
    [offer.slug, country, placement],
  );

  const progress =
    step === 1 ? 18 : step === 2 ? 46 : step === 3 ? 74 : step === "loading" ? 92 : 100;

  const payload = { offer: offer.slug, country, placement };

  const optionClass =
    "flex min-h-14 w-full items-center justify-center rounded-2xl border border-brand-400/30 bg-white px-4 py-3.5 text-center text-base font-semibold text-ink-900 shadow-sm transition-transform hover:-translate-y-px hover:border-brand-500/50 hover:bg-brand-50";

  function goToResult() {
    setStep("loading");
    window.setTimeout(() => setStep("result"), 500);
  }

  return (
    <div className="mx-auto w-full max-w-lg">
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">
          <span>{offer.progressLabel}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div
          className="h-2 overflow-hidden rounded-full bg-brand-100"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          aria-label={offer.progressLabel}
        >
          <div
            className="h-full rounded-full bg-brand-600 transition-[width] duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {step === 1 ? (
        <section>
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-brand-700">
            {offer.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-[1.85rem] font-medium leading-tight text-ink-900 sm:text-4xl">
            {offer.step1Question}
          </h1>
          <div className="mt-8 grid gap-3">
            <button
              type="button"
              className="btn-clay flex min-h-14 w-full items-center justify-center rounded-2xl px-4 py-3.5 text-center text-base font-semibold hover:btn-clay-hover"
              onClick={() => {
                trackLpEvent("lp_quiz_start", payload);
                setStep(2);
              }}
            >
              {offer.step1Yes}
            </button>
            <button
              type="button"
              className={optionClass}
              onClick={() => {
                trackLpEvent("lp_quiz_start", payload);
                setStep("blocked");
              }}
            >
              {offer.step1No}
            </button>
          </div>
        </section>
      ) : null}

      {step === 2 ? (
        <section>
          <h1 className="font-display text-[1.85rem] font-medium leading-tight text-ink-900 sm:text-4xl">
            {offer.step2Question}
          </h1>
          <div className="mt-8 grid gap-3">
            {offer.step2Options.map((option) => (
              <button
                key={option.id}
                type="button"
                className={optionClass}
                onClick={() => setStep(3)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {step === 3 ? (
        <section>
          <h1 className="font-display text-[1.85rem] font-medium leading-tight text-ink-900 sm:text-4xl">
            {offer.step3Question}
          </h1>
          <div className="mt-8 grid grid-cols-2 gap-3">
            {offer.step3Options.map((option) => (
              <button
                key={option.id}
                type="button"
                className={optionClass}
                onClick={() => {
                  trackLpEvent("lp_quiz_complete", payload);
                  goToResult();
                }}
              >
                {option.label}
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {step === "blocked" ? (
        <section className="rounded-[1.5rem] border border-hairline bg-white px-5 py-8 text-center shadow-sm">
          <h1 className="font-display text-3xl font-medium text-ink-900">{offer.blockedTitle}</h1>
          <p className="mt-4 text-base leading-7 text-ink-600">{offer.blockedBody}</p>
        </section>
      ) : null}

      {step === "loading" ? (
        <section className="rounded-[1.5rem] border border-hairline bg-white px-5 py-10 text-center shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-700">
            {offer.name}
          </p>
          <p className="mt-3 text-base text-ink-600">
            {offer.lang === "de" ? "Einen Moment…" : "One moment…"}
          </p>
        </section>
      ) : null}

      {step === "result" ? (
        <section className="rounded-[1.6rem] border border-brand-500/35 bg-white px-5 py-7 shadow-card sm:px-7">
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-brand-700">
            {offer.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-3xl font-medium text-ink-900">{offer.resultHeading}</h1>
          <p className="mt-3 text-base leading-7 text-ink-600">{offer.resultIntro}</p>
          <ul className="mt-5 space-y-3">
            {offer.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5 text-sm text-ink-800 sm:text-base">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-brand-400/30 text-brand-700">
                  <CheckIcon className="h-3 w-3" />
                </span>
                {bullet}
              </li>
            ))}
          </ul>
          <a
            href={ctaHref}
            data-offer={offer.slug}
            data-country={country}
            data-placement={placement}
            target="_blank"
            rel="noopener noreferrer nofollow sponsored"
            className="btn-clay-lg mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-base font-bold hover:btn-clay-hover"
          >
            {offer.ctaLabel}
            <ExternalLinkIcon className="h-4 w-4 shrink-0" />
            <span className="sr-only">
              {offer.lang === "de" ? " (öffnet in einem neuen Tab)" : " (opens in a new tab)"}
            </span>
          </a>
        </section>
      ) : null}
    </div>
  );
}
