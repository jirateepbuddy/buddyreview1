import { BlogCategoryFilterSection } from "@/components/sections/blog/BlogCategoryFilterSection";
import { BlogFeaturedSection } from "@/components/sections/blog/BlogFeaturedSection";
import { BlogHero } from "@/components/sections/blog/BlogHero";
import { BlogListingSection } from "@/components/sections/blog/BlogListingSection";
import { BlogRelatedCta } from "@/components/sections/blog/BlogRelatedCta";
import type { Locale } from "@/config/locales";
import type { BlogPageContent, BlogPost } from "@/types/content";

type BlogPageSectionsProps = {
  content: BlogPageContent;
  locale: Locale;
  posts: BlogPost[];
};

export function BlogPageSections({ content, locale, posts }: BlogPageSectionsProps) {
  return (
    <>
      <BlogHero content={content} locale={locale} posts={posts} />
      <BlogFeaturedSection content={content} locale={locale} posts={posts} />
      <BlogCategoryFilterSection categories={content.categories} locale={locale} />
      <BlogListingSection locale={locale} posts={posts} />
      <BlogRelatedCta content={content} locale={locale} />
    </>
  );
}
