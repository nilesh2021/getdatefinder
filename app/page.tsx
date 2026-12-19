import type { Metadata } from "next";

import { faqs, siteConfig } from "@/lib/site";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { AffiliateStrip } from "@/components/AffiliateStrip";
import { CountryChooser } from "@/components/CountryChooser";
import { HomeTopOffers } from "@/components/HomeTopOffers";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { SiteFooter } from "@/components/SiteFooter";
import { ExploreLinks } from "@/components/ExploreLinks";
import { HomeHubLinks } from "@/components/HomeHubLinks";
import { Container } from "@/components/Container";

const pageTitle = "DateFinder | GetDateFinder Adult Dating Site Comparisons";
const pageDescription =
  "DateFinder (GetDateFinder) compares adult dating sites for the USA, UK, Canada, Australia, Germany, Austria, France, Denmark, Sweden, Norway and Finland. Browse shortlists, reviews and niche hubs, then visit the platform that fits you. 18+ only.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: "/" },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/",
    type: "website",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    alternateName: ["DateFinder", "GetDateFinder"],
    url: siteConfig.url,
    description: siteConfig.description,
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:btn-clay focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <AffiliateStrip />
        <CountryChooser />
        <HomeHubLinks />
        <HomeTopOffers />
        <Features />
        <HowItWorks />
        <Faq />
        <FinalCta />
        <section className="border-t border-brand-400/15 py-10">
          <Container>
            <ExploreLinks />
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
