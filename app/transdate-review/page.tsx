import { ReviewPage } from "@/components/review/ReviewPage";
import { requireReview, reviewMetadata } from "@/lib/reviews";

const slug = "transdate-review";

export const metadata = reviewMetadata(slug);

export default function TransDateReviewPage() {
  return <ReviewPage review={requireReview(slug)} />;
}
