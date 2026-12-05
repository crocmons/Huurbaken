import Link from "next/link";
import { Check } from "lucide-react";
import { getDict } from "@/i18n";
import { href } from "@/i18n/config";
import { getLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return pageMetadata(await getLocale(params), "thanks");
}

export default async function Thanks({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await getLocale(params);
  const x = getDict(locale).thanks;
  return (
    <section className="relative overflow-hidden py-24 text-center sm:py-32">
      <div aria-hidden className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(50%_100%_at_50%_0%,rgba(244,166,42,0.25),transparent_70%)]" />
      <div className="wrap relative">
        <div className="relative mx-auto mb-8 grid size-24 place-items-center">
          <span className="absolute inset-0 animate-ring rounded-full bg-beacon-400/40" />
          <span className="relative grid size-24 place-items-center rounded-full bg-navy-900 text-beacon-400 shadow-xl"><Check size={44} strokeWidth={3} /></span>
        </div>
        <h1 className="mx-auto mb-4 max-w-2xl text-4xl sm:text-5xl">{x.h1}</h1>
        <p className="mx-auto max-w-xl text-lg text-muted">{x.text}</p>
        <p className="mx-auto mt-6 max-w-md rounded-r-xl border-l-4 border-beacon-400 bg-white px-5 py-4 text-left text-sm text-muted">{x.demo}</p>
        <Link href={href(locale)} className="btn btn-primary mt-8">{x.back}</Link>
      </div>
    </section>
  );
}
