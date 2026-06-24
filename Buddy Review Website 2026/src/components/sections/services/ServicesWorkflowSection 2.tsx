import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { ServicesPageContent } from "@/types/content";

type ServicesWorkflowSectionProps = {
  locale: Locale;
  workflow: ServicesPageContent["workflowSection"];
};

export function ServicesWorkflowSection({
  locale,
  workflow
}: ServicesWorkflowSectionProps) {
  return (
    <SectionShell className="py-16 md:py-24">
      <MotionFadeUp>
        <SectionHeading
          align="center"
          description={workflow.description[locale]}
          title={workflow.title[locale]}
        />
      </MotionFadeUp>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {workflow.steps.map((step, index) => (
          <MotionFadeUp key={step.step} transition={{ delay: index * 0.05 }}>
            <article className="border-border h-full rounded-lg border bg-white/6 p-6">
              <div className="mb-8 flex items-center gap-3">
                <span className="bg-primary text-primary-foreground flex size-10 items-center justify-center rounded-md text-sm font-semibold">
                  {step.step}
                </span>
                {index < workflow.steps.length - 1 ? (
                  <ArrowRight className="text-muted-foreground size-5" />
                ) : null}
              </div>
              <h3 className="text-xl font-semibold">{step.title[locale]}</h3>
              <p className="text-muted-foreground mt-3 text-sm leading-6">
                {step.description[locale]}
              </p>
            </article>
          </MotionFadeUp>
        ))}
      </div>
    </SectionShell>
  );
}
