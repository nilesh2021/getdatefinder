import { AlternativesPage } from "@/components/alternatives/AlternativesPage";
import { requireAlternativesPage } from "@/lib/alternatives";
import { alternativesMetadata } from "@/lib/intent-metadata";

const slug = "realsexclub-alternatives";

export const metadata = alternativesMetadata(slug);

export default function RealSexClubAlternativesPage() {
  return <AlternativesPage data={requireAlternativesPage(slug)} />;
}
