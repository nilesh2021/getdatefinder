import { VsPage } from "@/components/compare/VsPage";
import { requireVsPage } from "@/lib/comparisons";
import { vsMetadata } from "@/lib/intent-metadata";

const slug = "fremdgehen69-vs-fuckfinder";

export const metadata = vsMetadata(slug);

export default function Fremdgehen69VsFuckFinderPage() {
  return <VsPage data={requireVsPage(slug)} />;
}
