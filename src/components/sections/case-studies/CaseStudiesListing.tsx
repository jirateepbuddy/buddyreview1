import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Locale } from "@/config/locales";
import type { CaseStudiesPageContent, CaseStudy } from "@/types/content";

type CaseStudiesListingProps = {
  caseStudies: CaseStudy[];
  filters: CaseStudiesPageContent["filters"];
  locale: Locale;
};

export function CaseStudiesListing({
  caseStudies,
  filters,
  locale
}: CaseStudiesListingProps) {
  return (
    <SectionShell className="py-16 md:py-24">
      <div className="mb-10 flex flex-col gap-6">
        <SectionHeading
          description={
            locale === "th"
              ? "เลือกดูเคสตามอุตสาหกรรม แพลตฟอร์ม และผลลัพธ์หลักของแคมเปญ"
              : "Browse campaign examples by industry, platform, and core outcome."
          }
          title={locale === "th" ? "Case study library" : "Case study library"}
        />
        <div className="flex flex-wrap gap-2">
          {filters.industries.map((industry) => (
            <span
              className="border-border text-muted-foreground rounded-md border bg-white/6 px-3 py-2 text-xs font-semibold"
              key={industry.en}
            >
              {industry[locale]}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {caseStudies.map((caseStudy) => (
          <Link
            href={`/${locale}/case-studies/${caseStudy.slug}`}
            key={caseStudy.slug}
          >
            <Card className="group h-full transition-transform duration-300 hover:-translate-y-1">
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
                <div className="flex flex-wrap gap-2">
                  {caseStudy.platforms.map((platform) => (
                    <span
                      className="text-muted-foreground rounded-sm bg-white/8 px-2 py-1 text-xs"
                      key={platform}
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </SectionShell>
  );
}
