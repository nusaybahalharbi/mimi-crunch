import { cn } from "@/lib/utils";

/**
 * Scalloped "doily" divider — the boutique-bakery signature edge.
 * `fill` is a Tailwind text color class (scallops take currentColor).
 */
export function Scallop({
  className,
  fill = "text-cream",
  flip = false,
}: {
  className?: string;
  fill?: string;
  flip?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("scallop pointer-events-none", fill, flip && "rotate-180", className)}
    >
      <svg viewBox="0 0 1200 26" preserveAspectRatio="none" className="h-full w-full" fill="currentColor">
        <path d="M0 26 V13 C50 13 50 0 100 0 S150 13 200 13 250 0 300 0 350 13 400 13 450 0 500 0 550 13 600 13 650 0 700 0 750 13 800 13 850 0 900 0 950 13 1000 13 1050 0 1100 0 1150 13 1200 13 V26 Z" />
      </svg>
    </div>
  );
}

export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("animate-twinkle", className)} fill="currentColor">
      <path d="M12 0c1.4 4.8 2.8 6.2 7 7-4.2.8-5.6 2.2-7 7-1.4-4.8-2.8-6.2-7-7 4.2-.8 5.6-2.2 7-7Z" />
    </svg>
  );
}

export function Heart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 21s-7.5-4.9-10-9.2C.4 8.4 2 4.8 5.4 4.6 7.5 4.5 9 5.8 12 8.3c3-2.5 4.5-3.8 6.6-3.7C22 4.8 23.6 8.4 22 11.8 19.5 16.1 12 21 12 21Z" />
    </svg>
  );
}

export function OatBlob({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className} fill="currentColor">
      <circle cx="14" cy="16" r="8" />
      <circle cx="24" cy="13" r="6.5" opacity="0.85" />
      <circle cx="22" cy="24" r="7.5" opacity="0.9" />
      <circle cx="11" cy="26" r="5.5" opacity="0.8" />
    </svg>
  );
}

/** Ambient floating layer for the hero (oats, hearts, sparkles). */
export function HeroAmbience() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <Sparkle className="absolute left-[8%] top-[18%] h-5 w-5 text-toast" />
      <Sparkle className="absolute right-[12%] top-[24%] h-7 w-7 text-rose" />
      <Sparkle className="absolute left-[18%] bottom-[20%] h-4 w-4 text-berry/70" />
      <Sparkle className="absolute right-[20%] bottom-[26%] h-6 w-6 text-toast" />
      <Heart className="animate-float-slower absolute left-[12%] top-[40%] h-6 w-6 text-rose/70" />
      <Heart className="animate-float-slow absolute right-[14%] top-[46%] h-5 w-5 text-berry/50" />
      <OatBlob className="animate-float-slow absolute left-[6%] top-[60%] h-10 w-10 text-oat/70" />
      <OatBlob className="animate-float-slower absolute right-[7%] top-[64%] h-12 w-12 text-toast/55" />
      <OatBlob className="animate-float-slow absolute right-[30%] top-[12%] h-8 w-8 text-oat/55" />
    </div>
  );
}
