import { CountUpNumber } from "@/components/common/CountUpNumber";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { Metric } from "@/types/content";

type MetricsTestimonialsSectionProps = {
  locale: Locale;
  metrics: Metric[];
};

export function MetricsTestimonialsSection({
  locale,
  metrics
}: MetricsTestimonialsSectionProps) {
  return (
    <SectionShell className="py-16 md:py-24">
      <MotionFadeUp className="blur-gradient-surface rounded-[1.25rem] p-6 md:p-8">
        <h2 className="mb-8 text-3xl font-semibold md:text-5xl">
          {locale === "th"
            ? "Scale ที่พร้อมต่อยอดให้แบรนด์"
            : "Scale ready for brand growth"}
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {metrics.map((metric) => (
            <div className="border-t border-white/12 pt-5" key={metric.value}>
              <p className="font-display text-primary text-5xl">
                <CountUpNumber value={metric.value} />
              </p>
              <p className="text-muted-foreground text-sm">
                {metric.label[locale]}
              </p>
            </div>
          ))}
        </div>
      </MotionFadeUp>
    </SectionShell>
  );
}
