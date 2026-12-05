import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import type { Dict } from "@/i18n";
import { href, sectionHref, type Locale } from "@/i18n/config";

export function Footer({ locale, d }: { locale: Locale; d: Dict }) {
  const f = d.footer;
  const link = "text-navy-100 transition hover:text-beacon-400";
  return (
    <footer className="relative overflow-hidden bg-navy-950 pt-16 pb-8 text-navy-300">
      <div aria-hidden className="pointer-events-none absolute -top-40 right-0 size-[420px] rounded-full bg-beacon-400/10 blur-3xl" />
      <div className="wrap relative">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr]">
          <div>
            <Image src="/logo-light.svg" alt="Huurbaken" width={170} height={34} unoptimized className="mb-4 h-8 w-auto" />
            <p className="max-w-xs">{f.tag}</p>
          </div>
          <div>
            <h3 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.16em] !text-white">{f.explore}</h3>
            <ul className="grid gap-2.5">
              <li><Link className={link} href={sectionHref(locale, "how")}>{d.nav.how}</Link></li>
              <li><Link className={link} href={sectionHref(locale, "about")}>{d.nav.about}</Link></li>
              <li><Link className={link} href={sectionHref(locale, "faq")}>{d.nav.faq}</Link></li>
              <li><Link className={link} href={href(locale, "sell")}>{d.cta}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.16em] !text-white">{f.contact}</h3>
            <ul className="grid gap-2.5">
              <li className="flex items-center gap-2.5"><Mail size={16} className="text-beacon-400" /><a className={link} href="mailto:hallo@huurbaken.example">hallo@huurbaken.example</a></li>
              <li className="flex items-center gap-2.5"><Phone size={16} className="text-beacon-400" /><a className={link} href="tel:+49300000000">+49 30 0000 0000</a></li>
              <li className="flex items-center gap-2.5"><MapPin size={16} className="text-beacon-400" />Musterstraße 12, 10115 Berlin</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-sm">
          <span>{f.rights} · {f.demo}</span>
          <span className="flex gap-4">
            <Link className={link} href={href(locale, "privacy")}>{f.privacy}</Link>
            <Link className={link} href={href(locale, "imprint")}>{f.imprint}</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
