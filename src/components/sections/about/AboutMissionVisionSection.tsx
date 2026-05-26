import { Eye, Target } from "lucide-react";
import { BentoItem } from "@/components/common/BentoGrid";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { AboutPageContent } from "@/types/content";

type AboutMissionVisionSectionProps = {
  locale: Locale;
  mission: AboutPageContent["mission"];
  value: AboutPageContent["value"];
  vision: AboutPageContent["vision"];
};

export function AboutMissionVisionSection({
  locale,
  mission,
  value,
  vision
}: AboutMissionVisionSectionProps) {
  const items = [
    {
      icon: Target,
      principle: mission
    },
    {
      icon: Eye,
      principle: vision
    },
    {
      icon: Target,
      principle: value
    }
  ];

  return (
    <SectionShell>
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <MotionFadeUp className="lg:sticky lg:top-28">
          <SectionHeading
            description={
              locale === "th"
                ? "เราออกแบบการทำงานให้สมดุลระหว่างความคิดสร้างสรรค์ ความเข้าใจครีเอเตอร์ และมาตรฐานการวัดผล"
                : "Our work balances creative judgment, creator understanding, and measurement discipline."
            }
            title={locale === "th" ? "ภารกิจและทิศทาง" : "Mission and vision"}
          />
        </MotionFadeUp>
        <div className="grid gap-4">
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <MotionFadeUp
                key={item.principle.title.en}
                transition={{ delay: index * 0.06 }}
              >
                <BentoItem className="grid min-h-[18rem] gap-6 md:grid-cols-[4rem_1fr]">
                  <div className="bg-primary/15 text-primary flex size-14 items-center justify-center rounded-full">
                    <Icon className="size-6" />
                  </div>
                  <div>
                    <p className="text-primary mb-3 text-xs font-semibold tracking-[0.18em] uppercase">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mb-3 text-2xl font-semibold">
                      {item.principle.title[locale]}
                    </h3>
                    <p className="text-foreground mb-4 text-xl leading-8">
                      {item.principle.statement[locale]}
                    </p>
                    <p className="text-muted-foreground text-sm leading-6">
                      {item.principle.description[locale]}
                    </p>
                  </div>
                </BentoItem>
              </MotionFadeUp>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}
