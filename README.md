# Mimi Crunch — Homemade Granola 🍯

A warm, premium, **fully bilingual (English / العربية)** boutique landing page for
**Mimi Crunch**, built to do one thing well: get visitors to order on WhatsApp.

Built with **Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · shadcn/ui ·
Lucide**. Production-ready, deploys to Vercel with no changes.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Deploy to Vercel

Push to GitHub → **New Project → Import** in Vercel → **Deploy**. No env vars.

## ⚠️ The logo is a placeholder

The official logo file didn't arrive with the brief, so the site currently uses a
**temporary vector granola-bowl placeholder** wired into every placement (nav, hero,
footer, favicon, OG image, loading screen, structured data). To drop in the real logo:

- **Image file:** put it in `public/` (e.g. `logo.png`), then in
  `src/components/Logo.tsx` replace `<BowlMark/>` with
  `<Image src="/logo.png" alt="Mimi Crunch" width={56} height={56} priority />`.
  Also replace `public/logo.svg` **and** `src/app/icon.svg` so the favicon, Open
  Graph image and structured data match.
- **Keep a vector:** edit the colours inside `src/components/Logo.tsx`.

## Make it yours

| What | Where |
| --- | --- |
| **All text (EN + AR)** | `src/lib/i18n.ts` — single source of truth for every string. |
| **WhatsApp number / message** | `src/lib/i18n.ts` → `WHATSAPP_E164`, `WHATSAPP_DISPLAY`, `WHATSAPP_MESSAGES`. Updates every order button. |
| **Brand colours** | `src/app/globals.css` → the `@theme` block. Edit the hex values to match the official logo and the whole site re-skins. |
| **Live domain** | `SITE_URL` in `src/app/layout.tsx`, `robots.ts`, `sitemap.ts`. |

## Bilingual / RTL

- Language switcher in the nav (desktop + mobile). Switching updates the **entire
  interface instantly** and persists across visits.
- Arabic renders **right-to-left** with elegant Arabic type (Amiri + Tajawal);
  English is left-to-right (Fraunces + Nunito Sans).
- The WhatsApp pre-filled message and all copy switch with the language.

## Sections

Hero · About · Our Granola (Classic Granola, ingredients, **No Added Sugar** seal) ·
Why Mimi Crunch · Contact / Order · Footer — plus a branded loading screen and an
always-visible floating WhatsApp button.

## Built-in quality

- **Mobile-first**, no horizontal scroll, iPhone notch + home-indicator safe areas
  (`viewport-fit=cover` + safe-area padding), large touch targets.
- **Self-hosted fonts** (no Google/build-time network dependency) for speed + privacy.
- Static pre-render, optimised fonts, JSON-LD `FoodEstablishment`, generated
  `sitemap.xml` / `robots.txt`, dynamic Open Graph image, favicon.
- Keyboard focus styles, `prefers-reduced-motion` respected, semantic landmarks.

## Structure

```
src/
  app/         layout (fonts + SEO + JSON-LD), page, globals.css,
               icon.svg, opengraph-image.tsx, sitemap.ts, robots.ts, fonts/
  components/
    ui/button.tsx              shadcn button (brand-themed)
    Logo.tsx                   bowl mark + bilingual wordmark (PLACEHOLDER)
    i18n/                      LanguageProvider, LanguageSwitcher
    site/                      Header, Hero, About, Granola, WhyMimi, Contact,
                               Footer, FloatingWhatsApp, LoadingScreen,
                               NoSugarBadge, Decorations, Reveal, WhatsAppIcon
  lib/         i18n.ts (all content + WhatsApp), utils.ts
```
