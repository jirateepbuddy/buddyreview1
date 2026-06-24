import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { CaseStudy } from "@/types/content";

type CaseStudyPreviewProps = {
  locale: Locale;
  caseStudies: CaseStudy[];
};

export function CaseStudyPreview({
  locale,
  caseStudies
}: CaseStudyPreviewProps) {
  return (
    <SectionShell className="py-16 md:py-24">
      <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          description={
            locale === "th"
              ? "ตัวอย่างผลงานที่ใช้ครีเอเตอร์ ข้อมูล และการบริหารแคมเปญเพื่อสร้างผลลัพธ์ที่วัดได้"
              : "Selected work where creator strategy, data, and campaign management produced measurable outcomes."
          }
          title={locale === "th" ? "Success Stories" : "Success Stories"}
        />
        <Link
          className="text-primary hover:text-primary/80 inline-flex items-center gap-2 text-sm font-semibold"
          href={`/${locale}/case-studies`}
        >
          {locale === "th" ? "ดูผลงานทั้งหมด" : "View all case studies"}
          <ArrowRight data-icon="inline-end" />
        </Link>
      </div>

      <div className="editorial-panel overflow-hidden rounded-[1.5rem]">
        {caseStudies.slice(0, 4).map((caseStudy, index) => (
          <MotionFadeUp
            key={caseStudy.slug}
            transition={{ delay: index * 0.06 }}
          >
            <Link href={`/${locale}/case-studies/${caseStudy.slug}`}>
              <article className="group grid gap-6 border-b border-white/10 p-5 transition-colors last:border-b-0 hover:bg-white/[0.035] md:grid-cols-[11rem_1fr_0.8fr] md:items-center md:p-7">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[0.8rem] border border-white/10">
                  <Image
                    alt={caseStudy.brand}
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    fill
                    src={
                      caseStudy.slug === "nissin"
                        ? "/branding/partner-04.avif"
                        : caseStudy.slug === "viu"
                          ? "/branding/partner-10.avif"
                          : caseStudy.slug === "watsons"
                            ? "/branding/partner-02.avif"
                            : "/branding/partner-06.avif"
                    }
                  />
                </div>
                <div>
                  <div className="mb-3 flex items-center gap-4">
                    <p className="text-muted-foreground text-sm">
                      {caseStudy.industry[locale]}
                    </p>
                    <ArrowRight className="text-primary transition-transform group-hover:translate-x-1" />
                  </div>
                  <h3 className="text-3xl font-semibold">{caseStudy.brand}</h3>
                  <p className="text-muted-foreground mt-3 text-sm leading-6">
                    {caseStudy.summary[locale]}
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-2 md:grid-cols-1">
                  {caseStudy.metrics.slice(0, 3).map((metric) => (
                    <div
                      className="border-b border-white/10 pb-2 last:border-b-0"
                      key={`${caseStudy.slug}-${metric.value}`}
                    >
                      <p className="font-display text-foreground text-2xl">
                        {metric.value}
                      </p>
                      <p className="text-muted-foreground text-xs">
                        {metric.label[locale]}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            </Link>
          </MotionFadeUp>
        ))}
      </div>
    </SectionShell>
  );
}
