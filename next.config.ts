import type { NextConfig } from "next";

// Dutch URLs are friendly aliases for the internal (English-named) route folders.
const nlAliases: Record<string, string> = {
  verkopen: "sell",
  bedankt: "thank-you",
  impressum: "imprint",
};

// How-it-works, about and FAQ now live as sections on the home page.
const legacyRedirects = [
  ["/nl/zo-werkt-het", "/nl"],
  ["/nl/over-ons", "/nl"],
  ["/nl/faq", "/nl"],
  ["/en/how-it-works", "/en"],
  ["/en/about-us", "/en"],
  ["/en/faq", "/en"],
] as const;

const config: NextConfig = {
  poweredByHeader: false,
  async rewrites() {
    return {
      beforeFiles: Object.entries(nlAliases).map(([from, to]) => ({
        source: `/nl/${from}`,
        destination: `/nl/${to}`,
      })),
    };
  },
  async redirects() {
    return legacyRedirects.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default config;
