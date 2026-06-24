"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { AboutPageContent } from "@/types/content";
import { cn } from "@/lib/utils";

type AboutJourneySectionProps = {
  journey: AboutPageContent["journey"];
  locale: Locale;
};

export function AboutJourneySection({
  journey,
  locale
}: AboutJourneySectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = journey[activeIndex] ?? journey[0];

  if (!active) {
    return null;
  }

  return (
    <SectionShell className="py-16 md:py-24">
      <MotionFadeUp>
        <SectionHeading
          align="center"
          description={
            locale === "th"
              ? "เลือกปีเพื่อดูเส้นทางการเติบโตของ Buddy Review จากช่วงทดลองโปรดักต์ สู่แพลตฟอร์มและรางวัลระดับอุตสาหกรรม"
              : "Select a year to explore Buddy Review's growth from product exploration to platform scale and industry recognition."
          }
          title="Our Journey"
        />
      </MotionFadeUp>

      <MotionFadeUp
        className="journey-console mt-12 overflow-hidden rounded-[2rem] border border-white/12 bg-white/8 shadow-[0_30px_120px_rgba(1,8,47,0.24)] backdrop-blur-2xl"
        transition={{ delay: 0.08, duration: 0.6 }}
      >
        <div className="grid min-h-[34rem] lg:grid-cols-[0.76fr_1.24fr]">
          <div className="relative border-b border-white/10 p-5 md:p-7 lg:border-r lg:border-b-0">
            <p className="text-brand-pink mb-5 text-xs font-semibold tracking-[0.22em] uppercase">
              {locale === "th" ? "Timeline control" : "Timeline control"}
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {journey.map((item, index) => (
                <button
                  className={cn(
                    "group flex items-center justify-between gap-4 rounded-full border px-4 py-3 text-left transition-colors",
                    activeIndex === index
                      ? "border-brand-pink bg-brand-pink text-white shadow-[0_16px_40px_rgba(255,0,137,0.26)]"
                      : "border-white/10 bg-white/6 text-white/70 hover:bg-white/10 hover:text-white"
                  )}
                  key={item.year}
                  onClick={() => setActiveIndex(index)}
                  type="button"
                >
                  <span className="font-display text-xl">{item.year}</span>
                  <ArrowRight
                    className={cn(
                      "size-4 transition-transform group-hover:translate-x-1",
                      activeIndex === index ? "text-white" : "text-brand-pink"
                    )}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="relative grid overflow-hidden md:grid-cols-[0.9fr_1.1fr]">
            <div className="relative min-h-[22rem] md:min-h-full">
              <Image
                alt={active.title[locale]}
                className="object-cover"
                fill
                priority
                src={active.image}
              />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,9,31,0.2),rgba(6,9,31,0.84))]" />
              <div className="absolute right-5 bottom-5 left-5">
                <p className="font-display text-6xl text-white md:text-7xl">
                  {active.year}
                </p>
              </div>
            </div>

            <div className="relative flex flex-col justify-center p-6 md:p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,0,137,0.16),transparent_22rem)]" />
              <div className="relative">
                <p className="text-brand-pink mb-4 text-xs font-semibold tracking-[0.22em] uppercase">
                  {locale === "th"
                    ? `Milestone ${activeIndex + 1}`
                    : `Milestone ${activeIndex + 1}`}
                </p>
                <h3 className="mb-5 text-3xl leading-tight font-semibold md:text-5xl">
                  {active.title[locale]}
                </h3>
                <p className="text-muted-foreground text-base leading-8">
                  {active.description[locale]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </MotionFadeUp>
    </SectionShell>
  );
}
