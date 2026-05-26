"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeLabels, locales, type Locale } from "@/config/locales";
import { cn } from "@/lib/utils";

type LanguageSwitcherProps = {
  locale: Locale;
  compact?: boolean;
  isLight?: boolean;
};

export function LanguageSwitcher({
  compact = false,
  isLight = false,
  locale
}: LanguageSwitcherProps) {
  const pathname = usePathname();

  function getLocaleHref(nextLocale: Locale) {
    const segments = pathname.split("/");
    segments[1] = nextLocale;
    return segments.join("/") || `/${nextLocale}`;
  }

  return (
    <div
      aria-label="Language"
      className={cn(
        "inline-flex rounded-full border border-white/12 bg-white/10 p-1 text-xs font-semibold shadow-[0_18px_50px_rgba(1,8,47,0.12)] backdrop-blur-xl",
        isLight &&
          "border-white/70 bg-white/45 shadow-[0_18px_50px_rgba(95,38,229,0.1)]",
        compact && "w-full"
      )}
    >
      {locales.map((nextLocale) => (
        <Link
          aria-current={nextLocale === locale ? "true" : undefined}
          className={cn(
            "text-muted-foreground hover:text-foreground rounded-full px-3 py-1.5 transition-colors",
            isLight &&
              "text-[#160a4f]/65 hover:bg-white/60 hover:text-[#160a4f]",
            nextLocale === locale &&
              (isLight
                ? "bg-brand-violet text-white"
                : "text-brand-midnight bg-white")
          )}
          href={getLocaleHref(nextLocale)}
          key={nextLocale}
        >
          {localeLabels[nextLocale]}
        </Link>
      ))}
    </div>
  );
}
