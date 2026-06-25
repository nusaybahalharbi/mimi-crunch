"use client";

import { Croissant, Gem, Leaf, Package, Heart, Cookie, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { Scallop } from "@/components/site/Decorations";
import { useLang } from "@/components/i18n/LanguageProvider";

// Icons map to dictionary feature order.
const ICONS: LucideIcon[] = [Croissant, Gem, Leaf, Package, Heart, Cookie];

export function WhyMimi() {
  const { t } = useLang();

  return (
    <section id="why" className="relative bg-white px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.32em] text-toast">
              {t.why.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="mt-4 text-3xl text-cocoa sm:text-4xl md:text-5xl">{t.why.title}</h2>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.why.features.map((feature, i) => {
            const Icon = ICONS[i] ?? Croissant;
            return (
              <Reveal as="li" key={feature.title} delay={i * 80}>
                <article className="group h-full rounded-card border border-rose/30 bg-cream p-7 shadow-[0_18px_44px_-30px_rgba(91,58,41,0.45)] transition-all duration-300 hover:-translate-y-1.5 hover:border-rose/60 hover:shadow-[0_28px_56px_-26px_rgba(207,124,134,0.45)]">
                  <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-blush text-berry transition-all duration-300 group-hover:scale-105 group-hover:bg-rose group-hover:text-white">
                    <Icon className="h-7 w-7" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-xl text-cocoa">{feature.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-cocoa-soft">{feature.body}</p>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>

      <Scallop fill="text-berry" className="absolute inset-x-0 bottom-0" />
    </section>
  );
}
