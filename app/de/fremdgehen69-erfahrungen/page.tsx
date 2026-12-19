import { DeReviewPage } from "@/components/de/DeReviewPage";
import { requireDeReview } from "@/lib/de";
import { deReviewMetadata } from "@/lib/intent-metadata";

const slug = "de/fremdgehen69-erfahrungen";

export const metadata = deReviewMetadata(slug);

export default function Fremdgehen69ErfahrungenPage() {
  return <DeReviewPage review={requireDeReview(slug)} />;
}
