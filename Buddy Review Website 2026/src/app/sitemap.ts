import type { MetadataRoute } from "next";
import { locales } from "@/config/locales";
import { siteConfig } from "@/config/site";
import { blogPosts } from "@/data/blog";
import { caseStudies } from "@/data/case-studies";

const staticPaths = [
  "",
  "/about",
  "/services",
  "/case-studies",
  "/influencer-network",
  "/blog",
  "/faqs",
  "/contact",
  "/privacy-policy",
  "/terms-of-service"
] as const;

function localizedUrl(locale: string, path: string) {
  return `${siteConfig.url}/${locale}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    staticPaths.map((path) => ({
      url: localizedUrl(locale, path),
      lastModified: now,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : 0.7
    }))
  );

  const caseStudyRoutes: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    caseStudies.map((caseStudy) => ({
      url: localizedUrl(locale, `/case-studies/${caseStudy.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.65
    }))
  );

  const blogRoutes: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    blogPosts
      .filter((post) => post.status !== "draft")
      .map((post) => ({
        url: localizedUrl(locale, `/blog/${post.slug}`),
        lastModified: new Date(post.updatedAt ?? post.publishedAt),
        changeFrequency: "monthly" as const,
        priority: post.featured ? 0.7 : 0.6
      }))
  );

  return [...staticRoutes, ...caseStudyRoutes, ...blogRoutes];
}
