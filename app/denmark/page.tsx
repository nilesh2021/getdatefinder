import type { Metadata } from "next";
import { CountryPage } from "@/components/country/CountryPage";
import { denmark } from "@/lib/countries/denmark";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: denmark.metaTitle },
  description: denmark.metaDescription,
  alternates: { canonical: `/${denmark.slug}` },
  openGraph: {
    title: denmark.metaTitle,
    description: denmark.metaDescription,
    url: `/${denmark.slug}`,
    type: "website",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: denmark.metaTitle,
    description: denmark.metaDescription,
  },
};

export default function DenmarkPage() {
  return <CountryPage data={denmark} />;
}
