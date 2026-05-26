"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNavigation } from "@/config/navigation";
import type { Locale } from "@/config/locales";
import { cn } from "@/lib/utils";

export function DesktopNavigation({
  isLight = false,
  locale
}: {
  isLight?: boolean;
  locale: Locale;
}) {
  const pathname = usePathname();

  return (
    <nav
      className={cn(
        "hidden items-center gap-1 rounded-full border px-1.5 py-1 text-sm backdrop-blur-xl lg:flex",
        isLight
          ? "border-white/70 bg-white/45 text-[#160a4f]/68 shadow-[0_18px_50px_rgba(95,38,229,0.1)]"
          : "border-white/12 bg-white/10 text-white/68 shadow-[0_18px_50px_rgba(1,8,47,0.18)]"
      )}
    >
      {mainNavigation.map((item) => {
        const href = `/${locale}${item.href}`;
        const isHome = item.href === "";
        const isActive = isHome
          ? pathname === href
          : pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "rounded-full px-3 py-1.5 transition-colors",
              isLight
                ? "hover:bg-white/60 hover:text-[#160a4f]"
                : "hover:text-foreground hover:bg-white/10",
              isActive &&
                (isLight
                  ? "bg-white text-[#160a4f] shadow-sm"
                  : "text-foreground bg-white/12")
            )}
            href={href}
            key={item.href}
          >
            {item.label[locale]}
          </Link>
        );
      })}
    </nav>
  );
}
