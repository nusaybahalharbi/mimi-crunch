"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { whatsappHref } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-500",
        scrolled
          ? "border-b border-rose/30 bg-cream/85 py-2.5 shadow-[0_8px_30px_-18px_rgba(90,62,54,0.35)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent py-4",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" aria-label="Mimi Crunch — home" className="text-xl sm:text-2xl">
          <Logo />
        </a>
        <Button asChild size="sm" variant="whatsapp" className="hidden sm:inline-flex">
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="h-4 w-4" />
            Order now
          </a>
        </Button>
      </div>
    </header>
  );
}
