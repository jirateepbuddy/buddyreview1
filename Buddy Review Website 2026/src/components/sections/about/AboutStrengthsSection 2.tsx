import { CheckCircle2 } from "lucide-react";
import { BentoItem } from "@/components/common/BentoGrid";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { AboutStrength } from "@/types/content";

type AboutStrengthsSectionProps = {
  locale: Locale;
  strengths: AboutStrength[];
};

export function AboutStrengthsSection({
  locale,
  strengths
}: AboutStrengthsSectionProps) {
  return (
    <SectionShell className="py-16 md:py-24">
      <MotionFadeUp>
        <SectionHeading
          align="center"
          description={
            locale === "th"
              ? "จุดแข็งหลักที่ทำให้ทีมสามารถดูแลแคมเปญตั้งแต่ภาพใหญ่จนถึงรายละเอียดหน้างาน"
              : "Core strengths that help the team manage campaigns from strategy through execution details."
          }
          title={
            locale === "th"
              ? "สิ่งที่ Buddy Review ทำได้ดี"
              : "What Buddy Review does well"
          }
        />
      </MotionFadeUp>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {strengths.map((strength, index) => (
          <MotionFadeUp
            key={strength.title.en}
            transition={{ delay: index * 0.06 }}
          >
            <BentoItem className="h-full min-h-[22rem]">
              <CheckCircle2 className="text-primary mb-10 size-6" />
              <h3 className="mb-3 text-xl font-semibold">
                {strength.title[locale]}
              </h3>
              <p className="text-muted-foreground text-sm leading-6">
                {strength.description[locale]}
              </p>
              <ul className="flex flex-col gap-3">
                {strength.proofPoints.map((point) => (
                  <li
                    className="text-muted-foreground flex gap-3 text-sm leading-6"
                    key={point.en}
                  >
                    <CheckCircle2 className="text-primary mt-1 size-4 shrink-0" />
                    <span>{point[locale]}</span>
                  </li>
                ))}
              </ul>
            </BentoItem>
          </MotionFadeUp>
        ))}
      </div>
    </SectionShell>
  );
}
