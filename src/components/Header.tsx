"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import clsx from "clsx";
import { href, pageFromPath, sectionHref, type Locale, type SectionKey } from "@/i18n/config";

type Labels = { nav: { how: string; about: string; faq: string }; navLabel: string; menu: string; langLabel: string; cta: string };

export function Header({ locale, labels }: { locale: Locale; labels: Labels }) {
  const pathname = usePathname();
  const page = pageFromPath(pathname);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const other: Locale = locale === "nl" ? "en" : "nl";

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const items: { key: SectionKey; label: string }[] = [
    { key: "how", label: labels.nav.how },
    { key: "about", label: labels.nav.about },
    { key: "faq", label: labels.nav.faq },
  ];

  const langSwitch = (
    <div role="group" aria-label={labels.langLabel} className="inline-flex overflow-hidden rounded-full border-[1.5px] border-navy-900 text-[13px] font-semibold">
      {(["nl", "en"] as const).map((l) =>
        l === locale ? (
          <span key={l} aria-current="true" className="bg-navy-900 px-3 py-2 text-paper-100">{l.toUpperCase()}</span>
        ) : (
          <Link key={l} href={href(l, page)} hrefLang={l} lang={l} onClick={() => (document.cookie = `huurbaken-lang=${l}; path=/; max-age=31536000; samesite=lax`)} className="px-3 py-2 text-navy-900 transition hover:bg-paper-200">
            {l.toUpperCase()}
          </Link>
        ),
      )}
    </div>
  );

  return (
    <header className={clsx("sticky top-0 z-50 border-b backdrop-blur-xl transition-all", scrolled ? "border-navy-900/10 bg-paper-100/85 shadow-[0_8px_30px_-18px_rgba(16,42,60,0.5)]" : "border-transparent bg-paper-100/70")}>
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <Link href={href(locale)} aria-label="Huurbaken" className="shrink-0">
          <Image src="/logo.svg" alt="Huurbaken" width={170} height={34} priority unoptimized className="h-8 w-auto sm:h-9" />
        </Link>
        <nav aria-label={labels.navLabel} className="hidden items-center gap-8 lg:flex">
          {items.map((i) => (
            <Link key={i.key} href={sectionHref(locale, i.key)} className="relative py-2 font-medium text-navy-900 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[3px] after:origin-left after:rounded-full after:bg-beacon-400 after:transition-transform after:scale-x-0 hover:after:scale-x-100">
              {i.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {langSwitch}
          <Link href={href(locale, "sell")} className="btn btn-primary hidden !min-h-11 !px-5 !py-2 lg:inline-flex">{labels.cta}</Link>
          <button type="button" aria-expanded={open} aria-controls="mobile-nav" aria-label={labels.menu} onClick={() => setOpen((v) => !v)} className="grid size-11 cursor-pointer place-items-center rounded-xl text-navy-900 hover:bg-paper-200 lg:hidden">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-nav" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden border-t border-navy-900/10 bg-paper-100 lg:hidden">
            <div className="wrap flex flex-col py-3">
              {items.map((i) => (
                <Link key={i.key} href={sectionHref(locale, i.key)} onClick={() => setOpen(false)} className="border-b border-navy-900/10 py-4 text-lg font-medium text-navy-900">{i.label}</Link>
              ))}
              <Link href={href(locale, "sell")} className="btn btn-primary mt-4 mb-2">{labels.cta} <ArrowRight size={18} /></Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
