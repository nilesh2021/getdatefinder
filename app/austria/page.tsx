import type { Metadata } from "next";
import { CountryPage } from "@/components/country/CountryPage";
import { austria } from "@/lib/countries/austria";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: austria.metaTitle },
  description: austria.metaDescription,
  alternates: { canonical: `/${austria.slug}` },
  openGraph: {
    title: austria.metaTitle,
    description: austria.metaDescription,
    url: `/${austria.slug}`,
    type: "website",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: austria.metaTitle,
    description: austria.metaDescription,
  },
};

export default function AustriaPage() {
  return <CountryPage data={austria} />;
}
