import { VsPage } from "@/components/compare/VsPage";
import { requireVsPage } from "@/lib/comparisons";
import { vsMetadata } from "@/lib/intent-metadata";

const slug = "naughtycharm-vs-cheekycrush";

export const metadata = vsMetadata(slug);

export default function NaughtyCharmVsCheekyCrushPage() {
  return <VsPage data={requireVsPage(slug)} />;
}
