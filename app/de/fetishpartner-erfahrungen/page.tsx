import { DeReviewPage } from "@/components/de/DeReviewPage";
import { requireDeReview } from "@/lib/de";
import { deReviewMetadata } from "@/lib/intent-metadata";

const slug = "de/fetishpartner-erfahrungen";

export const metadata = deReviewMetadata(slug);

export default function FetishPartnerErfahrungenPage() {
  return <DeReviewPage review={requireDeReview(slug)} />;
}
