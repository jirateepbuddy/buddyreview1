import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogDetailSections } from "@/components/sections/blog";
import type { Locale } from "@/config/locales";
import { siteConfig } from "@/config/site";
import { blogPosts } from "@/data/blog";

const publishedPosts = blogPosts.filter((post) => post.status !== "draft");

export function generateStaticParams() {
  return publishedPosts.flatMap((post) => [
    { locale: "th", slug: post.slug },
    { locale: "en", slug: post.slug }
  ]);
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = publishedPosts.find((item) => item.slug === slug);

  if (!post) {
    return {};
  }

  return {
    title: post.seo.title[locale],
    description: post.seo.description[locale],
    alternates: {
      canonical: `${siteConfig.url}/${locale}/blog/${post.slug}`,
      languages: {
        th: `${siteConfig.url}/th/blog/${post.slug}`,
        en: `${siteConfig.url}/en/blog/${post.slug}`
      }
    },
    openGraph: {
      title: post.seo.title[locale],
      description: post.seo.description[locale],
      url: `${siteConfig.url}/${locale}/blog/${post.slug}`,
      siteName: siteConfig.brandName,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt
    }
  };
}

export default async function BlogDetailPage({
  params
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = publishedPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return <BlogDetailSections locale={locale} post={post} />;
}
