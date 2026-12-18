import Link from "next/link";
import { countryChooser } from "@/lib/countries";

type ExploreLinksProps = {
  /** Hide the current country from the list. */
  currentSlug?: string;
  className?: string;
  tone?: "default" | "pink";
};

const personalizedPath = "/personalized-virtual-relationship";

/** Crawlable links between country pages and the active companion landing. */
export function ExploreLinks({
  currentSlug,
  className = "",
  tone = "default",
}: ExploreLinksProps) {
  const linkClass =
    tone === "pink"
      ? "hover:text-[#d6006f]"
      : "text-brand-700 underline-offset-2 hover:underline hover:text-brand-800";
  const labelClass = tone === "pink" ? "text-[#8a6577]" : "text-ink-600";

  return (
    <nav aria-label="Related DateFinder pages" className={className}>
      <p className={`text-sm ${labelClass}`}>
        Explore more on DateFinder:{" "}
        {countryChooser
          .filter((item) => item.slug !== currentSlug)
          .map((item, index, list) => (
            <span key={item.slug}>
              <Link href={item.href} className={linkClass}>
                {item.label} adult dating
              </Link>
              {index < list.length - 1 ? ", " : ""}
            </span>
          ))}
        {", "}
        <Link href={personalizedPath} className={linkClass}>
          personalized virtual relationship
        </Link>
        .
      </p>
    </nav>
  );
}
