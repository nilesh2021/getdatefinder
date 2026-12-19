import type { Metadata } from "next";
import { CountryPage } from "@/components/country/CountryPage";
import { finland } from "@/lib/countries/finland";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: finland.metaTitle },
  description: finland.metaDescription,
  alternates: { canonical: `/${finland.slug}` },
  openGraph: {
    title: finland.metaTitle,
    description: finland.metaDescription,
    url: `/${finland.slug}`,
    type: "website",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: finland.metaTitle,
    description: finland.metaDescription,
  },
};

export default function FinlandPage() {
  return <CountryPage data={finland} />;
}
