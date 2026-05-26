import { IndustryCoverageSection } from "@/components/sections/services/IndustryCoverageSection";
import { InfluencerMatchingSection } from "@/components/sections/services/InfluencerMatchingSection";
import { ServicesClosingCta } from "@/components/sections/services/ServicesClosingCta";
import { ServicesGridSection } from "@/components/sections/services/ServicesGridSection";
import { ServicesHero } from "@/components/sections/services/ServicesHero";
import { ServicesOverviewSection } from "@/components/sections/services/ServicesOverviewSection";
import { ServicesPackagesSection } from "@/components/sections/services/ServicesPackagesSection";
import { ServicesWorkflowSection } from "@/components/sections/services/ServicesWorkflowSection";
import type { Locale } from "@/config/locales";
import { servicesContent } from "@/data/services";

export function ServicesPageSections({ locale }: { locale: Locale }) {
  return (
    <>
      <ServicesHero hero={servicesContent.hero} locale={locale} />
      <ServicesOverviewSection
        locale={locale}
        overview={servicesContent.overview}
        serviceCount={servicesContent.services.length}
      />
      <ServicesGridSection
        locale={locale}
        services={servicesContent.services}
      />
      <ServicesPackagesSection
        locale={locale}
        packages={servicesContent.packages}
      />
      <InfluencerMatchingSection
        locale={locale}
        matching={servicesContent.influencerMatching}
      />
      <ServicesWorkflowSection
        locale={locale}
        workflow={servicesContent.workflowSection}
      />
      <IndustryCoverageSection
        coverage={servicesContent.industryCoverage}
        locale={locale}
      />
      <ServicesClosingCta cta={servicesContent.serviceCta} locale={locale} />
    </>
  );
}
