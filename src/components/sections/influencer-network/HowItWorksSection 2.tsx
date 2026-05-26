import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { InfluencerNetworkPageContent } from "@/types/content";

export function HowItWorksSection({
  locale,
  steps
}: {
  locale: Locale;
  steps: InfluencerNetworkPageContent["steps"];
}) {
  return (
    <SectionShell className="py-16 md:py-24" id="how-it-works">
      <MotionFadeUp>
        <SectionHeading
          align="center"
          description={
            locale === "th"
              ? "ขั้นตอนการเข้าร่วมถูกออกแบบให้เข้าใจง่าย ตั้งแต่สมัครจนถึงต่อยอดงานรอบถัดไป"
              : "The joining flow is designed to be clear, from application to future campaign growth."
          }
          title={locale === "th" ? "How it works" : "How it works"}
        />
      </MotionFadeUp>
      <div className="mt-12 grid gap-4 md:grid-cols-4">
        {steps.map((step, index) => (
          <MotionFadeUp key={step.step} transition={{ delay: index * 0.05 }}>
            <article className="h-full rounded-lg border border-border bg-white/6 p-6">
              <div className="mb-8 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-md bg-primary text-sm font-semibold text-primary-foreground">
                  {step.step}
                </span>
                {index < steps.length - 1 ? <ArrowRight className="size-5 text-muted-foreground" /> : null}
              </div>
              <h3 className="mb-3 text-xl font-semibold">{step.title[locale]}</h3>
              <p className="text-sm leading-6 text-muted-foreground">{step.description[locale]}</p>
            </article>
          </MotionFadeUp>
        ))}
      </div>
    </SectionShell>
  );
}
