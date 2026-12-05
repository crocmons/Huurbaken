import { PageHero } from "@/components/Blocks";
import { getDict } from "@/i18n";
import { getLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return pageMetadata(await getLocale(params), "privacy");
}

export default async function Privacy({ params }: { params: Promise<{ locale: string }> }) {
  const p = getDict(await getLocale(params)).privacy;
  return (
    <>
      <PageHero title={p.h1} lede={p.lede} />
      <section className="py-16 sm:py-24">
        <div className="wrap max-w-3xl">
          <p className="mb-8 rounded-r-xl border-l-4 border-beacon-400 bg-white px-5 py-4 text-muted">{p.note}</p>
          {p.sections.map(([h, b]) => (<div key={h} className="mb-8"><h2 className="mb-2 text-2xl">{h}</h2><p className="text-muted">{b}</p></div>))}
        </div>
      </section>
    </>
  );
}
