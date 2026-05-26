import { BlogArticleBody } from "@/components/sections/blog/BlogArticleBody";
import { BlogDetailHero } from "@/components/sections/blog/BlogDetailHero";
import { BlogRelatedCta } from "@/components/sections/blog/BlogRelatedCta";
import type { Locale } from "@/config/locales";
import type { BlogPost } from "@/types/content";

type BlogDetailSectionsProps = {
  locale: Locale;
  post: BlogPost;
};

export function BlogDetailSections({ locale, post }: BlogDetailSectionsProps) {
  return (
    <>
      <BlogDetailHero locale={locale} post={post} />
      <BlogArticleBody locale={locale} post={post} />
      <BlogRelatedCta locale={locale} post={post} />
    </>
  );
}
