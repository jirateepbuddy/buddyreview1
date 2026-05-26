import { BarChart3, Globe2, Workflow } from "lucide-react";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { AboutScaleMetric } from "@/types/content";

type AboutMetricsSectionProps = {
  locale: Locale;
  metrics: AboutScaleMetric[];
};

export function AboutMetricsSection({
  locale,
  metrics
}: AboutMetricsSectionProps) {
  const icons = [Globe2, Workflow, BarChart3];

  return (
    <SectionShell className="py-16 md:py-24">
      <MotionFadeUp className="blur-gradient-surface rounded-lg p-6 md:p-8">
        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <h2 className="mb-4 text-3xl leading-tight font-semibold md:text-5xl">
              {locale === "th"
                ? "โครงสร้างทีมที่พร้อมต่อยอดให้แบรนด์"
                : "A team structure built for brand growth"}
            </h2>
            <p className="text-muted-foreground text-base leading-7">
              {locale === "th"
                ? "เราเน้นระบบการทำงานที่ทำให้แบรนด์เห็นทั้งความคิดสร้างสรรค์ ความคืบหน้า และผลลัพธ์"
                : "We focus on operating systems that make creativity, progress, and outcomes visible to brands."}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {metrics.map((metric, index) => {
              const Icon = icons[index] ?? BarChart3;

              return (
                <div className="border-border border-t pt-4" key={metric.value}>
                  <div className="bg-primary/15 text-primary mb-4 flex size-12 items-center justify-center rounded-full">
                    <Icon className="size-5" />
                  </div>
                  <p className="text-primary text-base font-semibold">
                    {metric.value}
                  </p>
                  <p className="text-foreground text-sm leading-6 font-semibold">
                    {metric.label[locale]}
                  </p>
                  <p className="text-muted-foreground mt-2 text-sm leading-6">
                    {metric.description?.[locale]}
                  </p>
                  <p className="text-muted-foreground mt-3 text-xs leading-5">
                    {metric.context[locale]}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </MotionFadeUp>
    </SectionShell>
  );
}
