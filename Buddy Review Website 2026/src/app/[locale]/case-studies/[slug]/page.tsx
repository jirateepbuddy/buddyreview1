import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyDetailSections } from "@/components/sections/case-studies/CaseStudyDetailSections";
import type { Locale } from "@/config/locales";
import { siteConfig } from "@/config/site";
import { caseStudies } from "@/data/case-studies";

export function generateStaticParams() {
  return caseStudies.flatMap((caseStudy) => [
    { locale: "th", slug: caseStudy.slug },
    { locale: "en", slug: caseStudy.slug }
  ]);
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const caseStudy = caseStudies.find((item) => item.slug === slug);

  if (!caseStudy) {
    return {};
  }

  return {
    title: caseStudy.seo.title[locale],
    description: caseStudy.seo.description[locale],
    alternates: {
      canonical: `${siteConfig.url}/${locale}/case-studies/${caseStudy.slug}`,
      languages: {
        th: `${siteConfig.url}/th/case-studies/${caseStudy.slug}`,
        en: `${siteConfig.url}/en/case-studies/${caseStudy.slug}`
      }
    },
    openGraph: {
      title: caseStudy.seo.title[locale],
      description: caseStudy.seo.description[locale],
      url: `${siteConfig.url}/${locale}/case-studies/${caseStudy.slug}`,
      siteName: siteConfig.brandName,
      type: "article"
    }
  };
}

export default async function CaseStudyDetailPage({
  params
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const caseStudy = caseStudies.find((item) => item.slug === slug);

  if (!caseStudy) {
    notFound();
  }

  return <CaseStudyDetailSections caseStudy={caseStudy} locale={locale} />;
}
