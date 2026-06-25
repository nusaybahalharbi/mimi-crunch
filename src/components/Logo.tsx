"use client";

import { useLang } from "@/components/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

/* ==================================================================
   PLACEHOLDER LOGO — swap for the official Mimi Crunch logo.
   This vector granola bowl is a temporary stand-in until the real
   logo file is provided. To use the official logo:

   Option A (image file): drop it in /public (e.g. logo.png) and
   replace <BowlMark/> in <Logo/> with:
     import Image from "next/image";
     <Image src="/logo.png" alt="Mimi Crunch" width={56} height={56} priority />
   Also replace /public/logo.svg and /src/app/icon.svg so the
   favicon, OG image and structured data match.

   Option B (keep a vector): tweak the colours below to match.
================================================================== */

/** The granola-bowl icon. Scales to its container via width/height. */
export function BowlMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-hidden="true"
      className={cn("h-full w-full", className)}
    >
      <g className="text-toast" fill="currentColor">
        <path
          d="M14 13 c0.8 2.1 1.4 2.7 3.5 3.5 c-2.1 0.8-2.7 1.4-3.5 3.5 c-0.8-2.1-1.4-2.7-3.5-3.5 c2.1-0.8 2.7-1.4 3.5-3.5Z"
          className="text-toast"
          fill="#d9a86c"
          opacity="0.85"
        />
        <path
          d="M52 20 c0.6 1.6 1.1 2.1 2.7 2.7 c-1.6 0.6-2.1 1.1-2.7 2.7 c-0.6-1.6-1.1-2.1-2.7-2.7 c1.6-0.6 2.1-1.1 2.7-2.7Z"
          fill="#d9a86c"
          opacity="0.7"
        />
      </g>
      <path
        d="M46 17 C50 13 55 13 57 14 C56 19 53 23 48 23 C46 21 45 19 46 17Z"
        fill="#9cc18a"
        opacity="0.9"
      />
      <path
        d="M48 22 C50 19 53 16 56 15"
        stroke="#7da86c"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M9 31 h46 a23 23 0 0 1 -23 23 a23 23 0 0 1 -23 -23 Z" className="text-rose" fill="currentColor" />
      <ellipse cx="32" cy="55.5" rx="11" ry="2.6" className="text-petal" fill="currentColor" />
      <path
        d="M9 31 h46 a23 23 0 0 1 -0.6 4 H9.6 A23 23 0 0 1 9 31Z"
        className="text-berry"
        fill="currentColor"
        opacity="0.45"
      />
      <g>
        <circle cx="18" cy="29" r="4.2" fill="#d9a86c" />
        <circle cx="25" cy="26" r="5" fill="#e7c9a0" />
        <circle cx="32" cy="28" r="4" fill="#d9a86c" />
        <circle cx="39" cy="26" r="5" fill="#e7c9a0" />
        <circle cx="46" cy="29" r="4.2" fill="#d9a86c" />
        <circle cx="29" cy="30.5" r="3.2" fill="#e7c9a0" />
        <circle cx="36" cy="30.5" r="3.2" fill="#e7c9a0" />
        <circle cx="32" cy="23" r="2.6" className="text-berry" fill="currentColor" />
      </g>
    </svg>
  );
}

/** Full logo lockup: bowl mark + bilingual wordmark. */
export function Logo({
  className,
  showTagline = false,
}: {
  className?: string;
  showTagline?: boolean;
}) {
  const { t, isRTL } = useLang();
  const [first, ...rest] = t.brand.split(" ");
  const second = rest.join(" ");

  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span className="aspect-square h-[1.9em] w-[1.9em] shrink-0">
        <BowlMark />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-semibold tracking-tight text-cocoa",
            isRTL ? "font-display-ar" : "font-display",
          )}
        >
          {first} <span className="text-berry">{second}</span>
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-1 font-semibold text-toast",
              isRTL
                ? "font-body-ar text-[0.5em]"
                : "text-[0.42em] uppercase tracking-[0.32em]",
            )}
          >
            {t.tagline}
          </span>
        )}
      </span>
    </span>
  );
}
