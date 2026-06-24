import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Locale } from "@/config/locales";
import type { BlogPost } from "@/types/content";

type BlogPreviewSectionProps = {
  locale: Locale;
  posts: BlogPost[];
};

export function BlogPreviewSection({ locale, posts }: BlogPreviewSectionProps) {
  return (
    <SectionShell className="py-16 md:py-24">
      <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          description={
            locale === "th"
              ? "อินไซต์สำหรับแบรนด์ที่ต้องการวางแผนครีเอเตอร์ โซเชียล และการวัดผลให้แม่นขึ้น"
              : "Insights for brands planning sharper creator, social, and measurement strategies."
          }
          title={locale === "th" ? "Blog / Insights" : "Blog / Insights"}
        />
        <Link
          className="text-primary hover:text-primary/80 inline-flex items-center gap-2 text-sm font-semibold"
          href={`/${locale}/blog`}
        >
          {locale === "th" ? "อ่านบทความทั้งหมด" : "Read all insights"}
          <ArrowRight data-icon="inline-end" />
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {posts.slice(0, 2).map((post) => (
          <Link href={`/${locale}/blog/${post.slug}`} key={post.slug}>
            <Card className="h-full transition-transform duration-300 hover:-translate-y-1">
              <CardHeader>
                <p className="text-primary text-sm font-semibold">
                  {post.category[locale]}
                </p>
                <CardTitle className="text-2xl leading-tight">
                  {post.title[locale]}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6 text-sm leading-6">
                  {post.excerpt[locale]}
                </p>
                <p className="text-muted-foreground text-xs">
                  {post.readingTimeMinutes} min read · {post.publishedAt}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </SectionShell>
  );
}
