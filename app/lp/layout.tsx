import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

const footerLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms" },
  { href: "/affiliate-disclosure", label: "Affiliate Disclosure" },
];

export default function LpLayout({ children }: LayoutProps<"/lp">) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-background">
      <header className="border-b border-brand-400/15 bg-white/80">
        <div className="mx-auto flex w-full max-w-lg items-center justify-between px-5 py-3.5">
          <p className="font-display text-lg font-medium tracking-tight text-ink-900">
            {siteConfig.shortName}
          </p>
          <span className="rounded-full border border-brand-400/35 bg-brand-500/10 px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-brand-700">
            18+ only
          </span>
        </div>
      </header>
      <main id="main" className="flex flex-1 flex-col px-5 py-8 sm:py-10">
        {children}
      </main>
      <footer className="border-t border-brand-400/15 px-5 py-5">
        <ul className="mx-auto flex max-w-lg flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-ink-600">
          {footerLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-ink-900">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}
