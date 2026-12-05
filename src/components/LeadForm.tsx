"use client";
import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Loader2, ShieldCheck } from "lucide-react";
import type { Dict } from "@/i18n";
import { href, type Locale } from "@/i18n/config";

export type LeadFormText = {
  form: Dict["form"];
  sell: Dict["sell"];
  quick: { submit: string; note: string; more: string };
  privacyHref: string;
};

function Field({ id, label, optional, children }: { id: string; label: string; optional?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="label">{label}{optional && <span className="ml-1.5 font-normal text-muted">{optional}</span>}</label>
      {children}
    </div>
  );
}

export function LeadForm({ locale, variant, t }: { locale: Locale; variant: "quick" | "full"; t: LeadFormText }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const { form: f, sell: s } = t;
  const full = variant === "full";
  const p = full ? "f" : "q";

  const consentLabel = f.consent.split("{privacy}");
  const consentText = f.consent.match(/^(.*)<a href="\{privacy\}">(.*)<\/a>(.*)$/s);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    let first: HTMLElement | null = null;
    for (const el of Array.from(form.elements) as HTMLInputElement[]) {
      if (!el.name || el.name === "website" || typeof el.checkValidity !== "function") continue;
      if (el.checkValidity()) el.removeAttribute("aria-invalid");
      else { el.setAttribute("aria-invalid", "true"); first ??= el; }
    }
    if (first) {
      setError((first as HTMLInputElement).type === "email" && (first as HTMLInputElement).value ? f.invalidEmail : f.required);
      first.focus();
      return;
    }
    const data = Object.fromEntries(new FormData(form).entries());
    setSending(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, consent: data.consent === "yes", form: full ? "full-lead" : "quick-lead", lang: locale }),
      });
      if (!res.ok) throw new Error(String(res.status));
      router.push(href(locale, "thanks"));
    } catch {
      setError(f.error);
      setSending(false);
    }
  }

  const select = (id: string, label: string, opts: Record<string, string>, required = false, autoComplete?: string) => (
    <Field id={`${p}-${id}`} label={label} optional={required ? undefined : f.optional}>
      <select id={`${p}-${id}`} name={id} required={required} autoComplete={autoComplete} defaultValue="" className="input appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23102A3C%22 stroke-width=%222.5%22 stroke-linecap=%22round%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_14px_center] bg-no-repeat pr-10">
        <option value="">{required ? f.choose : "—"}</option>
        {Object.entries(opts).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </Field>
  );
  const input = (id: string, label: string, o: { type?: string; required?: boolean; ac?: string; ph?: string; min?: number } = {}) => (
    <Field id={`${p}-${id}`} label={label} optional={o.required ? undefined : f.optional}>
      <input id={`${p}-${id}`} name={id} type={o.type ?? "text"} required={o.required} autoComplete={o.ac} placeholder={o.ph} min={o.min} inputMode={o.type === "number" ? "numeric" : undefined} className="input" />
    </Field>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] size-px opacity-0" />
      {full && <h3 className="border-b border-navy-900/10 pb-3 text-xl">{s.s1}</h3>}
      {full && (
        <>
          {select("property_type", s.type, s.types, true)}
          <div className="grid gap-5 sm:grid-cols-2">{select("country", s.country, s.countries, false, "country")}{input("city", f.city, { required: true, ac: "address-level2" })}</div>
          <div className="grid gap-5 sm:grid-cols-2">{input("postcode", s.postcode, { ac: "postal-code" })}{input("street", s.street, { ac: "street-address" })}</div>
          <div className="grid gap-5 sm:grid-cols-2">{input("units", s.units, { type: "number", min: 1 })}{select("rented", s.rented, s.rentedOpts)}</div>
          {input("monthly_rent", s.rent, { ph: s.rentPh })}
          <h3 className="mt-2 border-b border-navy-900/10 pb-3 text-xl">{s.s2}</h3>
        </>
      )}
      {input("name", f.name, { required: true, ac: "name" })}
      {full ? (
        <div className="grid gap-5 sm:grid-cols-2">{input("email", f.email, { type: "email", required: true, ac: "email" })}{input("phone", f.phone, { type: "tel", ac: "tel" })}</div>
      ) : (
        <>
          {input("email", f.email, { type: "email", required: true, ac: "email" })}
          <div className="grid gap-5 sm:grid-cols-2">{input("phone", f.phone, { type: "tel", ac: "tel" })}{input("city", f.city, { required: true, ac: "address-level2" })}</div>
        </>
      )}
      {full && (
        <>
          {select("contact_by", s.contactBy, s.contactOpts)}
          <Field id="f-message" label={s.message} optional={f.optional}>
            <textarea id="f-message" name="message" rows={4} placeholder={s.messagePh} className="input min-h-28 resize-y" />
          </Field>
        </>
      )}
      <label htmlFor={`${p}-consent`} className="flex cursor-pointer items-start gap-3 text-sm text-muted">
        <input id={`${p}-consent`} name="consent" type="checkbox" value="yes" required className="mt-0.5 size-5 shrink-0 cursor-pointer accent-navy-900" />
        <span>
          {consentText ? <>{consentText[1]}<Link href={t.privacyHref} className="font-medium text-sea-600 underline underline-offset-2">{consentText[2]}</Link>{consentText[3]}</> : consentLabel.join("")}
        </span>
      </label>
      <p role="alert" className="min-h-6 text-sm font-semibold text-red-700">{error}</p>
      <button type="submit" disabled={sending} className="btn btn-primary w-full">
        {sending ? <><Loader2 size={18} className="animate-spin" />{f.sending}</> : <>{full ? s.submit : t.quick.submit}<ArrowRight size={18} /></>}
      </button>
      {!full && (
        <p className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
          <ShieldCheck size={16} className="text-sea-600" />{t.quick.note}
          <Link href={href(locale, "sell")} className="font-medium text-sea-600 underline underline-offset-2">{t.quick.more}</Link>
        </p>
      )}
    </form>
  );
}
