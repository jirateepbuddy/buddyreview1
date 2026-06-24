import { BentoGrid, BentoItem } from "@/components/common/BentoGrid";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import Image from "next/image";
import type { Locale } from "@/config/locales";
import type { ContentBlock } from "@/types/content";

type PositioningSectionProps = {
  locale: Locale;
  positioning: ContentBlock;
  values: ContentBlock[];
};

export function PositioningSection({
  locale,
  positioning,
  values
}: PositioningSectionProps) {
  return (
    <SectionShell className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <MotionFadeUp className="lg:sticky lg:top-28">
          <SectionHeading
            description={positioning.description[locale]}
            title={positioning.title[locale]}
          />
        </MotionFadeUp>
        <BentoGrid>
          {values.map((value, index) => (
            <MotionFadeUp
              className={
                index === 0 || index === 3 ? "md:col-span-4" : "md:col-span-2"
              }
              key={value.title.en}
              transition={{ delay: index * 0.05 }}
            >
              <BentoItem className="group h-full overflow-hidden border border-white/10">
                <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-[0.9rem]">
                  <Image
                    alt={value.title[locale]}
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    fill
                    src={
                      index === 0
                        ? "/home/services-01.avif"
                        : index === 1
                          ? "/home/services-02.avif"
                          : index === 2
                            ? "/home/services-03.avif"
                            : "/home/services-04.avif"
                    }
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,9,31,0)_28%,rgba(6,9,31,0.48)_100%)]" />
                </div>
                <h3 className="mb-3 text-xl font-semibold">
                  {value.title[locale]}
                </h3>
                <p className="text-muted-foreground text-sm leading-6">
                  {value.description[locale]}
                </p>
              </BentoItem>
            </MotionFadeUp>
          ))}
        </BentoGrid>
      </div>
    </SectionShell>
  );
}
