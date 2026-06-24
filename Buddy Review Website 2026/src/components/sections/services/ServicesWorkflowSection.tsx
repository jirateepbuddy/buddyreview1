import Image from "next/image";
import {
  BarChart3,
  ClipboardList,
  LineChart,
  Megaphone,
  SearchCheck,
  Sparkles,
  UsersRound
} from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { ServicesPageContent } from "@/types/content";

type ServicesWorkflowSectionProps = {
  locale: Locale;
  workflow: ServicesPageContent["workflowSection"];
};

export function ServicesWorkflowSection({
  locale,
  workflow
}: ServicesWorkflowSectionProps) {
  const stepIcons = [
    Sparkles,
    SearchCheck,
    ClipboardList,
    Megaphone,
    LineChart,
    BarChart3
  ];

  return (
    <SectionShell className="py-16 md:py-24">
      <MotionFadeUp>
        <SectionHeading
          align="center"
          description={workflow.description[locale]}
          title={workflow.title[locale]}
        />
      </MotionFadeUp>

      <div className="editorial-panel mt-12 overflow-hidden rounded-[1.35rem]">
        <div className="grid gap-0 lg:grid-cols-[0.44fr_0.56fr]">
          <MotionFadeUp>
            <div className="relative min-h-[30rem] overflow-hidden border-b border-white/10 bg-[#f7f1ff] text-[#141728] lg:h-full lg:border-r lg:border-b-0">
              <Image
                alt="Buddy Review campaign workflow dashboard"
                className="object-cover object-[52%_36%]"
                fill
                sizes="(min-width: 1024px) 34rem, 100vw"
                src="/platform/dashboard-report.png"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(247,241,255,0.08),rgba(6,9,31,0.68))]" />

              <div className="absolute top-5 right-5 left-5 rounded-2xl border border-white/45 bg-white/92 p-4 shadow-[0_24px_80px_rgba(1,8,47,0.22)]">
                <div className="flex items-center gap-3">
                  <span className="bg-primary/12 text-primary flex size-10 items-center justify-center rounded-2xl">
                    <UsersRound className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#6b5d78]">
                      {locale === "th"
                        ? "Campaign Control"
                        : "Campaign Control"}
                    </p>
                    <p className="mt-1 text-base font-semibold">
                      {locale === "th"
                        ? "เห็นสถานะงานตั้งแต่บรีฟถึงรีพอร์ต"
                        : "Track every step from brief to report"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute right-5 bottom-5 left-5 grid grid-cols-3 gap-3">
                {[
                  ["6", locale === "th" ? "ขั้นตอน" : "Steps"],
                  ["1", locale === "th" ? "แผนรวม" : "Plan"],
                  ["100%", locale === "th" ? "ชัดเจน" : "Clear"]
                ].map(([value, label]) => (
                  <div
                    className="rounded-2xl border border-white/20 bg-[#06091f]/82 p-4 text-white shadow-[0_18px_50px_rgba(1,8,47,0.22)]"
                    key={label}
                  >
                    <p className="text-xl font-semibold">{value}</p>
                    <p className="mt-1 text-xs text-white/68">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </MotionFadeUp>

          <div className="p-5 md:p-8">
            <div className="mb-6 flex flex-col gap-3 border-b border-white/10 pb-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-primary text-sm font-semibold">
                  {workflow.eyebrow[locale]}
                </p>
                <p className="mt-2 max-w-xl text-xl leading-tight font-semibold md:text-2xl">
                  {locale === "th"
                    ? "ทุกขั้นมีเจ้าของงานและจุดเช็กก่อนส่งต่อ"
                    : "Every step has an owner and a clear handoff point."}
                </p>
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.045] px-4 py-2 text-xs font-semibold text-white/75">
                {locale === "th" ? "ไม่หลุดระหว่างทาง" : "No dropped handoffs"}
              </span>
            </div>

            <div className="grid gap-3">
              {workflow.steps.map((step, index) => {
                const Icon = stepIcons[index] ?? ClipboardList;

                return (
                  <MotionFadeUp
                    key={step.step}
                    transition={{ delay: index * 0.05 }}
                  >
                    <article className="group hover:border-primary/35 grid gap-4 rounded-2xl border border-white/10 bg-white/[0.028] p-4 hover:bg-white/[0.055] md:grid-cols-[3.5rem_1fr] md:p-5">
                      <div className="flex items-center gap-3 md:block">
                        <span className="bg-primary/12 text-primary inline-flex size-12 items-center justify-center rounded-2xl ring-1 ring-white/10">
                          <Icon className="size-5" />
                        </span>
                        <span className="text-primary text-xs font-semibold tracking-[0.18em] md:mt-3 md:block">
                          {step.step}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">
                          {step.title[locale]}
                        </h3>
                        <p className="text-muted-foreground mt-2 text-sm leading-6">
                          {step.description[locale]}
                        </p>
                      </div>
                    </article>
                  </MotionFadeUp>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
