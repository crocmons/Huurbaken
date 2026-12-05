export const locales = ["nl", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "nl";
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

export type PageKey = "home" | "sell" | "thanks" | "privacy" | "imprint";
export const pageKeys: PageKey[] = ["home", "sell", "thanks", "privacy", "imprint"];

/** Sections on the home page that nav links scroll to. */
export const sections = ["how", "about", "faq"] as const;
export type SectionKey = (typeof sections)[number];
export const sectionHref = (locale: Locale, section: SectionKey) => `${href(locale)}#${section}`;

/** Public, localized URL segments. */
export const slugs: Record<PageKey, Record<Locale, string>> = {
  home: { nl: "", en: "" },
  sell: { nl: "verkopen", en: "sell" },
  thanks: { nl: "bedankt", en: "thank-you" },
  privacy: { nl: "privacy", en: "privacy" },
  imprint: { nl: "impressum", en: "imprint" },
};

/** Folder names under src/app/[locale] (Dutch URLs are rewritten to these in next.config.ts). */
export const internalSlug: Record<PageKey, string> = {
  home: "", sell: "sell", thanks: "thank-you", privacy: "privacy", imprint: "imprint",
};

export const href = (locale: Locale, page: PageKey = "home") =>
  `/${locale}${slugs[page][locale] ? `/${slugs[page][locale]}` : ""}`;

export function pageFromPath(pathname: string): PageKey {
  const seg = pathname.split("/").filter(Boolean)[1] ?? "";
  return pageKeys.find((k) => slugs[k].nl === seg || slugs[k].en === seg || internalSlug[k] === seg) ?? "home";
}
