import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, locales, type Locale } from "@/i18n/config";

// Redirects "/" (and any path without a locale) to /nl or /en based on the saved choice or browser language.
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return NextResponse.next();

  const saved = req.cookies.get("huurbaken-lang")?.value;
  let locale: Locale = defaultLocale;
  if (saved && isLocale(saved)) locale = saved;
  else {
    const accept = (req.headers.get("accept-language") ?? "").toLowerCase();
    locale = /(^|,)\s*nl/.test(accept) ? "nl" : "en";
  }
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/((?!api|_next|.*\\..*).*)"] };
