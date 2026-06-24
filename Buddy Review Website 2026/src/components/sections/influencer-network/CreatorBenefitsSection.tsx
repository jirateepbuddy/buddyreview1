import { CheckCircle2 } from "lucide-react";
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
      <div className="editorial-panel mt-12 overflow-hidden rounded-[1.5rem]">
        {benefits.map((benefit, index) => (
          <MotionFadeUp
            key={benefit.title.en}
            transition={{ delay: index * 0.06 }}
          >
            <article className="grid gap-5 border-b border-[#5f26e5]/10 p-6 last:border-b-0 md:grid-cols-[3rem_0.36fr_1fr] md:items-center md:p-7">
              <CheckCircle2 className="text-primary size-6" />
              <div>
                {benefit.label ? (
                  <p className="text-primary mb-3 text-xs font-semibold">
                    {benefit.label[locale]}
                  </p>
                ) : null}
                <h3 className="mb-3 text-xl font-semibold">
                  {benefit.title[locale]}
                </h3>
              </div>
              <p className="text-muted-foreground text-sm leading-6">
                {benefit.description[locale]}
              </p>
            </article>
          </MotionFadeUp>
        ))}
      </div>
    </SectionShell>
  );
}
