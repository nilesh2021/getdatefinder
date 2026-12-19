import { ReviewPage } from "@/components/review/ReviewPage";
import { requireReview, reviewMetadata } from "@/lib/reviews";

const slug = "fuckfinder-review";

export const metadata = reviewMetadata(slug);

export default function FuckFinderReviewPage() {
  return <ReviewPage review={requireReview(slug)} />;
}
