import type { Metadata } from "next";
import { CountryPage } from "@/components/country/CountryPage";
import { france } from "@/lib/countries/france";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: france.metaTitle },
  description: france.metaDescription,
  alternates: { canonical: `/${france.slug}` },
  openGraph: {
    title: france.metaTitle,
    description: france.metaDescription,
    url: `/${france.slug}`,
    type: "website",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: france.metaTitle,
    description: france.metaDescription,
  },
};

export default function FrancePage() {
  return <CountryPage data={france} />;
}
