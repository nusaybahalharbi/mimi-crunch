"use client";

import { Leaf } from "lucide-react";
import { useLang } from "@/components/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

/** Premium circular "No Added Sugar" seal. */
export function NoSugarBadge({ className }: { className?: string }) {
  const { t, isRTL } = useLang();
  return (
    <div
      className={cn(
        "grid aspect-square place-items-center rounded-full border-2 border-dashed border-berry/60 bg-cream text-center shadow-[0_14px_34px_-16px_rgba(207,124,134,0.6)]",
        className,
      )}
      style={{ transform: "rotate(-8deg)" }}
    >
      <div className="flex flex-col items-center px-3">
        <Leaf className="mb-1 h-5 w-5 text-berry" strokeWidth={1.75} />
        <span
          className={cn(
            "font-semibold uppercase leading-tight text-berry-deep",
            isRTL ? "font-display-ar text-base normal-case" : "font-display text-sm tracking-wide",
          )}
        >
          {t.granola.badge}
        </span>
      </div>
    </div>
  );
}
