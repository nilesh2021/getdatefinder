import type { Metadata } from "next";
import { NicheHubPage } from "@/components/niche/NicheHubPage";
import { requireNicheHub } from "@/lib/niches";
import { siteConfig } from "@/lib/site";

const hub = requireNicheHub("mature-dating");

export const metadata: Metadata = {
  title: { absolute: hub.metaTitle },
  description: hub.metaDescription,
  alternates: { canonical: `/${hub.slug}` },
  openGraph: {
    title: hub.metaTitle,
    description: hub.metaDescription,
    url: `/${hub.slug}`,
    type: "website",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: hub.metaTitle,
    description: hub.metaDescription,
  },
};

export default function MatureDatingPage() {
  return <NicheHubPage data={hub} />;
}
