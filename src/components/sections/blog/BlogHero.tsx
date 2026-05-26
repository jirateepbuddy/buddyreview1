import Link from "next/link";
import Image from "next/image";
import { BookOpenText, Clock3, Sparkles } from "lucide-react";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/config/locales";
import type { BlogPageContent, BlogPost } from "@/types/content";
import {
  formatPostDate,
  getFeaturedPost
} from "@/components/sections/blog/blog-utils";

type BlogHeroProps = {
  content: BlogPageContent;
  locale: Locale;
  posts: BlogPost[];
};

export function BlogHero({ content, locale, posts }: BlogHeroProps) {
  const featuredPost = getFeaturedPost(posts);

  return (
    <section className="border-border relative overflow-hidden border-b">
      <div className="section-shell grid min-h-[calc(88vh-4rem)] gap-10 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-20">
        <MotionFadeUp className="flex flex-col gap-7">
          <div className="border-border text-muted-foreground inline-flex w-fit items-center gap-2 rounded-md border bg-white/8 px-3 py-2 text-sm">
            <Sparkles className="text-primary size-4" />
            {content.hero.eyebrow?.[locale] ??
              (locale === "th" ? "Blog / Insights" : "Blog / Insights")}
          </div>
          <h1 className="max-w-5xl text-5xl leading-[1.02] font-semibold tracking-normal md:text-7xl">
            {content.hero.title[locale]}
          </h1>
          <p className="text-muted-foreground max-w-2xl text-lg leading-8 md:text-xl">
            {content.hero.description[locale]}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            {content.hero.primaryCta ? (
              <Button asChild size="lg">
                <Link href={`/${locale}${content.hero.primaryCta.href}`}>
                  {content.hero.primaryCta.label[locale]}
                </Link>
              </Button>
            ) : null}
            {content.hero.secondaryCta ? (
              <Button asChild size="lg" variant="outline">
                <Link href={`/${locale}${content.hero.secondaryCta.href}`}>
                  {content.hero.secondaryCta.label[locale]}
                </Link>
              </Button>
            ) : null}
          </div>
        </MotionFadeUp>

        <MotionFadeUp
          className="relative"
          transition={{ delay: 0.12, duration: 0.6 }}
        >
          <div className="futuristic-hero-visual relative overflow-hidden">
            <div className="relative flex flex-col gap-5">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[1.1rem] border border-white/10">
                <Image
                  alt="Blog insights"
                  className="object-cover"
                  fill
                  src="/branding/partner-09.avif"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,9,31,0)_25%,rgba(6,9,31,0.55)_100%)]" />
              </div>
              <div className="border-border bg-brand-midnight/65 rounded-lg border p-5">
                <p className="text-primary mb-3 text-sm font-semibold">
                  {content.featuredLabel[locale]}
                </p>
                <p className="text-3xl leading-tight font-semibold md:text-4xl">
                  {featuredPost?.title[locale] ?? content.intro.title[locale]}
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-[1rem] border border-white/10 bg-white/8 p-4">
                  <BookOpenText className="text-brand-pink mb-8 size-5" />
                  <p className="text-muted-foreground text-sm leading-5">
                    {featuredPost?.category[locale] ??
                      content.intro.description[locale]}
                  </p>
                </div>
                <div className="rounded-[1rem] border border-white/10 bg-white/8 p-4">
                  <Clock3 className="text-brand-pink mb-8 size-5" />
                  <p className="text-muted-foreground text-sm leading-5">
                    {featuredPost
                      ? `${featuredPost.readingTimeMinutes} min read · ${formatPostDate(featuredPost.publishedAt, locale)}`
                      : locale === "th"
                        ? "อ่านง่าย ใช้ต่อได้จริง"
                        : "Practical, campaign-ready reading"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </MotionFadeUp>
      </div>
    </section>
  );
}
