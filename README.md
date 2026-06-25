# Mimi Crunch — Homemade Granola 🍯

A warm, premium, mobile-first landing page for **Mimi Crunch**, built to do one
thing well: get visitors to order on WhatsApp.

Built with **Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · shadcn/ui ·
Lucide**. Production-ready and deploys to Vercel with no changes.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel, **New Project → Import** the repo.
3. Framework preset is auto-detected (Next.js). Click **Deploy**. Done.

No environment variables are required.

## Make it yours (2-minute checklist)

| What | Where |
| --- | --- |
| **WhatsApp number / message** | `src/lib/site.ts` — edit `WHATSAPP_DISPLAY`, `WHATSAPP_E164`, `WHATSAPP_MESSAGE`. Updates the hero button, order section, floating button, and footer everywhere. |
| **Your real logo** | See below. |
| **Brand colours** | `src/app/globals.css` → the `@theme` block. Edit the hex values to match your logo and the whole site re-skins. |
| **Live domain** | `src/lib/site.ts` → `url` (used for SEO, sitemap, Open Graph). |
| **Social share image** | Add `public/og.png` (1200×630). |

### Swapping in the real logo

The site ships with a hand-drawn vector granola-bowl placeholder. Two options:

- **Use your image file:** drop it in `public/` (e.g. `logo.png`), then in
  `src/components/Logo.tsx` replace `<BowlMark />` with
  `<Image src="/logo.png" alt="Mimi Crunch" width={56} height={56} priority />`
  (import `Image from "next/image"`). Also replace `public/logo.svg` so the
  favicon/OG match.
- **Keep the vector:** adjust the colours inside `src/components/Logo.tsx`
  (and `public/logo.svg`) to match your logo.

## WhatsApp link

Number `0560604424` is wired as the Saudi international form `966560604424`,
opening WhatsApp pre-filled with: *“Hi Mimi Crunch! I'd like to place an order.”*

## Structure

```
src/
  app/            layout (SEO + fonts), page, globals.css, sitemap, robots
  components/
    ui/button.tsx          shadcn button (brand-themed)
    Logo.tsx               bowl mark + wordmark
    site/                  Header, Hero, About, WhyMimi, OrderCTA,
                           Footer, FloatingWhatsApp, Decorations, Reveal
  lib/            site config + utils
```

Accessibility & performance baked in: keyboard focus styles, reduced-motion
support, semantic landmarks, optimised fonts via `next/font`, and JSON-LD
structured data for search engines.
