"use client";

import { Button } from "@/components/ui/button";
import { BowlMark } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { HeroAmbience, Scallop } from "@/components/site/Decorations";
import { useLang } from "@/components/i18n/LanguageProvider";

export function Hero() {
  const { t, whatsapp } = useLang();

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pb-24 pt-32 text-center"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ background: "radial-gradient(120% 90% at 50% -10%, #ffeef0 0%, #fdf6ee 46%, #fdf6ee 100%)" }}
      />
      <div aria-hidden="true" className="absolute -left-24 top-10 -z-10 h-80 w-80 rounded-full bg-rose/45 blur-[90px]" />
      <div aria-hidden="true" className="absolute -right-20 top-40 -z-10 h-72 w-72 rounded-full bg-oat/45 blur-[90px]" />

      <HeroAmbience />

      <span
        className="mb-8 inline-flex items-center gap-2 rounded-full border border-rose/50 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-berry shadow-sm backdrop-blur-sm"
        style={{ animation: "rise 0.8s cubic-bezier(0.16,1,0.3,1) both" }}
      >
        {t.hero.eyebrow}
      </span>

      {/* large logo */}
      <div className="relative mb-7" style={{ animation: "rise 0.9s 0.05s cubic-bezier(0.16,1,0.3,1) both" }}>
        <div className="absolute inset-0 -z-10 scale-125 rounded-full bg-white/60 blur-2xl" />
        <div className="grid h-28 w-28 place-items-center rounded-full bg-white/80 p-5 shadow-[0_24px_60px_-22px_rgba(207,124,134,0.55)] ring-1 ring-rose/40 sm:h-32 sm:w-32">
          <BowlMark className="animate-float-slow" />
        </div>
      </div>

      <h1
        className="mx-auto max-w-3xl text-balance text-[2.7rem] font-semibold leading-[1.05] text-cocoa sm:text-6xl md:text-7xl"
        style={{ animation: "rise 1s 0.12s cubic-bezier(0.16,1,0.3,1) both" }}
      >
        {t.hero.headline}
      </h1>

      <p
        className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-cocoa-soft sm:text-xl"
        style={{ animation: "rise 1s 0.2s cubic-bezier(0.16,1,0.3,1) both" }}
      >
        {t.hero.sub}
      </p>

      <div
        className="mt-10 flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row"
        style={{ animation: "rise 1s 0.28s cubic-bezier(0.16,1,0.3,1) both" }}
      >
        <Button asChild variant="whatsapp" size="xl" className="group w-full sm:w-auto">
          <a href={whatsapp} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
            {t.hero.order}
          </a>
        </Button>
        <Button asChild variant="outline" size="xl" className="w-full sm:w-auto">
          <a href="#why">{t.hero.secondary}</a>
        </Button>
      </div>

      <p className="mt-6 text-sm text-cocoa-soft/80" style={{ animation: "rise 1s 0.36s cubic-bezier(0.16,1,0.3,1) both" }}>
        {t.hero.note}
      </p>

      <Scallop fill="text-white" className="absolute inset-x-0 bottom-0" />
    </section>
  );
}
