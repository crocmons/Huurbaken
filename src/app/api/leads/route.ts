import { NextResponse } from "next/server";
import { z } from "zod";

export const runtime = "nodejs";

const opt = (max: number) => z.string().trim().max(max).default("");

const leadSchema = z.object({
  form: z.enum(["quick-lead", "full-lead"]),
  lang: z.enum(["nl", "en"]),
  name: z.string().trim().min(2).max(120),
  email: z.email().max(200),
  phone: opt(40),
  city: z.string().trim().min(2).max(120),
  property_type: opt(40),
  country: opt(20),
  postcode: opt(20),
  street: opt(160),
  units: opt(10),
  rented: opt(20),
  monthly_rent: opt(40),
  contact_by: opt(20),
  message: opt(2000),
  consent: z.literal(true),
  website: z.string().max(200).optional(), // honeypot: real users never fill this in
});
type Lead = z.infer<typeof leadSchema>;

// Best-effort in-memory rate limit (per server instance): 5 submissions / 10 min / IP.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

function toText(lead: Lead) {
  const rows: [string, string][] = [
    ["Name", lead.name], ["Email", lead.email], ["Phone", lead.phone], ["Language", lead.lang],
    ["Property type", lead.property_type], ["Country", lead.country], ["City", lead.city], ["Postcode", lead.postcode],
    ["Street", lead.street], ["Units", lead.units], ["Rented", lead.rented], ["Monthly rent", lead.monthly_rent],
    ["Preferred contact", lead.contact_by], ["Message", lead.message], ["Form", lead.form],
  ];
  return rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
}

/** Delivers the lead through Resend (email) and/or a webhook. Without configuration it is logged (dev). */
async function deliver(lead: Lead): Promise<boolean> {
  const { RESEND_API_KEY, LEAD_TO_EMAIL, LEAD_FROM_EMAIL, LEAD_WEBHOOK_URL } = process.env;
  let configured = false;
  let ok = true;

  if (RESEND_API_KEY && LEAD_TO_EMAIL) {
    configured = true;
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: LEAD_FROM_EMAIL ?? "Huurbaken <onboarding@resend.dev>",
        to: [LEAD_TO_EMAIL],
        reply_to: lead.email,
        subject: `New owner lead: ${lead.name} (${lead.city})`,
        text: toText(lead),
      }),
    }).catch(() => null);
    ok &&= !!res?.ok;
  }

  if (LEAD_WEBHOOK_URL) {
    configured = true;
    const res = await fetch(LEAD_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, text: toText(lead), receivedAt: new Date().toISOString() }),
    }).catch(() => null);
    ok &&= !!res?.ok;
  }

  if (!configured) console.log("[lead] no delivery channel configured, logging instead:\n" + toText(lead));
  return ok;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "validation", fields: Object.keys(z.flattenError(parsed.error).fieldErrors) }, { status: 422 });
  }
  if (parsed.data.website) return NextResponse.json({ ok: true }); // bot: pretend success, deliver nothing

  const delivered = await deliver(parsed.data);
  if (!delivered) return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
