import { Sparkles } from "lucide-react";
import Link from "next/link";
import { KOLIntelligenceVisual } from "@/components/interactive/DataPlatformVisuals";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/config/locales";
import type { PageHero } from "@/types/content";

type ServicesHeroProps = {
  hero: PageHero;
  locale: Locale;
};

export function ServicesHero({ hero, locale }: ServicesHeroProps) {
  return (
    <section className="border-border relative overflow-hidden border-b">
      <div className="section-shell grid min-h-[calc(100vh-4rem)] gap-12 py-20 md:grid-cols-[1.02fr_0.98fr] md:items-center md:py-28">
        <MotionFadeUp className="flex flex-col gap-7">
          <div className="border-border text-muted-foreground inline-flex w-fit items-center gap-2 rounded-md border bg-white/8 px-3 py-2 text-sm">
            <Sparkles className="text-primary size-4" />
            {hero.eyebrow?.[locale] ??
              (locale === "th"
                ? "บริการของ Buddy Review"
                : "Buddy Review services")}
          </div>
          <h1 className="max-w-5xl text-5xl leading-[1.02] font-semibold tracking-normal md:text-7xl">
            {hero.title[locale]}
          </h1>
          <p className="text-muted-foreground max-w-2xl text-lg leading-8 md:text-xl">
            {hero.description[locale]}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            {hero.primaryCta ? (
              <Button asChild size="lg">
                <Link href={`/${locale}${hero.primaryCta.href}`}>
                  {hero.primaryCta.label[locale]}
                </Link>
              </Button>
            ) : null}
            {hero.secondaryCta ? (
              <Button asChild size="lg" variant="outline">
                <Link href={`/${locale}${hero.secondaryCta.href}`}>
                  {hero.secondaryCta.label[locale]}
                </Link>
              </Button>
            ) : null}
          </div>
        </MotionFadeUp>

        <MotionFadeUp
          className="relative"
          transition={{ delay: 0.12, duration: 0.6 }}
        >
          <KOLIntelligenceVisual locale={locale} />
        </MotionFadeUp>
      </div>
    </section>
  );
}
