import Link from "next/link";
import { ArrowLeft, Clock3 } from "lucide-react";
import { SectionShell } from "@/components/common/SectionShell";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/config/locales";
import type { BlogPost } from "@/types/content";
import { formatPostDate } from "@/components/sections/blog/blog-utils";

type BlogDetailHeroProps = {
  locale: Locale;
  post: BlogPost;
};

export function BlogDetailHero({ locale, post }: BlogDetailHeroProps) {
  return (
    <SectionShell className="min-h-[78svh] pt-[calc(var(--site-header-height)+var(--hero-nav-gap))] md:pt-[calc(var(--site-header-height)+var(--hero-nav-gap))]">
      <div className="mb-8">
        <Button asChild size="sm" variant="ghost">
          <Link href={`/${locale}/blog`}>
            <ArrowLeft data-icon="inline-start" />
            {locale === "th" ? "กลับไปหน้า Blog" : "Back to insights"}
          </Link>
        </Button>
      </div>
      <div className="grid gap-10 lg:grid-cols-[1fr_0.75fr] lg:items-start">
        <div className="flex flex-col gap-6">
          <p className="text-sm font-semibold text-primary">{post.category[locale]}</p>
          <h1 className="max-w-5xl text-5xl font-semibold leading-tight tracking-normal md:text-7xl">
            {post.title[locale]}
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
            {post.dek?.[locale] ?? post.excerpt[locale]}
          </p>
        </div>
        <aside className="blur-gradient-surface rounded-lg p-6">
          <div className="mb-6 flex items-center gap-3">
            <Clock3 className="size-5 text-primary" />
            <p className="text-sm font-semibold text-primary">
              {post.readingTimeMinutes} min read
            </p>
          </div>
          <div className="grid gap-3">
            <MetaRow label={locale === "th" ? "เผยแพร่" : "Published"} value={formatPostDate(post.publishedAt, locale)} />
            {post.updatedAt ? (
              <MetaRow label={locale === "th" ? "อัปเดต" : "Updated"} value={formatPostDate(post.updatedAt, locale)} />
            ) : null}
            {post.author ? (
              <MetaRow label={locale === "th" ? "ผู้เขียน" : "Author"} value={post.author.name} />
            ) : null}
            {post.audience ? (
              <MetaRow label={locale === "th" ? "เหมาะสำหรับ" : "Audience"} value={post.audience[locale]} />
            ) : null}
          </div>
        </aside>
      </div>
    </SectionShell>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-md bg-white/8 px-4 py-3">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-right text-sm font-semibold text-foreground">{value}</span>
    </div>
  );
}
