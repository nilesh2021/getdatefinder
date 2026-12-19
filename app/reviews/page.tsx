import type { Metadata } from "next";
import { ReviewsHub } from "@/components/review/ReviewsHub";
import { siteConfig } from "@/lib/site";

const title = "Dating Offer Reviews (2026) | DateFinder";
const description =
  "Read DateFinder reviews of SOI dating offers, grouped by mainstream casual dating and niche dating. Free signup notes, supported countries, and visit links. 18+ only.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/reviews" },
  openGraph: {
    title,
    description,
    url: "/reviews",
    type: "website",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function ReviewsPage() {
  return <ReviewsHub />;
}
