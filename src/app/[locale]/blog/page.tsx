import type { Metadata } from "next";
import { BlogPageSections } from "@/components/sections/blog";
import type { Locale } from "@/config/locales";
import { siteConfig } from "@/config/site";
import { blogPageContent, blogPosts } from "@/data/blog";

const publishedPosts = blogPosts.filter((post) => post.status !== "draft");

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: blogPageContent.seo.title[locale],
    description: blogPageContent.seo.description[locale],
    alternates: {
      canonical: `${siteConfig.url}/${locale}/blog`,
      languages: {
        th: `${siteConfig.url}/th/blog`,
        en: `${siteConfig.url}/en/blog`
      }
    },
    openGraph: {
      title: blogPageContent.seo.title[locale],
      description: blogPageContent.seo.description[locale],
      url: `${siteConfig.url}/${locale}/blog`,
      siteName: siteConfig.brandName,
      type: "website"
    }
  };
}

export default async function BlogPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;

  return <BlogPageSections content={blogPageContent} locale={locale} posts={publishedPosts} />;
}
