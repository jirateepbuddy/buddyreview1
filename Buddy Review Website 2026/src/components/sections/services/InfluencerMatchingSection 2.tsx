"use client";

import { Radar } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { ServicesPageContent } from "@/types/content";

type InfluencerMatchingSectionProps = {
  locale: Locale;
  matching: ServicesPageContent["influencerMatching"];
};

export function InfluencerMatchingSection({
  locale,
  matching
}: InfluencerMatchingSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <SectionShell className="py-16 md:py-24">
      <div className="blur-gradient-surface overflow-hidden rounded-lg p-6 md:p-8">
        <div className="grid gap-10 md:grid-cols-[1fr_0.9fr] md:items-center">
          <MotionFadeUp>
            <SectionHeading
              description={matching.description[locale]}
              title={matching.title[locale]}
            />
          </MotionFadeUp>

          <MotionFadeUp transition={{ delay: 0.12 }}>
            <div className="border-border bg-brand-midnight/65 rounded-lg border p-5">
              <p className="text-primary text-sm font-semibold">
                {matching.eyebrow[locale]}
              </p>
              <div className="mt-6 grid gap-3">
                {matching.criteria.map((criterion, index) => (
                  <button
                    className={`flex items-start gap-3 rounded-md border p-4 text-left transition-colors ${
                      activeIndex === index
                        ? "border-primary bg-primary/14"
                        : "border-border bg-white/8 hover:bg-white/12"
                    }`}
                    key={criterion.title.en}
                    onClick={() => setActiveIndex(index)}
                    type="button"
                  >
                    <Radar className="text-brand-pink mt-1 size-5 shrink-0" />
                    <div>
                      {criterion.label ? (
                        <p className="text-primary mb-1 text-xs font-semibold">
                          {criterion.label[locale]}
                        </p>
                      ) : null}
                      <p className="text-foreground text-sm font-semibold">
                        {criterion.title[locale]}
                      </p>
                      <p className="text-muted-foreground mt-1 text-sm leading-6">
                        {criterion.description[locale]}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </MotionFadeUp>
        </div>
      </div>
    </SectionShell>
  );
}
