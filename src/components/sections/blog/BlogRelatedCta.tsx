import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionShell } from "@/components/common/SectionShell";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/config/locales";
import type { BlogPageContent, BlogPost } from "@/types/content";

type BlogRelatedCtaProps = {
  content?: BlogPageContent;
  locale: Locale;
  post?: BlogPost;
};

export function BlogRelatedCta({ content, locale, post }: BlogRelatedCtaProps) {
  const cta = post?.cta ?? content?.listingCta;

  return (
    <SectionShell className="pb-24 pt-10 md:pb-32">
      <div className="blur-gradient-surface relative overflow-hidden rounded-lg p-8 text-center md:p-12">
        <div className="absolute right-[-5rem] top-[-5rem] size-56 rounded-full bg-brand-pink/20 blur-3xl" />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-5">
          <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
            {cta?.title[locale] ??
              (locale === "th" ? "อยากเปลี่ยนอินไซต์เป็นแคมเปญจริง" : "Turn these insights into a real campaign")}
          </h2>
          <p className="text-sm leading-6 text-muted-foreground md:text-base">
            {cta?.description[locale] ??
              (locale === "th"
                ? "คุยกับทีม Buddy Review เพื่อวางกลยุทธ์ คัดครีเอเตอร์ และวัดผลให้ชัดขึ้น"
                : "Talk to Buddy Review about strategy, creator selection, and sharper measurement.")}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href={`/${locale}${cta?.primaryCta.href ?? "/contact"}`}>
                {cta?.primaryCta.label[locale] ?? (locale === "th" ? "เริ่มคุยกับทีม" : "Start a conversation")}
                <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
            {cta?.secondaryCta ? (
              <Button asChild size="lg" variant="outline">
                <Link href={`/${locale}${cta.secondaryCta.href}`}>{cta.secondaryCta.label[locale]}</Link>
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
