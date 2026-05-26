import { CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { CaseStudiesPageContent } from "@/types/content";
import type { Locale } from "@/config/locales";

type CaseStudiesOverviewProps = {
  locale: Locale;
  overview: CaseStudiesPageContent["overview"];
};

export function CaseStudiesOverview({
  locale,
  overview
}: CaseStudiesOverviewProps) {
  return (
    <SectionShell className="py-16 md:py-24">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <MotionFadeUp className="lg:sticky lg:top-28">
          <SectionHeading
            description={overview.description[locale]}
            title={overview.title[locale]}
          />
        </MotionFadeUp>
        <div className="grid gap-4">
          {overview.highlights.map((highlight, index) => (
            <MotionFadeUp
              key={highlight.title.en}
              transition={{ delay: index * 0.05 }}
            >
              <div className="border-border rounded-lg border bg-white/6 p-5">
                <div className="mb-4 flex items-center gap-3">
                  <CheckCircle2 className="text-primary size-5" />
                  {highlight.label ? (
                    <p className="text-primary text-xs font-semibold">
                      {highlight.label[locale]}
                    </p>
                  ) : null}
                </div>
                <h3 className="mb-2 text-xl font-semibold">
                  {highlight.title[locale]}
                </h3>
                <p className="text-muted-foreground text-sm leading-6">
                  {highlight.description[locale]}
                </p>
              </div>
            </MotionFadeUp>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
