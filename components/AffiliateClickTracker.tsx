"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

type AffiliateClickPayload = {
  offer: string;
  country: string;
  placement: string;
  link_url: string;
};

function readGoLink(anchor: HTMLAnchorElement): AffiliateClickPayload | null {
  const rawHref = anchor.getAttribute("href");
  if (!rawHref) return null;

  let url: URL;
  try {
    url = new URL(rawHref, window.location.origin);
  } catch {
    return null;
  }

  if (!url.pathname.startsWith("/go/")) return null;

  const offerFromPath = url.pathname.replace(/^\/go\//, "").split("/").filter(Boolean)[0] ?? "";
  const offer = anchor.dataset.offer || offerFromPath;
  if (!offer) return null;

  const country =
    anchor.dataset.country ||
    url.searchParams.get("country") ||
    url.searchParams.get("aff_sub3") ||
    "home";
  const placement =
    anchor.dataset.placement ||
    url.searchParams.get("placement") ||
    url.searchParams.get("aff_sub4") ||
    "unknown";

  return {
    offer,
    country,
    placement,
    link_url: url.href,
  };
}

/** Fires GA4 `affiliate_click` for every outbound /go/ link. */
export function AffiliateClickTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const payload = readGoLink(anchor);
      if (!payload) return;

      if (typeof window.gtag === "function") {
        window.gtag("event", "affiliate_click", payload);
      }
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
