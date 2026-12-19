import { VsPage } from "@/components/compare/VsPage";
import { requireVsPage } from "@/lib/comparisons";
import { vsMetadata } from "@/lib/intent-metadata";

const slug = "realsexclub-vs-singleflirt";

export const metadata = vsMetadata(slug);

export default function RealSexClubVsSingleflirtPage() {
  return <VsPage data={requireVsPage(slug)} />;
}
