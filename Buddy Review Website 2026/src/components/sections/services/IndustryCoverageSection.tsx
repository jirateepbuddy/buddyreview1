import { Building2 } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { ServiceIndustryCoverage } from "@/types/content";

type IndustryCoverageSectionProps = {
  coverage: ServiceIndustryCoverage;
  locale: Locale;
};

export function IndustryCoverageSection({ coverage, locale }: IndustryCoverageSectionProps) {
  return (
    <SectionShell className="py-16 md:py-24">
      <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-start">
        <MotionFadeUp>
          <SectionHeading
            description={coverage.description[locale]}
            title={coverage.title[locale]}
          />
        </MotionFadeUp>

        <div className="grid gap-3 sm:grid-cols-2">
          {coverage.industries.map((industry, index) => (
            <MotionFadeUp key={industry.en} transition={{ delay: index * 0.04 }}>
              <div className="flex h-full items-center gap-3 rounded-lg border border-border bg-white/6 p-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-white/8">
                  <Building2 className="size-5 text-primary" />
                </span>
                <p className="text-sm font-semibold text-foreground">{industry[locale]}</p>
              </div>
            </MotionFadeUp>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
