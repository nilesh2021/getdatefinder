import Link from "next/link";
import { affiliateDisclosureShort, footerLinks, siteConfig } from "@/lib/site";
import { countryChooser } from "@/lib/countries";
import { nicheChooser } from "@/lib/niches";
import { Container } from "@/components/Container";

const hubLinks = [
  { href: "/reviews", label: "Reviews" },
  ...nicheChooser.map((item) => ({ href: item.href, label: item.label })),
];

export function SiteFooter() {
  return (
    <footer className="border-t border-brand-400/15 bg-surface/80 py-10">
      <Container>
        <p className="text-center text-[0.7rem] leading-5 text-ink-500 sm:text-xs">
          <span className="font-semibold uppercase tracking-[0.12em] text-brand-700">18+ only</span>
          <span className="mx-2 text-ink-400" aria-hidden="true">
            ·
          </span>
          {affiliateDisclosureShort}
        </p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-ink-600">
          <li>
            <Link href="/" className="hover:text-ink-900">
              {siteConfig.shortName}
            </Link>
          </li>
          {countryChooser.map((item) => (
            <li key={item.slug}>
              <Link href={item.href} className="hover:text-ink-900">
                {item.label}
              </Link>
            </li>
          ))}
          {hubLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-ink-900">
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/de" className="hover:text-ink-900">
              Deutsch (DE/AT)
            </Link>
          </li>
          {footerLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-ink-900">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
