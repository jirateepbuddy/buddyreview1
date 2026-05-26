import { BarChart3, HeartHandshake, Sparkles, UsersRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/config/locales";
import type { PageHero } from "@/types/content";

type AboutHeroProps = {
  hero: PageHero;
  locale: Locale;
};

export function AboutHero({ hero, locale }: AboutHeroProps) {
  const signals = [
    {
      icon: UsersRound,
      label: locale === "th" ? "Creator community" : "Creator community"
    },
    {
      icon: BarChart3,
      label: locale === "th" ? "Data-led planning" : "Data-led planning"
    },
    {
      icon: HeartHandshake,
      label: locale === "th" ? "Brand partnership" : "Brand partnership"
    }
  ];

  return (
    <section className="border-border relative overflow-hidden border-b">
      <div className="section-shell grid min-h-[calc(100vh-4rem)] gap-10 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-20">
        <MotionFadeUp className="flex flex-col gap-7">
          <div className="border-border text-muted-foreground inline-flex w-fit items-center gap-2 rounded-md border bg-white/8 px-3 py-2 text-sm">
            <Sparkles className="text-primary size-4" />
            {hero.eyebrow?.[locale] ?? "Influencer Marketing Agency"}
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
          <div className="futuristic-hero-visual relative overflow-hidden">
            <div className="relative flex flex-col gap-5">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[1.1rem] border border-white/10">
                <Image
                  alt="Buddy Review story"
                  className="object-cover"
                  fill
                  src="/home/services-01.avif"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,9,31,0)_25%,rgba(6,9,31,0.55)_100%)]" />
              </div>
              <div className="border-border bg-brand-midnight/65 rounded-lg border p-5">
                <p className="text-primary mb-3 text-sm font-semibold">
                  {locale === "th"
                    ? "Buddy Review คือใคร"
                    : "Who Buddy Review is"}
                </p>
                <p className="text-3xl leading-tight font-semibold md:text-4xl">
                  {locale === "th"
                    ? "เอเจนซี่ Influencer Marketing ที่เชื่อมแบรนด์ ครีเอเตอร์ เทคโนโลยี และผลลัพธ์ที่วัดได้"
                    : "An influencer marketing agency connecting brands, creators, technology, and measurable outcomes"}
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {signals.map((signal) => {
                  const Icon = signal.icon;

                  return (
                    <div
                      className="rounded-[1rem] border border-white/10 bg-white/8 p-4"
                      key={signal.label}
                    >
                      <Icon className="text-brand-pink mb-8 size-5" />
                      <p className="text-muted-foreground text-sm leading-5">
                        {signal.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </MotionFadeUp>
      </div>
    </section>
  );
}
