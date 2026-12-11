import type { Metadata } from "next";
import { CountryPage } from "@/components/country/CountryPage";
import { canada } from "@/lib/countries/canada";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: canada.metaTitle },
  description: canada.metaDescription,
  alternates: { canonical: `/${canada.slug}` },
  openGraph: {
    title: canada.metaTitle,
    description: canada.metaDescription,
    url: `/${canada.slug}`,
    type: "website",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: canada.metaTitle,
    description: canada.metaDescription,
  },
};

export default function CanadaPage() {
  return <CountryPage data={canada} />;
}
