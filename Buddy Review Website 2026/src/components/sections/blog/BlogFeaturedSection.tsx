import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Locale } from "@/config/locales";
import type { BlogPageContent, BlogPost } from "@/types/content";
import { formatPostDate, getFeaturedPost } from "@/components/sections/blog/blog-utils";

type BlogFeaturedSectionProps = {
  content: BlogPageContent;
  locale: Locale;
  posts: BlogPost[];
};

export function BlogFeaturedSection({ content, locale, posts }: BlogFeaturedSectionProps) {
  const featuredPost = getFeaturedPost(posts);

  if (!featuredPost) {
    return null;
  }

  return (
    <SectionShell className="py-16 md:py-24">
      <div className="mb-10">
        <SectionHeading
          description={content.intro.description[locale]}
          title={content.intro.title[locale]}
        />
      </div>
      <Link href={`/${locale}/blog/${featuredPost.slug}`}>
        <Card className="group overflow-hidden transition-transform duration-300 hover:-translate-y-1">
          <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
            <CardHeader className="p-6 md:p-8">
              <p className="mb-4 text-sm font-semibold text-primary">{content.featuredLabel[locale]}</p>
              <CardTitle className="text-4xl leading-tight md:text-5xl">
                {featuredPost.title[locale]}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col justify-between gap-8 p-6 md:p-8">
              <p className="text-base leading-7 text-muted-foreground">
                {featuredPost.dek?.[locale] ?? featuredPost.excerpt[locale]}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-muted-foreground">
                  {featuredPost.category[locale]} · {featuredPost.readingTimeMinutes} min read ·{" "}
                  {formatPostDate(featuredPost.publishedAt, locale)}
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  {locale === "th" ? "อ่านบทความ" : "Read insight"}
                  <ArrowRight className="transition-transform group-hover:translate-x-1" data-icon="inline-end" />
                </span>
              </div>
            </CardContent>
          </div>
        </Card>
      </Link>
    </SectionShell>
  );
}
