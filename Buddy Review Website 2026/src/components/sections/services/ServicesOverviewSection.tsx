import {
  BadgeDollarSign,
  Bot,
  ChartNoAxesCombined,
  ClipboardCheck,
  Target
} from "lucide-react";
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
  const offerIcons = [
    Target,
    Bot,
    ClipboardCheck,
    BadgeDollarSign,
    ChartNoAxesCombined
  ];

  return (
    <SectionShell className="py-16 md:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <MotionFadeUp>
          <SectionHeading
            align="center"
            description={overview.description[locale]}
            title={overview.eyebrow[locale]}
          />
          <p className="text-foreground mx-auto mt-6 max-w-3xl text-2xl leading-tight font-semibold md:text-4xl">
            {overview.title[locale]}
          </p>
          <p className="text-muted-foreground mx-auto mt-5 max-w-2xl text-sm leading-6 md:text-base">
            {locale === "th"
              ? `${serviceCount} รูปแบบบริการหลักสำหรับแคมเปญอินฟลูเอนเซอร์ที่ต้องการทั้งภาพลักษณ์ ยอดขาย และการวัดผล`
              : `${serviceCount} core service formats for influencer campaigns that need brand impact, sales outcomes, and measurement.`}
          </p>
        </MotionFadeUp>
      </div>

      <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
        {overview.highlights.map((highlight, index) => {
          const Icon = offerIcons[index] ?? Target;
          const isLastRowCenter = index > 2;

          return (
            <MotionFadeUp
              className={isLastRowCenter ? "md:translate-x-1/2" : undefined}
              key={highlight.title.en}
              transition={{ delay: index * 0.06 }}
            >
              <article className="group mx-auto flex max-w-sm flex-col items-center text-center">
                <div className="relative mb-6 grid size-32 place-items-center rounded-[2rem] bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,0.28),rgba(255,0,137,0.08)_42%,rgba(95,38,229,0.18))] shadow-[0_24px_70px_rgba(95,38,229,0.22)] ring-1 ring-white/12">
                  <div className="absolute inset-3 rounded-[1.55rem] bg-white/[0.045]" />
                  <Icon className="text-primary relative size-14 drop-shadow-[0_10px_28px_rgba(255,0,137,0.45)]" />
                </div>
                <p className="text-primary text-2xl font-semibold md:text-3xl">
                  {highlight.title[locale]}
                </p>
                <p className="text-muted-foreground mt-4 text-base leading-7">
                  {highlight.description[locale]}
                </p>
              </article>
            </MotionFadeUp>
          );
        })}
      </div>
    </SectionShell>
  );
}
