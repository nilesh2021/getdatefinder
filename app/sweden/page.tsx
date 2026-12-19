import type { Metadata } from "next";
import { CountryPage } from "@/components/country/CountryPage";
import { sweden } from "@/lib/countries/sweden";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: sweden.metaTitle },
  description: sweden.metaDescription,
  alternates: { canonical: `/${sweden.slug}` },
  openGraph: {
    title: sweden.metaTitle,
    description: sweden.metaDescription,
    url: `/${sweden.slug}`,
    type: "website",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: sweden.metaTitle,
    description: sweden.metaDescription,
  },
};

export default function SwedenPage() {
  return <CountryPage data={sweden} />;
}
