import { AlternativesPage } from "@/components/alternatives/AlternativesPage";
import { requireAlternativesPage } from "@/lib/alternatives";
import { alternativesMetadata } from "@/lib/intent-metadata";

const slug = "transdate-alternatives";

export const metadata = alternativesMetadata(slug);

export default function TransDateAlternativesPage() {
  return <AlternativesPage data={requireAlternativesPage(slug)} />;
}
