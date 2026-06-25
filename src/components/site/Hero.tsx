import { Button } from "@/components/ui/button";
import { BowlMark } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { HeroAmbience, Scallop } from "@/components/site/Decorations";
import { whatsappHref } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pb-24 pt-28 text-center sm:pt-32"
    >
      {/* layered soft gradient background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(120% 90% at 50% -10%, #ffeef0 0%, #fff8f4 45%, #fff8f4 100%)",
        }}
      />
      {/* blurred colour blobs */}
      <div
        aria-hidden="true"
        className="absolute -left-24 top-10 -z-10 h-80 w-80 rounded-full bg-rose/45 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-20 top-40 -z-10 h-72 w-72 rounded-full bg-oat/45 blur-[90px]"
      />

      <HeroAmbience />

      {/* eyebrow */}
      <span
        className="mb-8 inline-flex items-center gap-2 rounded-full border border-rose/50 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-berry shadow-sm backdrop-blur-sm"
        style={{ animation: "rise 0.8s cubic-bezier(0.16,1,0.3,1) both" }}
      >
        Homemade Granola
      </span>

      {/* large bowl mark in a soft halo */}
      <div
        className="relative mb-7"
        style={{ animation: "rise 0.9s 0.05s cubic-bezier(0.16,1,0.3,1) both" }}
      >
        <div className="absolute inset-0 -z-10 scale-125 rounded-full bg-white/60 blur-2xl" />
        <div className="grid h-28 w-28 place-items-center rounded-full bg-white/80 p-5 shadow-[0_24px_60px_-22px_rgba(210,114,127,0.55)] ring-1 ring-rose/40 sm:h-32 sm:w-32">
          <BowlMark className="animate-float-slow" />
        </div>
      </div>

      {/* name */}
      <h1
        className="font-display text-[3.4rem] font-semibold leading-[0.95] text-cocoa sm:text-7xl md:text-8xl"
        style={{ animation: "rise 1s 0.12s cubic-bezier(0.16,1,0.3,1) both" }}
      >
        Mimi <span className="text-berry">Crunch</span>
      </h1>

      {/* welcome sentence */}
      <p
        className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-cocoa-soft sm:text-xl"
        style={{ animation: "rise 1s 0.2s cubic-bezier(0.16,1,0.3,1) both" }}
      >
        Freshly homemade granola, made with love using premium ingredients.
      </p>

      {/* CTA */}
      <div
        className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        style={{ animation: "rise 1s 0.28s cubic-bezier(0.16,1,0.3,1) both" }}
      >
        <Button asChild variant="whatsapp" size="xl" className="group">
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
            Order via WhatsApp
          </a>
        </Button>
        <Button asChild variant="outline" size="xl">
          <a href="#why">Why Mimi Crunch</a>
        </Button>
      </div>

      <p
        className="mt-6 text-sm text-cocoa-soft/80"
        style={{ animation: "rise 1s 0.36s cubic-bezier(0.16,1,0.3,1) both" }}
      >
        Small batches · Always fresh · Delivered with care
      </p>

      {/* scallop transition into next (white) section */}
      <Scallop fill="text-white" className="absolute inset-x-0 bottom-0" />
    </section>
  );
}
