import type { Metadata } from "next";
import { CountryPage } from "@/components/country/CountryPage";
import { germany } from "@/lib/countries/germany";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: germany.metaTitle },
  description: germany.metaDescription,
  alternates: { canonical: `/${germany.slug}` },
  openGraph: {
    title: germany.metaTitle,
    description: germany.metaDescription,
    url: `/${germany.slug}`,
    type: "website",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: germany.metaTitle,
    description: germany.metaDescription,
  },
};

export default function GermanyPage() {
  return <CountryPage data={germany} />;
}
