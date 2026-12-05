import type { Metadata } from "next";
import { getDict } from "@/i18n";
import { href, type Locale, type PageKey } from "@/i18n/config";

export const SITE = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export function pageMetadata(locale: Locale, page: PageKey): Metadata {
  const [title, description] = getDict(locale).meta[page];
  return {
    title,
    description,
    alternates: {
      canonical: href(locale, page),
      languages: { nl: href("nl", page), en: href("en", page), "x-default": href("en", page) },
    },
    openGraph: { title, description, url: href(locale, page), siteName: "Huurbaken", type: "website", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Huurbaken" }], locale: locale === "nl" ? "nl_NL" : "en_GB" },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
    robots: page === "thanks" ? { index: false } : undefined,
  };
}
