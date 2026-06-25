"use client";

import { useLang } from "@/components/i18n/LanguageProvider";
import { BowlMark } from "@/components/Logo";
import { cn } from "@/lib/utils";

/**
 * Branded splash shown on first paint, then fades out via pure CSS.
 * Non-interactive (pointer-events: none) so it never blocks the page,
 * and skipped entirely under prefers-reduced-motion.
 */
export function LoadingScreen() {
  const { t, isRTL } = useLang();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-cream"
      style={{ animation: "splash-out 1.3s ease forwards" }}
    >
      <div className="flex flex-col items-center" style={{ animation: "splash-pop 1s ease both" }}>
        <div className="h-24 w-24 drop-shadow-sm">
          <BowlMark className="animate-float-slow" />
        </div>
        <span
          className={cn(
            "mt-4 text-2xl font-semibold text-cocoa",
            isRTL ? "font-display-ar" : "font-display",
          )}
        >
          {t.loading}
        </span>
        <span className="mt-3 flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-2 w-2 rounded-full bg-rose"
              style={{ animation: `twinkle 1s ${i * 0.15}s ease-in-out infinite` }}
            />
          ))}
        </span>
      </div>
    </div>
  );
}
