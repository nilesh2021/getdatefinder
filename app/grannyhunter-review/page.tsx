import { ReviewPage } from "@/components/review/ReviewPage";
import { requireReview, reviewMetadata } from "@/lib/reviews";

const slug = "grannyhunter-review";

export const metadata = reviewMetadata(slug);

export default function GrannyhunterReviewPage() {
  return <ReviewPage review={requireReview(slug)} />;
}
