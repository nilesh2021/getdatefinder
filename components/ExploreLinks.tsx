import Link from "next/link";
import { countryChooser } from "@/lib/countries";
import { nicheChooser } from "@/lib/niches";

type ExploreLinksProps = {
  /** Hide the current country or hub from the list. */
  currentSlug?: string;
  className?: string;
};

const extraPages = [
  { slug: "reviews", href: "/reviews", label: "Offer reviews" },
  { slug: "de", href: "/de", label: "Deutsch (DE/AT)" },
  ...nicheChooser.map((item) => ({
    slug: item.slug,
    href: item.href,
    label: item.label,
  })),
];

/** Crawlable links between country, review and niche pages. */
export function ExploreLinks({
  currentSlug,
  className = "",
}: ExploreLinksProps) {
  const items = countryChooser.filter((item) => item.slug !== currentSlug);
  const extras = extraPages.filter((item) => item.slug !== currentSlug);
  const linkClass =
    "text-brand-700 underline-offset-2 hover:underline hover:text-brand-800";

  return (
    <nav aria-label="Related DateFinder pages" className={className}>
      <p className="text-sm text-ink-600">
        Explore more on DateFinder:{" "}
        {items.map((item, index, list) => (
          <span key={item.slug}>
            <Link href={item.href} className={linkClass}>
              {item.label} adult dating
            </Link>
            {index < list.length - 1 ? ", " : "."}
          </span>
        ))}
      </p>
      <p className="mt-2 text-sm text-ink-600">
        Also browse{" "}
        {extras.map((item, index, list) => (
          <span key={item.slug}>
            <Link href={item.href} className={linkClass}>
              {item.label}
            </Link>
            {index < list.length - 1 ? ", " : "."}
          </span>
        ))}
      </p>
    </nav>
  );
}
