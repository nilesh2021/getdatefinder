import { ReviewPage } from "@/components/review/ReviewPage";
import { requireReview, reviewMetadata } from "@/lib/reviews";

const slug = "dirtydating-review";

export const metadata = reviewMetadata(slug);

export default function DirtyDatingReviewPage() {
  return <ReviewPage review={requireReview(slug)} />;
}
