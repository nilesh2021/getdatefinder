import type { Metadata } from "next";
import { requireAlternativesPage } from "@/lib/alternatives";
import { requireVsPage } from "@/lib/comparisons";
import { deHub, requireDeReview } from "@/lib/de";
import { hreflangPairs, languageAlternates } from "@/lib/hreflang";
import { siteConfig } from "@/lib/site";

export function vsMetadata(slug: string): Metadata {
  const page = requireVsPage(slug);
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: `/${page.slug}` },
    openGraph: {
      title: page.title,
      description: page.description,
      url: `/${page.slug}`,
      type: "article",
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
    },
  };
}

export function alternativesMetadata(slug: string): Metadata {
  const page = requireAlternativesPage(slug);
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: `/${page.slug}` },
    openGraph: {
      title: page.title,
      description: page.description,
      url: `/${page.slug}`,
      type: "article",
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
    },
  };
}

export function deHubMetadata(): Metadata {
  return {
    title: { absolute: deHub.title },
    description: deHub.description,
    alternates: {
      canonical: "/de",
      languages: languageAlternates(hreflangPairs.germany.en, hreflangPairs.germany.de),
    },
    openGraph: {
      title: deHub.title,
      description: deHub.description,
      url: "/de",
      type: "website",
      locale: "de_DE",
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      title: deHub.title,
      description: deHub.description,
    },
  };
}

export function deReviewMetadata(slug: string): Metadata {
  const review = requireDeReview(slug);
  const pair =
    slug === "de/fremdgehen69-erfahrungen"
      ? hreflangPairs.fremdgehen69
      : slug === "de/fuckfinder-erfahrungen"
        ? hreflangPairs.fuckfinder
        : hreflangPairs.fetishpartner;

  return {
    title: { absolute: review.title },
    description: review.description,
    alternates: {
      canonical: `/${review.slug}`,
      languages: languageAlternates(pair.en, pair.de),
    },
    openGraph: {
      title: review.title,
      description: review.description,
      url: `/${review.slug}`,
      type: "article",
      locale: "de_DE",
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      title: review.title,
      description: review.description,
    },
  };
}
