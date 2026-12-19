import { ReviewPage } from "@/components/review/ReviewPage";
import { requireReview, reviewMetadata } from "@/lib/reviews";

const slug = "fetishpartner-review";

export const metadata = reviewMetadata(slug);

export default function FetishPartnerReviewPage() {
  return <ReviewPage review={requireReview(slug)} />;
}
