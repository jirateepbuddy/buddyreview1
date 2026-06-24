import type { Metadata } from "next";
import { CaseStudiesPageSections } from "@/components/sections/case-studies/CaseStudiesPageSections";
import type { Locale } from "@/config/locales";
import { siteConfig } from "@/config/site";
import { caseStudiesContent } from "@/data/case-studies";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: caseStudiesContent.seo.title[locale],
    description: caseStudiesContent.seo.description[locale],
    alternates: {
      canonical: `${siteConfig.url}/${locale}/case-studies`,
      languages: {
        th: `${siteConfig.url}/th/case-studies`,
        en: `${siteConfig.url}/en/case-studies`
      }
    },
    openGraph: {
      title: caseStudiesContent.seo.title[locale],
      description: caseStudiesContent.seo.description[locale],
      url: `${siteConfig.url}/${locale}/case-studies`,
      siteName: siteConfig.brandName,
      type: "website"
    }
  };
}

export default async function CaseStudiesPage({
  params
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;

  return <CaseStudiesPageSections locale={locale} />;
}
