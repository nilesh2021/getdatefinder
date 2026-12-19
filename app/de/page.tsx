import { DeHubPage } from "@/components/de/DeHubPage";
import { deHubMetadata } from "@/lib/intent-metadata";

export const metadata = deHubMetadata();

export default function GermanHubPage() {
  return <DeHubPage />;
}
