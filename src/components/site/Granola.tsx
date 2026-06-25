"use client";

import { Button } from "@/components/ui/button";
import { BowlMark } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { NoSugarBadge } from "@/components/site/NoSugarBadge";
import { Reveal } from "@/components/site/Reveal";
import { Scallop } from "@/components/site/Decorations";
import { useLang } from "@/components/i18n/LanguageProvider";

export function Granola() {
  const { t, whatsapp } = useLang();

  return (
    <section id="granola" className="relative bg-cream px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.32em] text-toast">
              {t.granola.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="mt-4 text-3xl text-cocoa sm:text-4xl md:text-5xl">{t.granola.title}</h2>
          </Reveal>
        </div>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Product visual card */}
          <Reveal>
            <div className="relative mx-auto w-full max-w-md">
              <div
                className="relative overflow-hidden rounded-card border border-rose/30 p-10 shadow-[0_30px_70px_-34px_rgba(91,58,41,0.5)]"
                style={{ background: "linear-gradient(155deg, #fbe4e4 0%, #f7d2d4 45%, #f2e6d6 100%)" }}
              >
                <div className="mx-auto grid h-44 w-44 place-items-center rounded-full bg-white/70 p-8 ring-1 ring-white/70 sm:h-52 sm:w-52">
                  <BowlMark className="animate-float-slow" />
                </div>
                <p className="mt-7 text-center text-2xl font-semibold text-cocoa">
                  {t.granola.productName}
                </p>
                <p className="mt-1 text-center text-sm font-semibold uppercase tracking-[0.2em] text-berry-deep">
                  {t.tagline}
                </p>
              </div>
              {/* floating seal */}
              <NoSugarBadge className="absolute -bottom-6 end-[-1rem] h-28 w-28 sm:h-32 sm:w-32" />
            </div>
          </Reveal>

          {/* Ingredients + badge note + CTA */}
          <div>
            <Reveal>
              <h3 className="text-2xl text-cocoa">{t.granola.ingredientsLabel}</h3>
            </Reveal>
            <Reveal delay={80}>
              <ul className="mt-5 grid grid-cols-2 gap-3">
                {t.granola.ingredients.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-rose/30 bg-white px-4 py-3 text-cocoa shadow-[0_10px_28px_-24px_rgba(91,58,41,0.6)]"
                  >
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-berry" aria-hidden="true" />
                    <span className="font-semibold">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-6 flex items-start gap-3 rounded-2xl bg-blush/70 px-5 py-4">
                <span className="mt-0.5 rounded-full bg-berry px-3 py-1 text-xs font-bold uppercase tracking-wide text-cream">
                  {t.granola.badge}
                </span>
                <p className="text-sm leading-relaxed text-cocoa-soft">{t.granola.badgeNote}</p>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <Button asChild variant="whatsapp" size="lg" className="group mt-7 w-full sm:w-auto">
                <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                  {t.granola.order}
                </a>
              </Button>
            </Reveal>
          </div>
        </div>
      </div>

      <Scallop fill="text-white" className="absolute inset-x-0 bottom-0" />
    </section>
  );
}
