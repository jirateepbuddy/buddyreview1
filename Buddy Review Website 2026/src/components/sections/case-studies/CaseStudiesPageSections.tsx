import { CaseStudiesClosingCta } from "@/components/sections/case-studies/CaseStudiesClosingCta";
import { CaseStudiesHero } from "@/components/sections/case-studies/CaseStudiesHero";
import { CaseStudiesListing } from "@/components/sections/case-studies/CaseStudiesListing";
import { CaseStudiesOverview } from "@/components/sections/case-studies/CaseStudiesOverview";
import type { Locale } from "@/config/locales";
import { caseStudies, caseStudiesContent } from "@/data/case-studies";

export function CaseStudiesPageSections({ locale }: { locale: Locale }) {
  return (
    <>
      <CaseStudiesHero hero={caseStudiesContent.hero} locale={locale} />
      <CaseStudiesOverview locale={locale} overview={caseStudiesContent.overview} />
      <CaseStudiesListing
        caseStudies={caseStudies}
        filters={caseStudiesContent.filters}
        locale={locale}
      />
      <CaseStudiesClosingCta cta={caseStudiesContent.listingCta} locale={locale} />
    </>
  );
}
