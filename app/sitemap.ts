import type { MetadataRoute } from "next";
import { alternativesSlugs } from "@/lib/alternatives";
import { vsSlugs } from "@/lib/comparisons";
import { countrySlugs } from "@/lib/countries";
import { deReviewSlugs } from "@/lib/de";
import { hreflangPairs } from "@/lib/hreflang";
import { nicheSlugs } from "@/lib/niches";
import { reviewSlugs } from "@/lib/reviews";
import { footerLinks, siteConfig } from "@/lib/site";

const lastModified = new Date("2026-12-19");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...countrySlugs.map((slug) => ({
      url: `${siteConfig.url}/${slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.9,
      ...(slug === "germany"
        ? {
            alternates: {
              languages: {
                en: `${siteConfig.url}${hreflangPairs.germany.en}`,
                de: `${siteConfig.url}${hreflangPairs.germany.de}`,
              },
            },
          }
        : {}),
    })),
    {
      url: `${siteConfig.url}/de`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.9,
      alternates: {
        languages: {
          en: `${siteConfig.url}${hreflangPairs.germany.en}`,
          de: `${siteConfig.url}${hreflangPairs.germany.de}`,
        },
      },
    },
    {
      url: `${siteConfig.url}/reviews`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
    ...nicheSlugs.map((slug) => ({
      url: `${siteConfig.url}/${slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    ...reviewSlugs.map((slug) => {
      const pair =
        slug === "fremdgehen69-review"
          ? hreflangPairs.fremdgehen69
          : slug === "fuckfinder-review"
            ? hreflangPairs.fuckfinder
            : slug === "fetishpartner-review"
              ? hreflangPairs.fetishpartner
              : null;
      return {
        url: `${siteConfig.url}/${slug}`,
        lastModified,
        changeFrequency: "weekly" as const,
        priority: 0.8,
        ...(pair
          ? {
              alternates: {
                languages: {
                  en: `${siteConfig.url}${pair.en}`,
                  de: `${siteConfig.url}${pair.de}`,
                },
              },
            }
          : {}),
      };
    }),
    ...vsSlugs.map((slug) => ({
      url: `${siteConfig.url}/${slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
    ...alternativesSlugs.map((slug) => ({
      url: `${siteConfig.url}/${slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
    ...deReviewSlugs.map((slug) => {
      const pair =
        slug === "de/fremdgehen69-erfahrungen"
          ? hreflangPairs.fremdgehen69
          : slug === "de/fuckfinder-erfahrungen"
            ? hreflangPairs.fuckfinder
            : hreflangPairs.fetishpartner;
      return {
        url: `${siteConfig.url}/${slug}`,
        lastModified,
        changeFrequency: "weekly" as const,
        priority: 0.8,
        alternates: {
          languages: {
            en: `${siteConfig.url}${pair.en}`,
            de: `${siteConfig.url}${pair.de}`,
          },
        },
      };
    }),
    ...footerLinks.map((link) => ({
      url: `${siteConfig.url}${link.href}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
