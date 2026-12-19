import { ReviewPage } from "@/components/review/ReviewPage";
import { requireReview, reviewMetadata } from "@/lib/reviews";

const slug = "singleflirt-review";

export const metadata = reviewMetadata(slug);

export default function SingleflirtReviewPage() {
  return <ReviewPage review={requireReview(slug)} />;
}
