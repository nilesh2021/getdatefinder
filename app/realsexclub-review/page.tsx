import { ReviewPage } from "@/components/review/ReviewPage";
import { requireReview, reviewMetadata } from "@/lib/reviews";

const slug = "realsexclub-review";

export const metadata = reviewMetadata(slug);

export default function RealSexClubReviewPage() {
  return <ReviewPage review={requireReview(slug)} />;
}
