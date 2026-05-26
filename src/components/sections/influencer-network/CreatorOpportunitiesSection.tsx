import { BriefcaseBusiness } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { InfluencerNetworkPageContent } from "@/types/content";

export function CreatorOpportunitiesSection({
  locale,
  opportunities
}: {
  locale: Locale;
  opportunities: InfluencerNetworkPageContent["opportunities"];
}) {
  return (
    <SectionShell className="py-16 md:py-24">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <MotionFadeUp className="lg:sticky lg:top-28">
          <SectionHeading
            description={opportunities.description[locale]}
            title={opportunities.title[locale]}
          />
        </MotionFadeUp>
        <div className="grid gap-4">
          {opportunities.items.map((item, index) => (
            <MotionFadeUp
              key={item.title.en}
              transition={{ delay: index * 0.05 }}
            >
              <div className="border-border rounded-lg border bg-white/6 p-5">
                <BriefcaseBusiness className="text-primary mb-6 size-6" />
                {item.label ? (
                  <p className="text-primary mb-3 text-xs font-semibold">
                    {item.label[locale]}
                  </p>
                ) : null}
                <h3 className="mb-2 text-xl font-semibold">
                  {item.title[locale]}
                </h3>
                <p className="text-muted-foreground text-sm leading-6">
                  {item.description[locale]}
                </p>
              </div>
            </MotionFadeUp>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
