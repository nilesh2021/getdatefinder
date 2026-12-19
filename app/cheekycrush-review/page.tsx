import { ReviewPage } from "@/components/review/ReviewPage";
import { requireReview, reviewMetadata } from "@/lib/reviews";

const slug = "cheekycrush-review";

export const metadata = reviewMetadata(slug);

export default function CheekyCrushReviewPage() {
  return <ReviewPage review={requireReview(slug)} />;
}
