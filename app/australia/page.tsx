import type { Metadata } from "next";
import { CountryPage } from "@/components/country/CountryPage";
import { australia } from "@/lib/countries/australia";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: australia.metaTitle },
  description: australia.metaDescription,
  alternates: { canonical: `/${australia.slug}` },
  openGraph: {
    title: australia.metaTitle,
    description: australia.metaDescription,
    url: `/${australia.slug}`,
    type: "website",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: australia.metaTitle,
    description: australia.metaDescription,
  },
};

export default function AustraliaPage() {
  return <CountryPage data={australia} />;
}
