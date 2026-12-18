import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: false,
  /**
   * Country landing pages were removed. Their old URLs are permanently
   * redirected (308) to the homepage so visitors and crawlers do not hit 404s.
   */
  async redirects() {
    return [
      {
        source: "/countries",
        destination: "/",
        permanent: true,
      },
      {
        source: "/:slug(free-adult-dating-offers-in-[a-z-]+)",
        destination: "/",
        permanent: true,
      },
      {
        source: "/sex-emulator",
        destination: "/personalized-virtual-relationship",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/go/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
