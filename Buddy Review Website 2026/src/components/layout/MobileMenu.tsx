"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { conversionNavigation, mainNavigation } from "@/config/navigation";
import type { Locale } from "@/config/locales";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";

type MobileMenuProps = {
  locale: Locale;
  isLight?: boolean;
};

export function MobileMenu({ isLight = false, locale }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isInfluencerPage = pathname.includes("/influencer-network");
  const navbarCta = isInfluencerPage
    ? conversionNavigation.brand
    : conversionNavigation.influencer;

  return (
    <div className="lg:hidden">
      <Button
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setIsOpen((current) => !current)}
        size="icon"
        type="button"
        variant="ghost"
      >
        {isOpen ? (
          <X data-icon="inline-start" />
        ) : (
          <Menu data-icon="inline-start" />
        )}
      </Button>

      {isOpen ? (
        <div
          className={cn(
            "absolute inset-x-0 top-16 border-b px-4 py-5 shadow-2xl backdrop-blur-xl",
            isLight
              ? "border-brand-violet/12 bg-white/95 text-[#160a4f]"
              : "border-border bg-background/95"
          )}
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-5">
            <nav className="flex flex-col gap-1">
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
                      "rounded-md px-3 py-3 text-sm font-medium transition-colors",
                      isLight
                        ? "hover:bg-brand-violet/8 text-[#160a4f]/70 hover:text-[#160a4f]"
                        : "text-muted-foreground hover:text-foreground hover:bg-white/10",
                      isActive &&
                        (isLight
                          ? "bg-brand-violet/10 text-[#160a4f]"
                          : "text-foreground bg-white/10")
                    )}
                    href={href}
                    key={item.href}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label[locale]}
                  </Link>
                );
              })}
            </nav>

            <div className="border-border flex flex-col gap-3 border-t pt-5">
              <LanguageSwitcher compact isLight={isLight} locale={locale} />
              <Button asChild>
                <Link
                  href={`/${locale}${navbarCta.href}`}
                  onClick={() => setIsOpen(false)}
                >
                  {navbarCta.label[locale]}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
