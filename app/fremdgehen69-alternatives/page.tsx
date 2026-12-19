import { AlternativesPage } from "@/components/alternatives/AlternativesPage";
import { requireAlternativesPage } from "@/lib/alternatives";
import { alternativesMetadata } from "@/lib/intent-metadata";

const slug = "fremdgehen69-alternatives";

export const metadata = alternativesMetadata(slug);

export default function Fremdgehen69AlternativesPage() {
  return <AlternativesPage data={requireAlternativesPage(slug)} />;
}
