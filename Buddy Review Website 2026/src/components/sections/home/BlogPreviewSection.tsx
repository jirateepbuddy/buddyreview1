import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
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

      <div className="editorial-panel divide-y divide-white/10 overflow-hidden rounded-[1.5rem]">
        {posts.slice(0, 2).map((post) => (
          <Link href={`/${locale}/blog/${post.slug}`} key={post.slug}>
            <article className="group grid gap-5 p-6 transition-colors hover:bg-white/[0.035] md:grid-cols-[0.32fr_0.68fr] md:p-8">
              <div>
                <p className="text-primary text-sm font-semibold">
                  {post.category[locale]}
                </p>
                <h3 className="mt-4 text-2xl leading-tight font-semibold md:text-3xl">
                  {post.title[locale]}
                </h3>
              </div>
              <div>
                <p className="text-muted-foreground text-sm leading-6">
                  {post.excerpt[locale]}
                </p>
                <p className="text-muted-foreground mt-6 text-xs">
                  {post.readingTimeMinutes} min read · {post.publishedAt}
                </p>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </SectionShell>
  );
}
