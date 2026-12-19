import Link from "next/link";
import { getReviewHref } from "@/lib/reviews";

type ReviewLinkProps = {
  offerId: string;
  className?: string;
};

export function ReviewLink({ offerId, className = "" }: ReviewLinkProps) {
  const href = getReviewHref(offerId);
  if (!href) return null;

  return (
    <Link
      href={href}
      className={`mt-3 inline-flex w-full items-center justify-center text-sm font-semibold text-brand-700 underline-offset-2 hover:underline ${className}`}
    >
      Read full review
    </Link>
  );
}
