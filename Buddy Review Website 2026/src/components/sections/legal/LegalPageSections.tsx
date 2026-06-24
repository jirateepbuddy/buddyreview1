import { AlertTriangle } from "lucide-react";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { LegalPageContent } from "@/types/content";

type LegalPageSectionsProps = {
  content: LegalPageContent;
  locale: Locale;
};

export function LegalPageSections({ content, locale }: LegalPageSectionsProps) {
  return (
    <>
      <SectionShell className="border-b border-border">
        <MotionFadeUp className="max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-normal text-primary">
            {content.hero.eyebrow?.[locale]}
          </p>
          <h1 className="text-4xl font-semibold leading-tight tracking-normal md:text-6xl">
            {content.hero.title[locale]}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">
            {content.hero.description[locale]}
          </p>
          <p className="mt-5 text-sm font-semibold text-foreground">
            {content.effectiveDate[locale]}
          </p>
        </MotionFadeUp>
      </SectionShell>

      <SectionShell>
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
          <MotionFadeUp className="h-fit rounded-lg border border-primary/30 bg-primary/10 p-5">
            <div className="mb-4 flex size-11 items-center justify-center rounded-md bg-primary/15 text-primary">
              <AlertTriangle />
            </div>
            <h2 className="text-2xl font-semibold">{content.reviewNotice.title[locale]}</h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              {content.reviewNotice.description[locale]}
            </p>
          </MotionFadeUp>

          <div className="grid gap-4">
            {content.sections.map((section, index) => (
              <MotionFadeUp
                className="rounded-lg border border-border bg-white/8 p-5 md:p-6"
                key={section.title.en}
                transition={{ delay: index * 0.04, duration: 0.5 }}
              >
                <h2 className="text-2xl font-semibold">{section.title[locale]}</h2>
                <div className="mt-4 grid gap-3">
                  {section.body.map((paragraph) => (
                    <p className="leading-7 text-muted-foreground" key={paragraph.en}>
                      {paragraph[locale]}
                    </p>
                  ))}
                </div>
              </MotionFadeUp>
            ))}
          </div>
        </div>
      </SectionShell>
    </>
  );
}
