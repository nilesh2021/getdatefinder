import { ReviewPage } from "@/components/review/ReviewPage";
import { requireReview, reviewMetadata } from "@/lib/reviews";

const slug = "fremdgehen69-review";

export const metadata = reviewMetadata(slug);

export default function Fremdgehen69ReviewPage() {
  return <ReviewPage review={requireReview(slug)} />;
}
