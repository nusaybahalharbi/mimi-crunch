import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import { LoadingScreen } from "@/components/site/LoadingScreen";
import { WHATSAPP_DISPLAY } from "@/lib/i18n";

const SITE_URL = "https://mimicrunch.com";

// Self-hosted fonts (no external/build-time network dependency).
const fraunces = localFont({
  src: "./fonts/Fraunces-Variable.woff2",
  weight: "400 700",
  variable: "--font-fraunces",
  display: "swap",
});
const nunito = localFont({
  src: "./fonts/NunitoSans-Variable.woff2",
  weight: "400 800",
  variable: "--font-nunito",
  display: "swap",
});
const amiri = localFont({
  src: [
    { path: "./fonts/Amiri-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Amiri-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-amiri",
  display: "swap",
});
const tajawal = localFont({
  src: [
    { path: "./fonts/Tajawal-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Tajawal-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Tajawal-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-tajawal",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mimi Crunch — Homemade Granola",
    template: "%s · Mimi Crunch",
  },
  description:
    "Freshly baked homemade granola from Mimi Crunch — small batches, premium ingredients, no added sugar. Order directly on WhatsApp.",
  keywords: [
    "Mimi Crunch",
    "homemade granola",
    "granola",
    "no added sugar granola",
    "healthy breakfast",
    "small batch granola",
    "premium granola",
    "جرانولا",
    "جرانولا منزلية",
    "order granola WhatsApp",
  ],
  authors: [{ name: "Mimi Crunch" }],
  creator: "Mimi Crunch",
  applicationName: "Mimi Crunch",
  alternates: {
    canonical: "/",
    languages: { en: "/", ar: "/" },
  },
  openGraph: {
    type: "website",
    title: "Mimi Crunch — Homemade Granola",
    description:
      "Freshly baked homemade granola — small batches, premium ingredients, no added sugar. Order on WhatsApp.",
    url: SITE_URL,
    siteName: "Mimi Crunch",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mimi Crunch — Homemade Granola",
    description:
      "Freshly baked homemade granola — small batches, premium ingredients, no added sugar.",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  category: "food",
};

export const viewport: Viewport = {
  themeColor: "#fdf6ee",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FoodEstablishment",
  name: "Mimi Crunch",
  description:
    "Freshly baked homemade granola — small batches, premium ingredients, no added sugar.",
  servesCuisine: "Granola",
  url: SITE_URL,
  telephone: WHATSAPP_DISPLAY,
  image: `${SITE_URL}/icon.svg`,
  logo: `${SITE_URL}/icon.svg`,
  priceRange: "$$",
  areaServed: "SA",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${fraunces.variable} ${nunito.variable} ${amiri.variable} ${tajawal.variable}`}
    >
      <body className="antialiased">
        <LanguageProvider>
          <LoadingScreen />
          {children}
        </LanguageProvider>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
