"use client";

import { Reveal } from "@/components/site/Reveal";
import { Scallop, OatBlob } from "@/components/site/Decorations";
import { BowlMark } from "@/components/Logo";
import { useLang } from "@/components/i18n/LanguageProvider";

export function About() {
  const { t } = useLang();

  return (
    <section id="about" className="relative bg-white px-5 py-20 sm:py-28">
      <OatBlob className="absolute start-6 top-16 hidden h-16 w-16 text-oat/30 md:block" />
      <OatBlob className="absolute bottom-16 end-8 hidden h-20 w-20 text-rose/25 md:block" />

      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.32em] text-toast">
            {t.about.eyebrow}
          </span>
        </Reveal>

        <Reveal delay={60}>
          <div className="mx-auto my-7 grid h-20 w-20 place-items-center rounded-full bg-blush p-4 ring-1 ring-rose/40">
            <BowlMark />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <h2 className="text-3xl text-cocoa sm:text-4xl md:text-5xl">{t.about.title}</h2>
        </Reveal>

        {t.about.body.map((para, i) => (
          <Reveal key={i} delay={180 + i * 60}>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-cocoa-soft">
              {para}
            </p>
          </Reveal>
        ))}

        <Reveal delay={360}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {t.about.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-rose/40 bg-blush/60 px-4 py-2 text-sm font-semibold text-berry-deep"
              >
                {tag}
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      <Scallop fill="text-cream" className="absolute inset-x-0 bottom-0" />
    </section>
  );
}
