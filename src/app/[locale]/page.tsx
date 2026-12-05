import { Check, Clock, Banknote, CalendarCheck, House, Scale, Zap } from "lucide-react";
import { CtaBand, Faq, SectionHead, Steps } from "@/components/Blocks";
import { LeadForm } from "@/components/LeadForm";
import { Reveal } from "@/components/Reveal";
import { Skyline } from "@/components/Skyline";
import { getDict } from "@/i18n";
import { href } from "@/i18n/config";
import { getLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return pageMetadata(await getLocale(params), "home");
}

const whyIcons = { bolt: Zap, scale: Scale, home: House } as const;
const promiseIcons = [Clock, Banknote, CalendarCheck];

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await getLocale(params);
  const d = getDict(locale);
  const h = d.home;
  const hw = d.how;
  const a = d.about;
  const [lead, accent] = h.h1.split(/(?<=\.)\s+/);
  const formText = { form: d.form, sell: d.sell, quick: { submit: h.submit, note: h.note, more: h.more }, privacyHref: href(locale, "privacy") };
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: d.faq.map(([q, ans]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: ans } })) };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 pt-14 pb-44 text-navy-100 sm:pt-20 sm:pb-56 lg:pt-24">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(55%_60%_at_82%_18%,rgba(244,166,42,0.28),transparent_70%),radial-gradient(50%_60%_at_0%_100%,rgba(31,111,120,0.35),transparent_70%)]" />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <Skyline className="pointer-events-none absolute inset-x-0 bottom-0 h-56 w-full sm:h-72" />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <Reveal>
              <span className="mb-6 inline-flex items-center gap-2.5 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/15 backdrop-blur">
                <span className="relative flex size-2.5"><span className="absolute inset-0 animate-ring rounded-full bg-beacon-400" /><span className="relative size-2.5 rounded-full bg-beacon-400" /></span>
                {h.eyebrow}
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="text-[2.5rem] !text-white sm:text-6xl lg:text-[4.25rem]">
                {lead} <span className="bg-gradient-to-r from-beacon-300 to-beacon-400 bg-clip-text italic text-transparent">{accent}</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}><p className="mt-6 max-w-xl text-lg text-navy-100 sm:text-xl">{h.lede}</p></Reveal>
            <Reveal delay={0.24}>
              <ul className="mt-8 grid gap-3">
                {h.ticks.map((x) => (
                  <li key={x} className="flex items-start gap-3 text-white">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-beacon-400 text-navy-900"><Check size={15} strokeWidth={3.2} /></span>{x}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <div className="relative">
              <div aria-hidden className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-beacon-400/40 to-sea-600/30 blur-2xl" />
              <div className="rounded-[1.75rem] bg-white/95 p-6 shadow-2xl ring-1 ring-white/40 backdrop-blur sm:p-8">
                <h2 className="mb-1 text-2xl">{h.cardTitle}</h2>
                <p className="mb-6 text-muted">{h.cardSub}</p>
                <LeadForm locale={locale} variant="quick" t={formText} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Promise strip, overlapping the hero */}
      <section className="relative z-10 -mt-20 sm:-mt-24">
        <div className="wrap">
          <Reveal>
            <div className="grid divide-y divide-navy-900/10 overflow-hidden rounded-3xl bg-white shadow-[0_30px_60px_-30px_rgba(16,42,60,0.45)] ring-1 ring-navy-900/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {h.promise.map(([big, small], i) => {
                const Icon = promiseIcons[i];
                return (
                  <div key={big} className="flex items-center gap-4 p-6 sm:p-8">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-navy-900 text-beacon-400"><Icon size={24} /></span>
                    <div><strong className="block font-serif text-2xl text-navy-900">{big}</strong><span className="text-sm text-muted">{small}</span></div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why */}
      <section className="py-20 sm:py-28">
        <div className="wrap">
          <SectionHead eyebrow={h.whyEyebrow} title={h.whyTitle} />
          <div className="grid gap-5 md:grid-cols-3">
            {h.why.map(([title, text, icon], i) => {
              const Icon = whyIcons[icon as keyof typeof whyIcons];
              return (
                <Reveal key={title} delay={i * 0.1}>
                  <div className="group h-full rounded-3xl bg-white p-8 ring-1 ring-navy-900/10 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_50px_-30px_rgba(16,42,60,0.5)]">
                    <span className="mb-6 grid size-14 place-items-center rounded-2xl bg-navy-900 text-beacon-400 transition group-hover:rotate-[-6deg] group-hover:scale-105"><Icon size={28} /></span>
                    <h3 className="mb-3 text-2xl">{title}</h3>
                    <p className="text-muted">{text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* How */}
      <section id="how" className="relative scroll-mt-20 overflow-hidden bg-navy-900 py-20 sm:py-28">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(45%_60%_at_100%_0%,rgba(244,166,42,0.18),transparent_70%)]" />
        <div className="wrap relative">
          <SectionHead dark eyebrow={h.stepsEyebrow} title={h.stepsTitle} />
          <Steps d={d} dark />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl bg-white p-8 sm:p-10">
                <h3 className="mb-3 text-2xl sm:text-3xl">{hw.needTitle}</h3>
                <p className="mb-6 text-muted">{hw.needText}</p>
                <ul className="grid gap-3">
                  {hw.need.map((x) => (
                    <li key={x} className="flex items-start gap-3"><span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-beacon-400 text-navy-900"><Check size={14} strokeWidth={3.2} /></span>{x}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-3xl bg-white/6 p-8 ring-1 ring-white/10 sm:p-10">
                <h3 className="mb-3 text-2xl text-white! sm:text-3xl">{hw.tenantsTitle}</h3>
                <p className="text-lg text-navy-100">{hw.tenantsText}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What we buy */}
      <section className="py-20 sm:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow mb-4"><span className="h-px w-8 bg-current" />{h.buyEyebrow}</span>
            <h2 className="mb-5 text-3xl sm:text-4xl lg:text-[2.75rem]">{h.buyTitle}</h2>
            <p className="max-w-md text-lg text-muted">{h.buyNote}</p>
          </Reveal>
          <ul className="grid gap-3 sm:grid-cols-2">
            {h.buy.map((x, i) => (
              <Reveal key={x} delay={i * 0.06}>
                <li className="flex h-full list-none items-center gap-3 rounded-2xl bg-white px-5 py-4 font-medium text-navy-900 ring-1 ring-navy-900/10 transition hover:-translate-y-0.5 hover:ring-beacon-400">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-paper-200 text-sea-600"><Check size={16} strokeWidth={3} /></span>{x}
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-20 py-20 sm:py-28">
        <div className="wrap">
          <SectionHead title={a.h1} />
          <p className="-mt-6 mb-12 max-w-2xl text-lg text-muted">{a.lede}</p>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal><h3 className="text-3xl sm:text-4xl">{a.storyTitle}</h3></Reveal>
            <Reveal delay={0.1}><div className="grid gap-5 text-lg text-muted">{a.story.map((p) => <p key={p}>{p}</p>)}</div></Reveal>
          </div>
          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {a.values.map(([title, text], i) => (
              <Reveal key={title} delay={i * 0.1}>
                <div className="h-full rounded-3xl bg-white p-8 ring-1 ring-navy-900/10">
                  <span className="mb-4 block font-serif text-5xl font-bold text-beacon-400">0{i + 1}</span>
                  <h3 className="mb-2 text-2xl">{title}</h3><p className="text-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 rounded-r-xl border-l-4 border-beacon-400 bg-white px-5 py-4 text-muted">{a.demo}</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 bg-paper-200/70 py-20 sm:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <h2 className="mb-4 text-3xl sm:text-4xl">{h.faqTitle}</h2>
            <p className="max-w-md text-muted">{d.faqLede}</p>
          </Reveal>
          <Reveal delay={0.1}><Faq items={d.faq} /></Reveal>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <CtaBand locale={locale} d={d} />
    </>
  );
}
