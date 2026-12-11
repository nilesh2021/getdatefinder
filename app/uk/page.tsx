import type { Metadata } from "next";
import { CountryPage } from "@/components/country/CountryPage";
import { uk } from "@/lib/countries/uk";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: uk.metaTitle },
  description: uk.metaDescription,
  alternates: { canonical: `/${uk.slug}` },
  openGraph: {
    title: uk.metaTitle,
    description: uk.metaDescription,
    url: `/${uk.slug}`,
    type: "website",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: uk.metaTitle,
    description: uk.metaDescription,
  },
};

export default function UkPage() {
  return <CountryPage data={uk} />;
}
