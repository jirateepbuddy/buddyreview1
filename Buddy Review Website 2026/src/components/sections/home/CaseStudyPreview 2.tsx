import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {caseStudies.slice(0, 4).map((caseStudy, index) => (
          <MotionFadeUp
            key={caseStudy.slug}
            transition={{ delay: index * 0.06 }}
          >
            <Link href={`/${locale}/case-studies/${caseStudy.slug}`}>
              <Card className="group h-full overflow-hidden transition-transform duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <p className="text-muted-foreground text-sm">
                      {caseStudy.industry[locale]}
                    </p>
                    <ArrowRight className="text-primary transition-transform group-hover:translate-x-1" />
                  </div>
                  <CardTitle className="text-3xl">{caseStudy.brand}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-5">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1rem] border border-white/10">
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
                  <p className="text-muted-foreground text-sm leading-6">
                    {caseStudy.summary[locale]}
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {caseStudy.metrics.slice(0, 3).map((metric) => (
                      <div
                        className="rounded-md bg-white/8 p-3"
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
                </CardContent>
              </Card>
            </Link>
          </MotionFadeUp>
        ))}
      </div>
    </SectionShell>
  );
}
