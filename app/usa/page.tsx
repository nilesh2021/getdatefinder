import type { Metadata } from "next";
import { CountryPage } from "@/components/country/CountryPage";
import { usa } from "@/lib/countries/usa";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: usa.metaTitle },
  description: usa.metaDescription,
  alternates: { canonical: `/${usa.slug}` },
  openGraph: {
    title: usa.metaTitle,
    description: usa.metaDescription,
    url: `/${usa.slug}`,
    type: "website",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: usa.metaTitle,
    description: usa.metaDescription,
  },
};

export default function UsaPage() {
  return <CountryPage data={usa} />;
}
