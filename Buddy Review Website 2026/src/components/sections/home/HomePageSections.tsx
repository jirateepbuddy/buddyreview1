import { AwardsPartnersSection } from "@/components/sections/home/AwardsPartnersSection";
import { BlogPreviewSection } from "@/components/sections/home/BlogPreviewSection";
import { CaseStudyPreview } from "@/components/sections/home/CaseStudyPreview";
import { EntryPointsSection } from "@/components/sections/home/EntryPointsSection";
import { HomeFinalCta } from "@/components/sections/home/HomeFinalCta";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { LogoCloud } from "@/components/sections/home/LogoCloud";
import { MetricsTestimonialsSection } from "@/components/sections/home/MetricsTestimonialsSection";
import { PartnersSection } from "@/components/sections/home/PartnersSection";
import { PositioningSection } from "@/components/sections/home/PositioningSection";
import type { Locale } from "@/config/locales";
import { awards } from "@/data/awards";
import { blogPosts } from "@/data/blog";
import { caseStudies } from "@/data/case-studies";
import { homeContent } from "@/data/home";
import { partners } from "@/data/partners";
import { CampaignSimulatorSection } from "@/features/campaign-simulator/components/CampaignSimulatorSection";

export function HomePageSections({ locale }: { locale: Locale }) {
  return (
    <>
      <HomeHero hero={homeContent.hero} locale={locale} />
      <LogoCloud />
      <PositioningSection
        locale={locale}
        positioning={homeContent.positioning}
        values={homeContent.values}
      />
      <CampaignSimulatorSection locale={locale} />
      <CaseStudyPreview caseStudies={caseStudies} locale={locale} />
      <MetricsTestimonialsSection
        locale={locale}
        metrics={homeContent.metrics}
      />
      <AwardsPartnersSection awards={awards} locale={locale} />
      <PartnersSection locale={locale} partners={partners} />
      <EntryPointsSection locale={locale} />
      <BlogPreviewSection locale={locale} posts={blogPosts} />
      <HomeFinalCta locale={locale} />
    </>
  );
}
