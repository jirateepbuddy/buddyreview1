import { ClipboardList } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { ServicesPageContent } from "@/types/content";

type ServicesOverviewSectionProps = {
  locale: Locale;
  overview: ServicesPageContent["overview"];
  serviceCount: number;
};

export function ServicesOverviewSection({
  locale,
  overview,
  serviceCount
}: ServicesOverviewSectionProps) {
  return (
    <SectionShell className="py-16 md:py-24">
      <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-start">
        <MotionFadeUp className="md:sticky md:top-28">
          <SectionHeading
            description={overview.description[locale]}
            title={overview.title[locale]}
          />
          <p className="text-muted-foreground mt-6 text-sm leading-6">
            {locale === "th"
              ? `${serviceCount} บริการหลักสำหรับแบรนด์ที่ต้องการทำ Influencer Marketing อย่างเป็นระบบ`
              : `${serviceCount} core services for brands that need structured influencer marketing.`}
          </p>
        </MotionFadeUp>

        <div className="grid gap-4">
          {overview.highlights.map((highlight, index) => (
            <MotionFadeUp
              key={highlight.title.en}
              transition={{ delay: index * 0.06 }}
            >
              <article className="border-border rounded-lg border bg-white/6 p-6">
                <div className="mb-5 flex items-center gap-3">
                  <span className="bg-primary text-primary-foreground flex size-10 items-center justify-center rounded-md">
                    <ClipboardList className="size-5" />
                  </span>
                  <div>
                    {highlight.label ? (
                      <p className="text-primary text-xs font-semibold">
                        {highlight.label[locale]}
                      </p>
                    ) : null}
                    <h3 className="text-xl font-semibold">
                      {highlight.title[locale]}
                    </h3>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-6">
                  {highlight.description[locale]}
                </p>
              </article>
            </MotionFadeUp>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
