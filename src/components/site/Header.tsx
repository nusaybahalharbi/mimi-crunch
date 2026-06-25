"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { useLang } from "@/components/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

export function Header() {
  const { t, whatsapp } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: "#top", label: t.nav.home },
    { href: "#about", label: t.nav.about },
    { href: "#granola", label: t.nav.granola },
    { href: "#why", label: t.nav.why },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 pt-safe transition-all duration-500",
        scrolled
          ? "border-b border-rose/30 bg-cream/85 shadow-[0_8px_30px_-18px_rgba(60,36,24,0.35)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between px-5 transition-all duration-500 sm:px-8",
          scrolled ? "py-2.5" : "py-4",
        )}
      >
        <a href="#top" aria-label={t.brand} className="text-xl sm:text-2xl">
          <Logo />
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-semibold text-cocoa-soft transition-colors duration-200 hover:text-berry-deep"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <LanguageSwitcher className="hidden sm:inline-flex" />
          <Button asChild size="sm" variant="whatsapp" className="hidden sm:inline-flex">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="h-4 w-4" />
              {t.nav.order}
            </a>
          </Button>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={t.nav.menu}
            className="grid h-11 w-11 place-items-center rounded-full border border-rose/40 bg-white/70 text-cocoa backdrop-blur-sm lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile overlay menu */}
      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!open}
      >
        {/* backdrop */}
        <button
          type="button"
          aria-label={t.nav.close}
          onClick={() => setOpen(false)}
          className={cn(
            "absolute inset-0 bg-cocoa-deep/30 backdrop-blur-sm transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0",
          )}
        />
        {/* panel */}
        <div
          className={cn(
            "absolute inset-x-3 top-3 rounded-[2rem] border border-rose/30 bg-cream p-6 pt-safe shadow-2xl transition-all duration-300",
            open ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0",
          )}
        >
          <div className="flex items-center justify-between">
            <span className="text-xl">
              <Logo />
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.nav.close}
              className="grid h-11 w-11 place-items-center rounded-full border border-rose/40 bg-white text-cocoa"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="mt-6 flex flex-col">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3.5 text-lg font-semibold text-cocoa transition-colors duration-200 hover:bg-blush"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 flex items-center justify-between gap-3">
            <LanguageSwitcher />
            <Button asChild variant="whatsapp" className="flex-1">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                <WhatsAppIcon className="h-5 w-5" />
                {t.nav.order}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
