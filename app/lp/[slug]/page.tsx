import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HtmlLang } from "@/components/HtmlLang";
import { LpQuiz } from "@/components/lp/LpQuiz";
import { getLpOffer, lpOfferSlugs } from "@/lib/lp-offers";
import { lpPlacementFromSrc, resolveLpCountry } from "@/lib/tracking";

type LpPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ src?: string | string[]; geo?: string | string[] }>;
};

function firstParam(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export function generateStaticParams() {
  return lpOfferSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: LpPageProps): Promise<Metadata> {
  const { slug } = await params;
  const offer = getLpOffer(slug);
  if (!offer) {
    return {
      title: { absolute: "Page not found" },
      robots: { index: false, follow: false },
    };
  }

  return {
    title: { absolute: offer.title },
    description: offer.description,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function LpOfferPage({ params, searchParams }: LpPageProps) {
  const { slug } = await params;
  const query = await searchParams;
  const offer = getLpOffer(slug);

  if (!offer) {
    notFound();
  }

  const country = resolveLpCountry(
    firstParam(query.geo),
    offer.defaultCountry,
    offer.supportedCountries,
  );
  const placement = lpPlacementFromSrc(firstParam(query.src));

  return (
    <div lang={offer.lang}>
      {offer.lang === "de" ? <HtmlLang lang="de" /> : null}
      <LpQuiz offer={offer} country={country} placement={placement} />
    </div>
  );
}
