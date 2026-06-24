import Link from "next/link";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/config/locales";
import type { ServicesPageContent } from "@/types/content";

type ServicesClosingCtaProps = {
  cta: ServicesPageContent["serviceCta"];
  locale: Locale;
};

export function ServicesClosingCta({ cta, locale }: ServicesClosingCtaProps) {
  return (
    <SectionShell className="py-16 md:py-24">
      <MotionFadeUp>
        <div className="blur-gradient-surface flex flex-col gap-6 rounded-lg p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold leading-tight md:text-4xl">
              {cta.title[locale]}
            </h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground md:text-base">
              {cta.description[locale]}
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href={`/${locale}${cta.primaryCta.href}`}>{cta.primaryCta.label[locale]}</Link>
            </Button>
            {cta.secondaryCta ? (
              <Button asChild size="lg" variant="outline">
                <Link href={`/${locale}${cta.secondaryCta.href}`}>
                  {cta.secondaryCta.label[locale]}
                </Link>
              </Button>
            ) : null}
          </div>
        </div>
      </MotionFadeUp>
    </SectionShell>
  );
}
