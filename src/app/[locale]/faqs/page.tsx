import type { Metadata } from "next";
import { FaqsPageSections } from "@/components/sections/faqs/FaqsPageSections";
import type { Locale } from "@/config/locales";
import { siteConfig } from "@/config/site";
import { faqPageContent } from "@/data/faqs";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: faqPageContent.seo.title[locale],
    description: faqPageContent.seo.description[locale],
    alternates: {
      canonical: `${siteConfig.url}/${locale}/faqs`,
      languages: {
        th: `${siteConfig.url}/th/faqs`,
        en: `${siteConfig.url}/en/faqs`
      }
    },
    openGraph: {
      title: faqPageContent.seo.title[locale],
      description: faqPageContent.seo.description[locale],
      url: `${siteConfig.url}/${locale}/faqs`,
      siteName: siteConfig.brandName,
      type: "website"
    }
  };
}

export default async function FaqsPage({
  params,
  searchParams
}: {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ audience?: string }>;
}) {
  const [{ locale }, { audience }] = await Promise.all([params, searchParams]);

  return <FaqsPageSections initialAudience={audience} locale={locale} />;
}
