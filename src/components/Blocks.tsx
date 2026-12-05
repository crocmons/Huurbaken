import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import type { ReactNode } from "react";
import type { Dict } from "@/i18n";
import { href, type Locale } from "@/i18n/config";
import { Reveal } from "./Reveal";
import { Skyline } from "./Skyline";

export function PageHero({ title, lede, children }: { title: string; lede?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy-900 pt-16 pb-28 text-navy-100 sm:pt-20 sm:pb-32">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_80%_at_85%_0%,rgba(244,166,42,0.22),transparent_65%)]" />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
      <Skyline className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full opacity-70" />
      <div className="wrap relative">
        <Reveal><h1 className="max-w-3xl text-4xl !text-white sm:text-5xl lg:text-6xl">{title}</h1></Reveal>
        {lede && <Reveal delay={0.1}><p className="mt-5 max-w-2xl text-lg text-navy-100 sm:text-xl">{lede}</p></Reveal>}
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, center, dark }: { eyebrow?: string; title: string; center?: boolean; dark?: boolean }) {
  return (
    <Reveal className={`mb-12 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <span className={`eyebrow mb-4 ${dark ? "!text-beacon-400" : ""}`}><span className="h-px w-8 bg-current" />{eyebrow}</span>}
      <h2 className={`text-3xl sm:text-4xl lg:text-[2.75rem] ${dark ? "!text-white" : ""}`}>{title}</h2>
    </Reveal>
  );
}

export function Steps({ d, dark }: { d: Dict; dark?: boolean }) {
  return (
    <div className="relative">
      <div aria-hidden className={`absolute top-[34px] right-[12%] left-[12%] hidden border-t-2 border-dashed lg:block ${dark ? "border-white/20" : "border-navy-900/20"}`} />
      <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {d.steps.map(([title, text], i) => (
          <li key={title} className="list-none">
            <Reveal delay={i * 0.08} className="h-full">
              <div className={`relative h-full rounded-3xl p-6 transition duration-300 hover:-translate-y-1 ${dark ? "bg-white/[0.06] ring-1 ring-white/10 hover:bg-white/[0.09]" : "bg-white shadow-[0_18px_40px_-28px_rgba(16,42,60,0.5)] ring-1 ring-navy-900/10"}`}>
                <span className="relative z-10 mb-5 grid size-[52px] place-items-center rounded-full bg-beacon-400 font-serif text-xl font-bold text-navy-900 shadow-[0_0_0_6px_rgba(244,166,42,0.18)]">{i + 1}</span>
                <h3 className={`mb-2 text-xl ${dark ? "!text-white" : ""}`}>{title}</h3>
                <p className={dark ? "text-navy-100" : "text-muted"}>{text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Faq({ items }: { items: string[][] }) {
  return (
    <div className="grid gap-3">
      {items.map(([q, a]) => (
        <details key={q} className="group rounded-2xl bg-white ring-1 ring-navy-900/10 transition open:shadow-[0_18px_40px_-28px_rgba(16,42,60,0.5)] open:ring-navy-900/25">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-lg font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
            {q}
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-paper-200 text-sea-600 transition group-open:rotate-45 group-open:bg-beacon-400 group-open:text-navy-900"><Plus size={18} /></span>
          </summary>
          <p className="px-6 pb-6 text-muted">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({ locale, d }: { locale: Locale; d: Dict }) {
  return (
    <section className="py-16 sm:py-24">
      <div className="wrap">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-navy-900 px-7 py-12 text-navy-100 sm:px-14 sm:py-16">
            <div aria-hidden className="absolute -top-24 -right-16 size-80 rounded-full bg-beacon-400/25 blur-3xl" />
            <div aria-hidden className="absolute -right-6 -bottom-6 size-40 animate-ring rounded-full border border-beacon-400/40" />
            <Skyline className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full opacity-30" />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
              <div>
                <h2 className="mb-3 text-3xl !text-white sm:text-4xl">{d.home.ctaTitle}</h2>
                <p className="max-w-xl text-lg">{d.home.ctaText}</p>
              </div>
              <Link href={href(locale, "sell")} className="btn btn-primary">{d.cta} <ArrowRight size={18} /></Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
