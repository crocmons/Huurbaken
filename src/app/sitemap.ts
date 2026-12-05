import type { MetadataRoute } from "next";
import { href, locales, pageKeys } from "@/i18n/config";
import { SITE } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((l) =>
    pageKeys.filter((p) => p !== "thanks").map((p) => ({
      url: SITE + href(l, p),
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, SITE + href(x, p)])) },
      priority: p === "home" || p === "sell" ? 1 : 0.7,
    })),
  );
}
