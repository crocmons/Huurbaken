import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getDict } from "@/i18n";
import { locales } from "@/i18n/config";
import { getLocale } from "@/lib/locale";
import { SITE } from "@/lib/seo";
import "../globals.css";

const fraunces = localFont({
  src: [
    { path: "../fonts/fraunces-latin-600-normal.woff2", weight: "600" },
    { path: "../fonts/fraunces-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-fraunces",
  display: "swap",
});
const inter = localFont({ src: "../fonts/inter-latin-wght-normal.woff2", variable: "--font-inter", weight: "100 900", display: "swap" });

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  applicationName: "Huurbaken",
};
export const viewport: Viewport = { themeColor: "#102A3C" };

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const locale = await getLocale(params);
  const d = getDict(locale);
  return (
    <html lang={locale} className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <a href="#main" className="absolute -left-[999px] z-[100] rounded-lg bg-beacon-400 px-4 py-2 font-semibold text-navy-900 focus:left-3 focus:top-3">{d.skip}</a>
        <Header locale={locale} labels={{ nav: d.nav, navLabel: d.navLabel, menu: d.menu, langLabel: d.langLabel, cta: d.cta }} />
        <main id="main">{children}</main>
        <Footer locale={locale} d={d} />
      </body>
    </html>
  );
}
