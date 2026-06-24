import Link from "next/link";
import { SectionShell } from "@/components/common/SectionShell";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/config/locales";
import type { AboutPageContent } from "@/types/content";

type AboutClosingCtaProps = {
  cta: AboutPageContent["closingCta"];
  locale: Locale;
};

export function AboutClosingCta({ cta, locale }: AboutClosingCtaProps) {
  return (
    <SectionShell className="pb-24 pt-10 md:pb-32">
      <div className="blur-gradient-surface relative overflow-hidden rounded-lg p-8 text-center md:p-12">
        <div className="absolute left-1/2 top-[-10rem] size-80 -translate-x-1/2 rounded-full bg-brand-pink/25 blur-3xl" />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6">
          <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
            {cta.title[locale]}
          </h2>
          <p className="text-base leading-7 text-muted-foreground">
            {cta.description[locale]}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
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
      </div>
    </SectionShell>
  );
}
