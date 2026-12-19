import type { MetadataRoute } from "next";
import { countrySlugs } from "@/lib/countries";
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
    })),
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
    ...reviewSlugs.map((slug) => ({
      url: `${siteConfig.url}/${slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...footerLinks.map((link) => ({
      url: `${siteConfig.url}${link.href}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
