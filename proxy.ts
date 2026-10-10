import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function getPreferredHost() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL ?? "https://getdatefinder.com";
  return new URL(raw.replace(/\/+$/, "")).host;
}

export function proxy(request: NextRequest) {
  const preferredHost = getPreferredHost();
  const host = request.headers.get("host")?.split(":")[0]?.toLowerCase();

  if (host === `www.${preferredHost}`) {
    const destination = new URL(request.url);
    destination.protocol = "https:";
    destination.hostname = preferredHost;
    destination.port = "";
    return NextResponse.redirect(destination, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except Next.js internals and static files.
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
