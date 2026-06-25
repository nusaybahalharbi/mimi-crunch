"use client";

import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { useLang } from "@/components/i18n/LanguageProvider";

/** Always-visible floating WhatsApp action, respecting the iPhone safe area. */
export function FloatingWhatsApp() {
  const { t, whatsapp } = useLang();

  return (
    <a
      href={whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.hero.order}
      className="group fixed bottom-safe end-5 z-50 flex items-center sm:end-7"
    >
      <span className="pointer-events-none max-w-0 overflow-hidden whitespace-nowrap rounded-full bg-cocoa-deep/90 text-sm font-semibold text-cream opacity-0 transition-all duration-300 group-hover:mx-2.5 group-hover:max-w-[220px] group-hover:px-4 group-hover:py-2 group-hover:opacity-100">
        {t.hero.order}
      </span>

      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_12px_30px_-6px_rgba(37,211,102,0.7)] transition-transform duration-300 group-hover:scale-110 group-active:scale-95 sm:h-16 sm:w-16">
        <span className="animate-pulse-ring absolute inset-0 rounded-full bg-whatsapp" />
        <WhatsAppIcon className="relative h-7 w-7 sm:h-8 sm:w-8" />
      </span>
    </a>
  );
}
