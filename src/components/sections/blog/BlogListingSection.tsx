import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Locale } from "@/config/locales";
import type { BlogPost } from "@/types/content";
import { formatPostDate } from "@/components/sections/blog/blog-utils";

type BlogListingSectionProps = {
  locale: Locale;
  posts: BlogPost[];
};

export function BlogListingSection({ locale, posts }: BlogListingSectionProps) {
  return (
    <SectionShell className="py-16 md:py-24">
      <div className="mb-10">
        <SectionHeading
          description={
            locale === "th"
              ? "เลือกอ่านอินไซต์ตามหัวข้อ กลยุทธ์ และสิ่งที่ทีมแบรนด์ต้องใช้ก่อนเริ่มแคมเปญ"
              : "Browse insights by topic, strategy, and what brand teams need before campaign launch."
          }
          title={locale === "th" ? "Insight library" : "Insight library"}
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {posts.map((post) => (
          <Link href={`/${locale}/blog/${post.slug}`} key={post.slug}>
            <Card className="group h-full transition-transform duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="mb-4 flex items-center justify-between gap-4">
                  <p className="text-primary text-sm font-semibold">
                    {post.category[locale]}
                  </p>
                  <ArrowRight className="text-primary transition-transform group-hover:translate-x-1" />
                </div>
                <CardTitle className="text-2xl leading-tight">
                  {post.title[locale]}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-5">
                <p className="text-muted-foreground mt-3 text-sm leading-6">
                  {post.excerpt[locale]}
                </p>
                <div className="flex flex-wrap gap-2">
                  {(post.tags ?? [post.category]).slice(0, 3).map((tag) => (
                    <span
                      className="text-muted-foreground rounded-sm bg-white/8 px-2 py-1 text-xs"
                      key={tag.en}
                    >
                      {tag[locale]}
                    </span>
                  ))}
                </div>
                <p className="text-muted-foreground text-xs">
                  {post.readingTimeMinutes} min read ·{" "}
                  {formatPostDate(post.publishedAt, locale)}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </SectionShell>
  );
}
