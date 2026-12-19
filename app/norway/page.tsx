import type { Metadata } from "next";
import { CountryPage } from "@/components/country/CountryPage";
import { norway } from "@/lib/countries/norway";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: norway.metaTitle },
  description: norway.metaDescription,
  alternates: { canonical: `/${norway.slug}` },
  openGraph: {
    title: norway.metaTitle,
    description: norway.metaDescription,
    url: `/${norway.slug}`,
    type: "website",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: norway.metaTitle,
    description: norway.metaDescription,
  },
};

export default function NorwayPage() {
  return <CountryPage data={norway} />;
}
