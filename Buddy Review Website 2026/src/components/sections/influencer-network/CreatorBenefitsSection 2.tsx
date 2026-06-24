import { CheckCircle2 } from "lucide-react";
import { BentoItem } from "@/components/common/BentoGrid";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { InfluencerNetworkPageContent } from "@/types/content";

export function CreatorBenefitsSection({
  benefits,
  locale
}: {
  benefits: InfluencerNetworkPageContent["benefits"];
  locale: Locale;
}) {
  return (
    <SectionShell className="py-16 md:py-24">
      <MotionFadeUp>
        <SectionHeading
          align="center"
          description={
            locale === "th"
              ? "สิ่งที่ครีเอเตอร์ควรได้รับเมื่อทำงานกับแคมเปญแบรนด์อย่างมืออาชีพ"
              : "What creators should expect from professional brand campaign collaboration."
          }
          title={
            locale === "th"
              ? "ทำไมควรร่วมงานกับ Buddy Review"
              : "Why join Buddy Review"
          }
        />
      </MotionFadeUp>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {benefits.map((benefit, index) => (
          <MotionFadeUp
            key={benefit.title.en}
            transition={{ delay: index * 0.06 }}
          >
            <BentoItem className="h-full min-h-[18rem]">
              <CheckCircle2 className="text-primary mb-8 size-6" />
              {benefit.label ? (
                <p className="text-primary mb-3 text-xs font-semibold">
                  {benefit.label[locale]}
                </p>
              ) : null}
              <h3 className="mb-3 text-xl font-semibold">
                {benefit.title[locale]}
              </h3>
              <p className="text-muted-foreground text-sm leading-6">
                {benefit.description[locale]}
              </p>
            </BentoItem>
          </MotionFadeUp>
        ))}
      </div>
    </SectionShell>
  );
}
