import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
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

      <div className="editorial-panel overflow-hidden rounded-[1.5rem]">
        {caseStudies.map((caseStudy) => (
          <Link
            href={`/${locale}/case-studies/${caseStudy.slug}`}
            key={caseStudy.slug}
          >
            <article className="group grid gap-6 border-b border-white/10 p-6 transition-colors last:border-b-0 hover:bg-white/[0.035] md:grid-cols-[0.24fr_1fr_0.5fr_2rem] md:items-center md:p-7">
              <div>
                <p className="text-muted-foreground text-sm">
                  {caseStudy.industry[locale]}
                </p>
                <h3 className="mt-2 text-3xl font-semibold">
                  {caseStudy.brand}
                </h3>
              </div>
              <p className="text-muted-foreground text-sm leading-6">
                {caseStudy.summary[locale]}
              </p>
              <div className="grid grid-cols-3 gap-3 md:grid-cols-1">
                {caseStudy.metrics.slice(0, 3).map((metric) => (
                  <div key={`${caseStudy.slug}-${metric.value}`}>
                    <p className="font-display text-foreground text-2xl">
                      {metric.value}
                    </p>
                    <p className="text-muted-foreground text-xs">
                      {metric.label[locale]}
                    </p>
                  </div>
                ))}
              </div>
              <ArrowRight className="text-primary transition-transform group-hover:translate-x-1" />
            </article>
          </Link>
        ))}
      </div>
    </SectionShell>
  );
}
