import Image from "next/image";
import { Award } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { AboutPageContent } from "@/types/content";

type AboutAwardsSectionProps = {
  awards: AboutPageContent["awards"];
  locale: Locale;
};

export function AboutAwardsSection({
  awards,
  locale
}: AboutAwardsSectionProps) {
  const award = awards[0];

  if (!award) {
    return null;
  }

  return (
    <SectionShell className="py-16 md:py-24">
      <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
        <MotionFadeUp>
          <SectionHeading
            description={
              locale === "th"
                ? "รางวัลที่ยืนยันการใช้งานและความน่าเชื่อถือของ Buddy Review ในฐานะ MarTech Provider"
                : "Recognition that validates Buddy Review's adoption and credibility as a MarTech provider."
            }
            title="Our Awards"
          />
        </MotionFadeUp>
        <MotionFadeUp>
          <article className="blur-gradient-surface overflow-hidden rounded-[1.25rem] p-5 md:p-6">
            <div className="mb-5 flex items-center justify-between">
              <Award className="text-primary" />
              <span className="rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-white/60 uppercase">
                2025
              </span>
            </div>
            <div className="relative mb-5 aspect-[16/9] overflow-hidden rounded-[1rem] border border-white/10">
              <Image
                alt={award.name}
                className="object-cover"
                fill
                src={award.image}
              />
            </div>
            <h3 className="mb-3 text-2xl font-semibold">{award.name}</h3>
            <p className="text-muted-foreground leading-7">
              {award.description[locale]}
            </p>
          </article>
        </MotionFadeUp>
      </div>
    </SectionShell>
  );
}
