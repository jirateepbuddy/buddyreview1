import Link from "next/link";
import Image from "next/image";
import { BarChart3, Sparkles, TrendingUp } from "lucide-react";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/config/locales";
import type { PageHero } from "@/types/content";

type CaseStudiesHeroProps = {
  hero: PageHero;
  locale: Locale;
};

export function CaseStudiesHero({ hero, locale }: CaseStudiesHeroProps) {
  return (
    <section className="border-border relative overflow-hidden border-b">
      <div className="section-shell grid min-h-[calc(88vh-4rem)] gap-10 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-20">
        <MotionFadeUp className="flex flex-col gap-7">
          <div className="border-border text-muted-foreground inline-flex w-fit items-center gap-2 rounded-md border bg-white/8 px-3 py-2 text-sm">
            <Sparkles className="text-primary size-4" />
            {hero.eyebrow?.[locale] ?? "Case Studies"}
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

        <MotionFadeUp transition={{ delay: 0.12, duration: 0.6 }}>
          <div className="futuristic-hero-visual relative overflow-hidden">
            <div className="relative grid gap-4">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[1.1rem] border border-white/10">
                <Image
                  alt="Case studies"
                  className="object-cover"
                  fill
                  src="/branding/partner-04.avif"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,9,31,0)_25%,rgba(6,9,31,0.55)_100%)]" />
              </div>
              {[BarChart3, TrendingUp, Sparkles].map((Icon, index) => (
                <div
                  className="flex items-center justify-between rounded-[1rem] border border-white/10 bg-white/8 p-5"
                  key={index}
                >
                  <div className="flex items-center gap-4">
                    <span className="bg-primary text-primary-foreground grid size-11 place-items-center rounded-md">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <p className="font-semibold">
                        {locale === "th"
                          ? "Campaign proof layer"
                          : "Campaign proof layer"}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        {locale === "th"
                          ? "metrics · insight · execution"
                          : "metrics · insight · execution"}
                      </p>
                    </div>
                  </div>
                  <p className="font-display text-primary text-3xl">
                    0{index + 1}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </MotionFadeUp>
      </div>
    </section>
  );
}
