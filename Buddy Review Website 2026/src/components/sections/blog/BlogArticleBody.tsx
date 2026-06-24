import { CheckCircle2 } from "lucide-react";
import { SectionShell } from "@/components/common/SectionShell";
import type { Locale } from "@/config/locales";
import type { BlogPost } from "@/types/content";

type BlogArticleBodyProps = {
  locale: Locale;
  post: BlogPost;
};

export function BlogArticleBody({ locale, post }: BlogArticleBodyProps) {
  return (
    <SectionShell className="py-16 md:py-24">
      <div className="grid gap-10 lg:grid-cols-[0.34fr_0.66fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-lg border border-border bg-white/6 p-6">
            <p className="mb-5 text-sm font-semibold text-primary">
              {locale === "th" ? "Key takeaways" : "Key takeaways"}
            </p>
            <ul className="flex flex-col gap-4">
              {(post.keyTakeaways ?? [post.excerpt]).map((takeaway) => (
                <li className="flex gap-3 text-sm leading-6 text-muted-foreground" key={takeaway.en}>
                  <CheckCircle2 className="mt-1 size-4 shrink-0 text-primary" />
                  <span>{takeaway[locale]}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <article className="blur-gradient-surface rounded-lg p-6 md:p-8">
          <p className="mb-8 text-lg leading-8 text-muted-foreground">
            {post.article?.intro[locale] ?? post.excerpt[locale]}
          </p>
          <div className="flex flex-col gap-10">
            {post.article?.sections.map((section) => (
              <section className="border-t border-border pt-8" id={section.id} key={section.id}>
                <h2 className="mb-4 text-3xl font-semibold leading-tight">{section.title[locale]}</h2>
                <p className="text-base leading-7 text-muted-foreground">
                  {section.description[locale]}
                </p>
                {section.bullets?.length ? (
                  <ul className="mt-5 flex flex-col gap-3">
                    {section.bullets.map((bullet) => (
                      <li className="flex gap-3 text-sm leading-6 text-muted-foreground" key={bullet.en}>
                        <CheckCircle2 className="mt-1 size-4 shrink-0 text-primary" />
                        <span>{bullet[locale]}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
          <p className="mt-10 border-t border-border pt-8 text-lg leading-8 text-foreground">
            {post.article?.conclusion[locale] ?? post.excerpt[locale]}
          </p>
        </article>
      </div>
    </SectionShell>
  );
}
