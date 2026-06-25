import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   TO USE THE REAL LOGO:
   Option A (image file): drop your file in /public (e.g. logo.png) and
   replace <BowlMark/> below with:
     import Image from "next/image";
     <Image src="/logo.png" alt="Mimi Crunch" width={56} height={56} priority />
   Option B (keep this vector): tweak the SVG colors to match your logo.
   The wordmark + layout stay the same either way.
------------------------------------------------------------------- */

/** The granola-bowl icon only. Scales to its container's font-size via `em`. */
export function BowlMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-hidden="true"
      className={cn("h-full w-full", className)}
    >
      {/* soft sparkle accents */}
      <g className="text-toast" fill="currentColor">
        <path
          d="M14 13 c0.8 2.1 1.4 2.7 3.5 3.5 c-2.1 0.8-2.7 1.4-3.5 3.5 c-0.8-2.1-1.4-2.7-3.5-3.5 c2.1-0.8 2.7-1.4 3.5-3.5Z"
          opacity="0.85"
        />
        <path
          d="M52 20 c0.6 1.6 1.1 2.1 2.7 2.7 c-1.6 0.6-2.1 1.1-2.7 2.7 c-0.6-1.6-1.1-2.1-2.7-2.7 c1.6-0.6 2.1-1.1 2.7-2.7Z"
          opacity="0.7"
        />
      </g>

      {/* leaf sprig */}
      <g className="text-[#9cc18a]">
        <path
          d="M46 17 C50 13 55 13 57 14 C56 19 53 23 48 23 C46 21 45 19 46 17Z"
          fill="currentColor"
          opacity="0.9"
        />
        <path
          d="M48 22 C50 19 53 16 56 15"
          stroke="#7da86c"
          strokeWidth="1.3"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* bowl body */}
      <path
        d="M9 31 h46 a23 23 0 0 1 -23 23 a23 23 0 0 1 -23 -23 Z"
        className="text-rose"
        fill="currentColor"
      />
      {/* bowl base */}
      <ellipse cx="32" cy="55.5" rx="11" ry="2.6" className="text-petal" fill="currentColor" />
      {/* inner shadow on rim */}
      <path
        d="M9 31 h46 a23 23 0 0 1 -0.6 4 H9.6 A23 23 0 0 1 9 31Z"
        className="text-berry"
        fill="currentColor"
        opacity="0.45"
      />

      {/* granola clusters heaped over the rim */}
      <g>
        <circle cx="18" cy="29" r="4.2" className="text-toast" fill="currentColor" />
        <circle cx="25" cy="26" r="5" className="text-oat" fill="currentColor" />
        <circle cx="32" cy="28" r="4" className="text-toast" fill="currentColor" />
        <circle cx="39" cy="26" r="5" className="text-oat" fill="currentColor" />
        <circle cx="46" cy="29" r="4.2" className="text-toast" fill="currentColor" />
        <circle cx="29" cy="30.5" r="3.2" className="text-oat" fill="currentColor" />
        <circle cx="36" cy="30.5" r="3.2" className="text-oat" fill="currentColor" />
        {/* little berry on top */}
        <circle cx="32" cy="23" r="2.6" className="text-berry" fill="currentColor" />
      </g>
    </svg>
  );
}

/**
 * Full logo lockup: bowl mark + "Mimi Crunch" wordmark.
 * @param showTagline render the "Homemade Granola" eyebrow under the name
 */
export function Logo({
  className,
  showTagline = false,
}: {
  className?: string;
  showTagline?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span className="aspect-square h-[1.9em] w-[1.9em] shrink-0">
        <BowlMark />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display font-semibold tracking-tight text-cocoa">
          Mimi <span className="text-berry">Crunch</span>
        </span>
        {showTagline && (
          <span className="mt-1 text-[0.42em] font-semibold uppercase tracking-[0.32em] text-toast">
            Homemade Granola
          </span>
        )}
      </span>
    </span>
  );
}
