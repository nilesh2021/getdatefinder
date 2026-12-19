import { VsPage } from "@/components/compare/VsPage";
import { requireVsPage } from "@/lib/comparisons";
import { vsMetadata } from "@/lib/intent-metadata";

const slug = "milffinder-vs-grannyhunter";

export const metadata = vsMetadata(slug);

export default function MilfFinderVsGrannyhunterPage() {
  return <VsPage data={requireVsPage(slug)} />;
}
