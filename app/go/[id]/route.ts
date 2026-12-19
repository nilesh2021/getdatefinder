import { redirect } from "next/navigation";
import { getOfferById } from "@/lib/offers";
import { buildTrackedAffiliateUrl, isLiveAffiliateUrl } from "@/lib/tracking";

type RouteContext = {
  params: Promise<{ id: string }>;
};

/**
 * Cloak the affiliate URL. The browser only ever sees /go/[id].
 * Optional `country` and `placement` query params become aff_sub3 / aff_sub4.
 * Unknown slugs redirect home (307).
 */
export async function GET(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const offer = getOfferById(id);

  if (!offer || !isLiveAffiliateUrl(offer.url)) {
    redirect("/");
  }

  const { searchParams } = new URL(request.url);
  const tracked = buildTrackedAffiliateUrl(
    offer.url,
    searchParams.get("country"),
    searchParams.get("placement"),
  );

  redirect(tracked);
}
