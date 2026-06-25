"use client";

import { Logo } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { useLang } from "@/components/i18n/LanguageProvider";
import { WHATSAPP_DISPLAY } from "@/lib/i18n";

export function Footer() {
  const { t, whatsapp } = useLang();
  const year = new Date().getFullYear();

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#granola", label: t.nav.granola },
    { href: "#why", label: t.nav.why },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <footer className="bg-cocoa-deep px-5 pb-safe pt-16 text-center text-cream/90">
      <div className="mx-auto max-w-3xl pb-10">
        <a
          href="#top"
          aria-label={t.brand}
          className="inline-block text-2xl [&_*]:!text-cream [&_.text-berry]:!text-rose"
        >
          <Logo />
        </a>

        <p className="mt-4 text-sm uppercase tracking-[0.28em] text-oat">{t.footer.tagline}</p>

        <nav className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-semibold text-cream/70 transition-colors duration-200 hover:text-rose"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          dir="ltr"
          className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-white/10 px-5 py-2.5 text-base font-semibold text-cream transition-colors duration-300 hover:bg-whatsapp hover:text-white"
        >
          <WhatsAppIcon className="h-5 w-5" />
          {WHATSAPP_DISPLAY}
        </a>

        <div className="mx-auto mt-10 h-px w-24 bg-cream/15" />

        <p className="mt-6 text-sm text-cream/60">
          © {year} {t.brand}. {t.footer.rights} {t.footer.madeWith}
        </p>
      </div>
    </footer>
  );
}
