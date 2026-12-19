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
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/personalized-virtual-relationship",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/private-virtual-companion",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/interactive-adult-experience",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/virtual-romantic-companion",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/realistic-virtual-experience",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/go/sexemulator",
        destination: "/",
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
