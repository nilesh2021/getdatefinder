import { VsPage } from "@/components/compare/VsPage";
import { requireVsPage } from "@/lib/comparisons";
import { vsMetadata } from "@/lib/intent-metadata";

const slug = "gaybloom-vs-manfinder";

export const metadata = vsMetadata(slug);

export default function GayBloomVsManfinderPage() {
  return <VsPage data={requireVsPage(slug)} />;
}
