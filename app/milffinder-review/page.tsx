import { ReviewPage } from "@/components/review/ReviewPage";
import { requireReview, reviewMetadata } from "@/lib/reviews";

const slug = "milffinder-review";

export const metadata = reviewMetadata(slug);

export default function MilfFinderReviewPage() {
  return <ReviewPage review={requireReview(slug)} />;
}
