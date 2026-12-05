import { PageHero } from "@/components/Blocks";
import { getDict } from "@/i18n";
import { getLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return pageMetadata(await getLocale(params), "imprint");
}

export default async function Imprint({ params }: { params: Promise<{ locale: string }> }) {
  const p = getDict(await getLocale(params)).imprint;
  return (
    <>
      <PageHero title={p.h1} lede={p.lede} />
      <section className="py-16 sm:py-24">
        <div className="wrap max-w-3xl">
          <p className="mb-8 rounded-r-xl border-l-4 border-beacon-400 bg-white px-5 py-4 text-muted">{p.note}</p>
          <dl className="divide-y divide-navy-900/10 rounded-3xl bg-white ring-1 ring-navy-900/10">
            {p.rows.map(([k, v]) => (<div key={k} className="grid gap-1 px-6 py-4 sm:grid-cols-[200px_1fr]"><dt className="font-semibold text-navy-900">{k}</dt><dd className="text-muted">{v}</dd></div>))}
          </dl>
        </div>
      </section>
    </>
  );
}
