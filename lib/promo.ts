import type { PublicOffer } from "@/lib/offers";
import { goHref } from "@/lib/tracking";

export type PromoCta = {
  name: string;
  href: string;
  id: string;
};

export function toPromoCta(
  offer: PublicOffer,
  country: string = "home",
  placement: string = "unknown",
): PromoCta {
  return {
    id: offer.id,
    name: offer.name,
    href: goHref(offer.id, country, placement),
  };
}
