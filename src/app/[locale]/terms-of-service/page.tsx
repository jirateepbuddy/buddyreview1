import type { Metadata } from "next";
import { LegalPageSections } from "@/components/sections/legal/LegalPageSections";
import type { Locale } from "@/config/locales";
import { siteConfig } from "@/config/site";
import { termsOfServiceContent } from "@/data/legal";
import { legalSeo } from "@/data/seo";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const seo = legalSeo.termsOfService;

  return {
    title: seo.title[locale],
    description: seo.description[locale],
    alternates: {
      canonical: `${siteConfig.url}/${locale}${seo.canonicalPath}`,
      languages: {
        th: `${siteConfig.url}/th${seo.canonicalPath}`,
        en: `${siteConfig.url}/en${seo.canonicalPath}`
      }
    },
    openGraph: {
      title: seo.title[locale],
      description: seo.description[locale],
      url: `${siteConfig.url}/${locale}${seo.canonicalPath}`,
      siteName: siteConfig.brandName,
      type: "website"
    }
  };
}

export default async function TermsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;

  return <LegalPageSections content={termsOfServiceContent} locale={locale} />;
}
