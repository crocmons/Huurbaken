import nl from "./nl";
import en from "./en";
import type { Dict } from "./nl";
import type { Locale } from "./config";

const dicts: Record<Locale, Dict> = { nl, en };
export const getDict = (locale: Locale): Dict => dicts[locale];
export type { Dict };
