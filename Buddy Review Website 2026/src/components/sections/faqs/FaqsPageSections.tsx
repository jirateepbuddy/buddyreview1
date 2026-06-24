"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronDown, MessageCircleQuestion, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/config/locales";
import { faqPageContent } from "@/data/faqs";
import type { FaqAudience } from "@/types/content";

function normalizeAudience(audience: string | undefined): FaqAudience {
  return audience === "influencer" ? "influencer" : "brand";
}

export function FaqsPageSections({
  initialAudience,
  locale
}: {
  initialAudience?: string;
  locale: Locale;
}) {
  const [activeAudience, setActiveAudience] = useState<FaqAudience>(() =>
    normalizeAudience(initialAudience)
  );
  const activeTab = useMemo(
    () =>
      faqPageContent.tabs.find((tab) => tab.id === activeAudience) ??
      faqPageContent.tabs[0],
    [activeAudience]
  );

  return (
    <>
      <section className="relative isolate overflow-hidden pt-[calc(var(--site-header-height)+var(--hero-nav-gap))] pb-12 md:pt-[calc(var(--site-header-height)+var(--hero-nav-gap))] md:pb-16">
        <div className="absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[radial-gradient(circle_at_18%_18%,rgba(255,0,137,0.34),transparent_34%),radial-gradient(circle_at_82%_12%,rgba(95,38,229,0.34),transparent_36%),linear-gradient(135deg,rgba(1,8,47,0.96),rgba(45,19,125,0.72)_48%,rgba(1,8,47,0.9))]" />
        <div className="section-shell">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-primary mb-4 text-sm font-semibold">
              {faqPageContent.hero.eyebrow?.[locale]}
            </p>
            <h1 className="text-4xl leading-tight font-semibold text-balance md:text-6xl">
              {faqPageContent.hero.title[locale]}
            </h1>
            <p className="text-muted-foreground mx-auto mt-5 max-w-2xl text-base leading-7 md:text-lg">
              {faqPageContent.hero.description[locale]}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild>
                <Link
                  href={`/${locale}${faqPageContent.hero.primaryCta?.href}`}
                >
                  {faqPageContent.hero.primaryCta?.label[locale]}
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link
                  href={`/${locale}${faqPageContent.hero.secondaryCta?.href}`}
                >
                  {faqPageContent.hero.secondaryCta?.label[locale]}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell pb-20 md:pb-28">
        <div className="glass-panel relative overflow-hidden rounded-[1.75rem] p-4 md:p-6">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_12%,rgba(255,0,137,0.2),transparent_28%),radial-gradient(circle_at_90%_16%,rgba(95,38,229,0.24),transparent_34%)]" />

          <div className="mb-6 grid gap-3 rounded-[1.25rem] border border-white/10 bg-white/7 p-2 md:grid-cols-2">
            {faqPageContent.tabs.map((tab) => {
              const isActive = activeAudience === tab.id;

              return (
                <button
                  className={[
                    "group rounded-[1rem] px-5 py-4 text-left transition",
                    isActive
                      ? "bg-white text-[#12063d] shadow-[0_18px_60px_rgba(255,0,137,0.22)]"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  ].join(" ")}
                  key={tab.id}
                  onClick={() => {
                    setActiveAudience(tab.id);
                    window.history.replaceState(
                      null,
                      "",
                      `/${locale}/faqs?audience=${tab.id}`
                    );
                  }}
                  type="button"
                >
                  <span className="mb-2 flex items-center gap-2 text-sm font-semibold">
                    <span className="grid size-9 place-items-center rounded-full bg-[#ff0089]/15 text-[#ff0089]">
                      {tab.id === "brand" ? (
                        <MessageCircleQuestion className="size-4" />
                      ) : (
                        <Sparkles className="size-4" />
                      )}
                    </span>
                    {tab.label[locale]}
                  </span>
                  <span className="block text-xl font-semibold">
                    {tab.title[locale]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-primary mb-3 text-sm font-semibold">
                {activeTab.eyebrow[locale]}
              </p>
              <h2 className="text-3xl leading-tight font-semibold text-balance md:text-5xl">
                {activeTab.title[locale]}
              </h2>
              <p className="text-muted-foreground mt-5 text-base leading-7">
                {activeTab.description[locale]}
              </p>
              <Button asChild className="mt-7">
                <Link href={`/${locale}${activeTab.cta.href}`}>
                  {activeTab.cta.label[locale]}
                </Link>
              </Button>
            </div>

            <div className="grid gap-3">
              {activeTab.items.map((item, index) => (
                <details
                  className="group rounded-[1.15rem] border border-white/12 bg-white/8 p-5 backdrop-blur-xl transition hover:border-[#ff0089]/40 hover:bg-white/11"
                  key={item.question.th}
                  open={index === 0}
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-5">
                    <span className="text-lg leading-7 font-semibold">
                      {item.question[locale]}
                    </span>
                    <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full bg-white/10 text-[#ff0089] transition group-open:rotate-180">
                      <ChevronDown className="size-4" />
                    </span>
                  </summary>
                  <p className="text-muted-foreground mt-4 border-t border-white/10 pt-4 text-sm leading-7 md:text-base">
                    {item.answer[locale]}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
