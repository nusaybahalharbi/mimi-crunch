"use client";

import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { Scallop, Sparkle, Heart } from "@/components/site/Decorations";
import { Reveal } from "@/components/site/Reveal";
import { useLang } from "@/components/i18n/LanguageProvider";
import { WHATSAPP_DISPLAY } from "@/lib/i18n";

export function Contact() {
  const { t, whatsapp } = useLang();

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-5 py-24 text-center sm:py-32"
      style={{ background: "linear-gradient(135deg, #cf7c86 0%, #b15f6b 55%, #7a5340 100%)" }}
    >
      <Sparkle className="absolute start-[12%] top-[22%] h-6 w-6 text-white/55" />
      <Sparkle className="absolute end-[14%] top-[28%] h-8 w-8 text-white/45" />
      <Heart className="absolute start-[20%] bottom-[24%] h-6 w-6 text-white/40" />
      <Sparkle className="absolute end-[22%] bottom-[28%] h-6 w-6 text-white/40" />

      <div className="mx-auto max-w-2xl">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.32em] text-white/80">
            {t.contact.eyebrow}
          </span>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="mt-4 text-pretty text-4xl text-white sm:text-5xl md:text-6xl">
            {t.contact.title}
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-white/90">
            {t.contact.body}
          </p>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-10 flex flex-col items-center gap-5">
            <Button
              asChild
              size="xl"
              className="group w-full bg-white text-berry-deep shadow-[0_18px_44px_-14px_rgba(60,36,24,0.55)] hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_26px_54px_-16px_rgba(60,36,24,0.6)] sm:w-auto"
            >
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-6 w-6 text-whatsapp transition-transform duration-300 group-hover:scale-110" />
                {t.contact.order}
              </a>
            </Button>
            <div className="flex flex-col items-center gap-1">
              <span className="text-sm text-white/80">{t.contact.phoneLabel}</span>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="text-lg font-semibold tracking-wide text-white underline-offset-4 hover:underline"
              >
                {WHATSAPP_DISPLAY}
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      <Scallop fill="text-cocoa-deep" className="absolute inset-x-0 bottom-0" />
    </section>
  );
}
