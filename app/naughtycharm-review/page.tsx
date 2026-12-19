import { ReviewPage } from "@/components/review/ReviewPage";
import { requireReview, reviewMetadata } from "@/lib/reviews";

const slug = "naughtycharm-review";

export const metadata = reviewMetadata(slug);

export default function NaughtyCharmReviewPage() {
  return <ReviewPage review={requireReview(slug)} />;
}
