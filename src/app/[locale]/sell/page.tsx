import { Clock, Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/Blocks";
import { LeadForm } from "@/components/LeadForm";
import { Reveal } from "@/components/Reveal";
import { getDict } from "@/i18n";
import { href } from "@/i18n/config";
import { getLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return pageMetadata(await getLocale(params), "sell");
}

export default async function Sell({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await getLocale(params);
  const d = getDict(locale);
  const s = d.sell;
  const t = { form: d.form, sell: s, quick: { submit: d.home.submit, note: d.home.note, more: d.home.more }, privacyHref: href(locale, "privacy") };
  return (
    <>
      <PageHero title={s.h1} lede={s.lede} />
      <section className="relative z-10 -mt-14 pb-20 sm:pb-28">
        <div className="wrap grid items-start gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal><div className="rounded-[1.75rem] bg-white p-6 shadow-[0_30px_60px_-30px_rgba(16,42,60,0.45)] ring-1 ring-navy-900/10 sm:p-10"><LeadForm locale={locale} variant="full" t={t} /></div></Reveal>
          <Reveal delay={0.1}>
            <aside className="grid gap-6 lg:sticky lg:top-28">
              <div className="rounded-3xl bg-navy-900 p-8 text-navy-100">
                <h2 className="mb-5 text-2xl !text-white">{s.nextTitle}</h2>
                <ol className="grid gap-4">
                  {s.next.map((x, i) => (
                    <li key={x} className="flex items-start gap-4"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-beacon-400 font-serif font-bold text-navy-900">{i + 1}</span><span className="pt-0.5">{x}</span></li>
                  ))}
                </ol>
              </div>
              <div className="rounded-3xl bg-white p-8 ring-1 ring-navy-900/10">
                <h3 className="mb-4 text-xl">{s.contactTitle}</h3>
                <ul className="grid gap-3">
                  <li className="flex items-center gap-3"><Mail size={18} className="text-sea-600" /><a className="font-medium text-navy-900 hover:underline" href="mailto:hallo@huurbaken.example">hallo@huurbaken.example</a></li>
                  <li className="flex items-center gap-3"><Phone size={18} className="text-sea-600" /><a className="font-medium text-navy-900 hover:underline" href="tel:+49300000000">+49 30 0000 0000</a></li>
                  <li className="flex items-center gap-3 text-muted"><Clock size={18} className="text-sea-600" />{d.home.promise[0][0]}</li>
                </ul>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  );
}
