import { DeReviewPage } from "@/components/de/DeReviewPage";
import { requireDeReview } from "@/lib/de";
import { deReviewMetadata } from "@/lib/intent-metadata";

const slug = "de/fuckfinder-erfahrungen";

export const metadata = deReviewMetadata(slug);

export default function FuckFinderErfahrungenPage() {
  return <DeReviewPage review={requireDeReview(slug)} />;
}
