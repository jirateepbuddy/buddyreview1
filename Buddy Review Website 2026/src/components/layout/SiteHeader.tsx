"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { DesktopNavigation } from "@/components/layout/DesktopNavigation";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { conversionNavigation } from "@/config/navigation";
import type { Locale } from "@/config/locales";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  locale: Locale;
};

export function SiteHeader({ locale }: SiteHeaderProps) {
  const pathname = usePathname();
  const isInfluencerPage = pathname.includes("/influencer-network");
  const navbarCta = isInfluencerPage
    ? conversionNavigation.brand
    : conversionNavigation.influencer;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 bg-transparent text-white",
        isInfluencerPage && "text-[#160a4f]"
      )}
    >
      <div className="section-shell flex h-20 items-center justify-between gap-4">
        <Link
          aria-label="Buddy Review home"
          className="flex min-w-0 items-center gap-3 font-semibold tracking-normal"
          href={`/${locale}`}
        >
          <Image
            alt="Buddy Review"
            className={cn(
              "w-auto shrink-0 origin-left",
              isInfluencerPage ? "h-16 scale-[1.8] md:h-20" : "h-12 md:h-14"
            )}
            height={64}
            priority
            src={
              isInfluencerPage
                ? "/logos/buddy-review-primary-purple.png"
                : "/logos/buddy-review-primary-white.png"
            }
            width={192}
          />
        </Link>

        <DesktopNavigation isLight={isInfluencerPage} locale={locale} />

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <LanguageSwitcher isLight={isInfluencerPage} locale={locale} />
          </div>
          <Button
            asChild
            className={cn(
              "hidden sm:inline-flex",
              isInfluencerPage &&
                "bg-brand-violet hover:bg-brand-purple text-white"
            )}
            size="sm"
          >
            <Link href={`/${locale}${navbarCta.href}`}>
              {navbarCta.label[locale]}
            </Link>
          </Button>
          <MobileMenu isLight={isInfluencerPage} locale={locale} />
        </div>
      </div>
    </header>
  );
}
