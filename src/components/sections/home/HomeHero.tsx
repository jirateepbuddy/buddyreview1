import { ArrowRight } from "lucide-react";
import { ConversionActions } from "@/components/common/ConversionActions";
import {
  DashboardReportVisual,
  ReportInsightStrip
} from "@/components/interactive/DataPlatformVisuals";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import { HeroCursorLayer } from "@/components/sections/home/HeroCursorLayer";
import Link from "next/link";
import type { Locale } from "@/config/locales";
import type { PageHero } from "@/types/content";

type HomeHeroProps = {
  locale: Locale;
  hero: PageHero;
};

export function HomeHero({ locale, hero }: HomeHeroProps) {
  return (
    <section className="border-border relative min-h-[calc(100vh-4rem)] overflow-hidden border-b">
      <HeroCursorLayer />
      <div className="section-shell relative grid min-h-[calc(100vh-4rem)] gap-10 py-14 md:grid-cols-[1fr_0.94fr] md:items-center md:py-20">
        <MotionFadeUp className="flex flex-col gap-7">
          <div className="inline-flex w-fit items-center rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-white/80 uppercase">
            Data-powered agency
          </div>
          <h1 className="max-w-5xl text-5xl leading-[1.02] font-semibold tracking-normal md:text-7xl">
            {hero.title[locale]}
          </h1>
          <p className="text-muted-foreground max-w-2xl text-lg leading-8 md:text-xl">
            {hero.description[locale]}
          </p>
          <ConversionActions locale={locale} />
          <div className="flex flex-wrap gap-3 pt-1 text-sm text-white/80">
            <Link
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 backdrop-blur-sm transition-colors hover:bg-white/12"
              href={`/${locale}/services`}
            >
              {locale === "th" ? "ดูบริการทั้งหมด" : "View all services"}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </MotionFadeUp>

        <MotionFadeUp
          className="relative"
          transition={{ delay: 0.12, duration: 0.6 }}
        >
          <DashboardReportVisual locale={locale} />
          <ReportInsightStrip locale={locale} />
        </MotionFadeUp>
      </div>
    </section>
  );
}
