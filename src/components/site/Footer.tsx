import { Logo } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { whatsappHref, WHATSAPP_DISPLAY } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-cocoa px-5 pb-10 pt-16 text-center text-cream/90">
      <div className="mx-auto max-w-3xl">
        {/* logo on dark — invert text colours via wrapper */}
        <a
          href="#top"
          aria-label="Mimi Crunch — back to top"
          className="inline-block text-2xl [&_*]:!text-cream [&_.text-berry]:!text-rose"
        >
          <Logo />
        </a>

        <p className="mt-4 text-sm uppercase tracking-[0.32em] text-oat">
          Homemade Granola
        </p>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-white/10 px-5 py-2.5 text-base font-semibold text-cream transition-colors duration-300 hover:bg-whatsapp hover:text-white"
        >
          <WhatsAppIcon className="h-5 w-5" />
          {WHATSAPP_DISPLAY}
        </a>

        <div className="mx-auto mt-10 h-px w-24 bg-cream/15" />

        <p className="mt-6 text-sm text-cream/60">
          © {year} Mimi Crunch. All rights reserved. Made with love.
        </p>
      </div>
    </footer>
  );
}
