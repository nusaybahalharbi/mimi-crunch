import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { whatsappHref } from "@/lib/site";

/** Always-visible floating WhatsApp action, bottom-right on every screen. */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order via WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center sm:bottom-7 sm:right-7"
    >
      {/* expanding label on hover (desktop) */}
      <span className="pointer-events-none mr-0 max-w-0 overflow-hidden whitespace-nowrap rounded-full bg-cocoa/90 text-sm font-semibold text-cream opacity-0 transition-all duration-300 group-hover:mr-2.5 group-hover:max-w-[200px] group-hover:px-4 group-hover:py-2 group-hover:opacity-100">
        Order on WhatsApp
      </span>

      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_12px_30px_-6px_rgba(37,211,102,0.7)] transition-transform duration-300 group-hover:scale-110 group-active:scale-95 sm:h-16 sm:w-16">
        {/* pulsing ring */}
        <span className="animate-pulse-ring absolute inset-0 rounded-full bg-whatsapp" />
        <WhatsAppIcon className="relative h-7 w-7 sm:h-8 sm:w-8" />
      </span>
    </a>
  );
}
