import { MessageCircle } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { AboutPageContent } from "@/types/content";

type AboutCultureSectionProps = {
  culture: AboutPageContent["teamCulture"];
  locale: Locale;
};

export function AboutCultureSection({
  culture,
  locale
}: AboutCultureSectionProps) {
  return (
    <SectionShell>
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <MotionFadeUp className="lg:sticky lg:top-28">
          <SectionHeading
            description={culture.description[locale]}
            title={culture.title[locale]}
          />
        </MotionFadeUp>
        <div className="grid gap-4">
          {culture.items.map((item, index) => (
            <MotionFadeUp
              key={item.title.en}
              transition={{ delay: index * 0.06 }}
            >
              <div className="flex min-h-[11rem] gap-5 rounded-[1.1rem] border border-white/10 bg-white/6 p-5">
                <div className="bg-primary/15 text-primary flex size-12 shrink-0 items-center justify-center rounded-full">
                  <MessageCircle className="size-5" />
                </div>
                <div>
                  <p className="text-primary mb-2 text-sm font-semibold">
                    {item.value[locale]}
                  </p>
                  <h3 className="mb-2 text-xl font-semibold">
                    {item.title[locale]}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-6">
                    {item.description[locale]}
                  </p>
                </div>
              </div>
            </MotionFadeUp>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
