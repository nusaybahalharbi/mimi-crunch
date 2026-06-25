import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { siteConfig } from "@/lib/site";

// Self-hosted variable fonts (no external/build-time network dependency).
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

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Mimi Crunch — Homemade Granola",
    template: "%s · Mimi Crunch",
  },
  description: siteConfig.description,
  keywords: [
    "Mimi Crunch",
    "homemade granola",
    "granola",
    "healthy breakfast",
    "small batch granola",
    "premium granola",
    "order granola WhatsApp",
  ],
  authors: [{ name: "Mimi Crunch" }],
  creator: "Mimi Crunch",
  applicationName: "Mimi Crunch",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Mimi Crunch — Homemade Granola",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: "Mimi Crunch",
    locale: "en",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Mimi Crunch — Homemade Granola",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mimi Crunch — Homemade Granola",
    description: siteConfig.description,
    images: ["/og.png"],
  },
  icons: {
    icon: [{ url: "/logo.svg", type: "image/svg+xml" }],
    apple: "/logo.svg",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  category: "food",
};

export const viewport: Viewport = {
  themeColor: "#fff8f4",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FoodEstablishment",
  name: "Mimi Crunch",
  description: siteConfig.description,
  servesCuisine: "Granola",
  url: siteConfig.url,
  telephone: "+966560604424",
  image: `${siteConfig.url}/og.png`,
  priceRange: "$$",
  areaServed: "SA",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${nunito.variable}`}>
      <body className="antialiased">
        {children}
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
