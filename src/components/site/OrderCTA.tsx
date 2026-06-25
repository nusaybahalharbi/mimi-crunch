import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { Scallop, Sparkle } from "@/components/site/Decorations";
import { Reveal } from "@/components/site/Reveal";
import { whatsappHref, WHATSAPP_DISPLAY } from "@/lib/site";

export function OrderCTA() {
  return (
    <section
      id="order"
      className="relative overflow-hidden px-5 py-24 text-center sm:py-32"
      style={{
        background: "linear-gradient(135deg, #d2727f 0%, #e08d8d 50%, #d9a86c 100%)",
      }}
    >
      {/* decorative sparkles */}
      <Sparkle className="absolute left-[12%] top-[22%] h-6 w-6 text-white/60" />
      <Sparkle className="absolute right-[14%] top-[30%] h-8 w-8 text-white/50" />
      <Sparkle className="absolute bottom-[24%] left-[20%] h-5 w-5 text-white/55" />
      <Sparkle className="absolute bottom-[28%] right-[22%] h-7 w-7 text-white/45" />

      <div className="mx-auto max-w-2xl">
        <Reveal>
          <h2 className="text-pretty text-4xl text-white sm:text-5xl md:text-6xl">
            Hungry for a crunch?
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-white/90">
            Placing an order takes seconds. Tap below and message us on WhatsApp —
            we&apos;ll sort out flavours, quantity, and delivery from there.
          </p>
        </Reveal>

        <Reveal delay={160}>
          <div className="mt-10 flex flex-col items-center gap-5">
            <Button
              asChild
              size="xl"
              className="group bg-white text-berry-deep shadow-[0_18px_44px_-14px_rgba(90,62,54,0.55)] hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_26px_54px_-16px_rgba(90,62,54,0.6)]"
            >
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-6 w-6 text-whatsapp transition-transform duration-300 group-hover:scale-110" />
                Order via WhatsApp
              </a>
            </Button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-base font-semibold tracking-wide text-white/95 underline-offset-4 hover:underline"
            >
              {WHATSAPP_DISPLAY}
            </a>
          </div>
        </Reveal>
      </div>

      {/* scallop into the cocoa footer */}
      <Scallop fill="text-cocoa" className="absolute inset-x-0 bottom-0" />
    </section>
  );
}
