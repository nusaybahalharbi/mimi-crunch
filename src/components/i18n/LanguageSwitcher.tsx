"use client";

import { useLang } from "@/components/i18n/LanguageProvider";
import { cn } from "@/lib/utils";
import type { Lang } from "@/lib/i18n";

const OPTIONS: { code: Lang; label: string; flag: string }[] = [
  { code: "en", label: "EN", flag: "🇺🇸" },
  { code: "ar", label: "ع", flag: "🇸🇦" },
];

export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, setLang } = useLang();

  return (
    <div
      role="group"
      aria-label="Language"
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full border border-rose/40 bg-white/70 p-1 backdrop-blur-sm",
        className,
      )}
    >
      {OPTIONS.map((opt) => {
        const active = lang === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLang(opt.code)}
            aria-pressed={active}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold transition-all duration-300",
              active
                ? "bg-berry text-cream shadow-sm"
                : "text-cocoa-soft hover:text-berry-deep",
            )}
          >
            <span aria-hidden="true" className="text-[0.95em] leading-none">
              {opt.flag}
            </span>
            <span className={opt.code === "ar" ? "font-display-ar text-base leading-none" : ""}>
              {opt.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
