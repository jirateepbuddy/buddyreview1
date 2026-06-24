import Link from "next/link";
import { ArrowLeft, CheckCircle2, CircleDot } from "lucide-react";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import { SectionShell } from "@/components/common/SectionShell";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/config/locales";
import type { CaseStudy } from "@/types/content";

type CaseStudyDetailSectionsProps = {
  caseStudy: CaseStudy;
  locale: Locale;
};

export function CaseStudyDetailSections({ caseStudy, locale }: CaseStudyDetailSectionsProps) {
  return (
    <>
      <SectionShell className="min-h-[80svh] pt-[calc(var(--site-header-height)+var(--hero-nav-gap))] md:pt-[calc(var(--site-header-height)+var(--hero-nav-gap))]">
        <div className="mb-8">
          <Button asChild size="sm" variant="ghost">
            <Link href={`/${locale}/case-studies`}>
              <ArrowLeft data-icon="inline-start" />
              {locale === "th" ? "กลับไปหน้า Case Studies" : "Back to case studies"}
            </Link>
          </Button>
        </div>
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-start">
          <div className="flex flex-col gap-6">
            <p className="text-sm font-semibold text-primary">{caseStudy.industry[locale]}</p>
            <h1 className="text-5xl font-semibold leading-tight tracking-normal md:text-7xl">
              {caseStudy.brand}
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
              {caseStudy.summary[locale]}
            </p>
          </div>
          <div className="blur-gradient-surface rounded-lg p-6">
            <p className="mb-5 text-sm font-semibold text-primary">
              {locale === "th" ? "Campaign Metrics" : "Campaign Metrics"}
            </p>
            <div className="grid gap-3">
              {caseStudy.metrics.map((metric) => (
                <div
                  className="flex items-center justify-between rounded-md bg-white/8 px-4 py-3"
                  key={`${caseStudy.slug}-${metric.value}`}
                >
                  <span className="text-sm text-muted-foreground">{metric.label[locale]}</span>
                  <span className="font-display text-3xl text-foreground">{metric.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell className="py-16 md:py-24">
        <div className="mb-8 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-normal text-primary">
            {locale === "th" ? "Campaign timeline" : "Campaign timeline"}
          </p>
          <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
            {locale === "th" ? "จากบรีฟสู่รายงานผล" : "From brief to reporting"}
          </h2>
        </div>
        <div className="grid gap-3 md:grid-cols-5">
          {[
            locale === "th" ? "Brief intake" : "Brief intake",
            locale === "th" ? "Creator selection" : "Creator selection",
            locale === "th" ? "Content approval" : "Content approval",
            locale === "th" ? "Launch" : "Launch",
            locale === "th" ? "Reporting" : "Reporting"
          ].map((step, index) => (
            <MotionFadeUp key={step} transition={{ delay: index * 0.05, duration: 0.5 }}>
              <div className="h-full rounded-lg border border-border bg-white/8 p-4">
                <div className="mb-8 flex items-center justify-between">
                  <CircleDot className="text-primary" />
                  <span className="font-display text-2xl text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="text-sm font-semibold leading-6">{step}</p>
              </div>
            </MotionFadeUp>
          ))}
        </div>
      </SectionShell>

      <SectionShell className="py-16 md:py-24">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: { th: "Objective", en: "Objective" },
              body: caseStudy.objective
            },
            {
              title: { th: "Challenge", en: "Challenge" },
              body: caseStudy.challenge
            },
            {
              title: { th: "Solution", en: "Solution" },
              body: caseStudy.solution
            }
          ].map((item) => (
            <article className="rounded-lg border border-border bg-white/6 p-6" key={item.title.en}>
              <h2 className="mb-4 text-2xl font-semibold">{item.title[locale]}</h2>
              <p className="text-sm leading-6 text-muted-foreground">{item.body?.[locale]}</p>
            </article>
          ))}
        </div>
      </SectionShell>

      <SectionShell className="py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-2">
          <DetailList
            items={caseStudy.execution ?? []}
            locale={locale}
            title={locale === "th" ? "Execution" : "Execution"}
          />
          <DetailList
            items={caseStudy.results ?? []}
            locale={locale}
            title={locale === "th" ? "Results" : "Results"}
          />
        </div>
      </SectionShell>

      <SectionShell className="pb-24 pt-10 md:pb-32">
        <div className="blur-gradient-surface flex flex-col gap-6 rounded-lg p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold leading-tight md:text-4xl">
              {locale === "th"
                ? "อยากวางเคสแบบนี้ให้แบรนด์ของคุณ"
                : "Want a measurable campaign for your brand?"}
            </h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground md:text-base">
              {locale === "th"
                ? "คุยกับทีม Buddy Review เพื่อวาง objective, creator mix และตัวชี้วัดที่เหมาะกับแคมเปญ"
                : "Talk to Buddy Review about the right objective, creator mix, and measurement plan."}
            </p>
          </div>
          <Button asChild size="lg">
            <Link href={`/${locale}/contact`}>
              {locale === "th" ? "เริ่มคุยกับทีม" : "Start a conversation"}
            </Link>
          </Button>
        </div>
      </SectionShell>
    </>
  );
}

function DetailList({
  items,
  locale,
  title
}: {
  items: NonNullable<CaseStudy["execution"]>;
  locale: Locale;
  title: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-white/6 p-6">
      <h2 className="mb-6 text-3xl font-semibold">{title}</h2>
      <ul className="flex flex-col gap-4">
        {items.map((item) => (
          <li className="flex gap-3 text-sm leading-6 text-muted-foreground" key={item.en}>
            <CheckCircle2 className="mt-1 size-4 shrink-0 text-primary" />
            <span>{item[locale]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
