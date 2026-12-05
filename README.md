# Huurbaken

Bilingual (Dutch / English) lead-generation website for **Huurbaken GmbH**, a fictional German company that buys rented homes and buildings directly from owners. Primary goal: owners leave their details so Huurbaken can contact them. All content is test data.

## Stack
- **Next.js 16** (App Router) + **TypeScript** + **Tailwind CSS v4**, `motion` for animations, `lucide-react` icons
- **Backend:** Node route handler `POST /api/leads` (zod validation, honeypot, rate limit, delivery via Resend email and/or webhook)
- **i18n:** typed dictionaries (`src/i18n/nl.ts`, `en.ts`), `/nl` and `/en` routes, localized URLs (`/nl/zo-werkt-het` ↔ `/en/how-it-works`), working language switch, browser-language redirect on `/`, hreflang, sitemap, robots, OG tags
- Self-hosted fonts (no Google Fonts requests), no cookies except a language preference, original SVG artwork (no stock photos)

## Run
```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

## Lead delivery
Copy `.env.example` to `.env.local` and set one of:
- `RESEND_API_KEY` + `LEAD_TO_EMAIL` (+ `LEAD_FROM_EMAIL` with a verified domain) → email to your inbox
- `LEAD_WEBHOOK_URL` → JSON to Slack/Zapier/Make/n8n/CRM

With nothing set, submissions are logged to the server console (fine for local testing). The rate limiter is in-memory per instance; use a shared store (e.g. Upstash) for strict limits at scale.

## Deploy (Vercel, free)
Import the repo, set `NEXT_PUBLIC_SITE_URL` (your https URL) and the lead variables. HTTPS is automatic.

## Brand
In this repo, check the public and src/app folders to get those logo files mentioned below:
| | |
|---|---|
| Concept | "Baken" = beacon: a house with a light that guides owners to a fair exit |
| Logo | `public/logo.svg`, `logo-light.svg` (dark backgrounds), `logo-mark.svg` |
| Favicons | `src/app/icon.svg`, `favicon.ico`, `apple-icon.png`, `public/icon-192.png`, `icon-512.png` |
| Harbor Navy | `#102A3C` (950 `#081A27`, 800 `#183C52`) |
| Beacon Amber | `#F4A62A` (light `#FFC565`, dark `#DC8F12`) |
| Paper | `#F6F2EA` (alt `#EDE6D8`) |
| Sea Teal | `#1F6F78` |
| Fonts | **Fraunces** (headings) + **Inter** (body), both SIL OFL, in `src/app/fonts` |
