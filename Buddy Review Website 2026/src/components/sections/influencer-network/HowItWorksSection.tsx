"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { InfluencerNetworkPageContent } from "@/types/content";
import { cn } from "@/lib/utils";

export function HowItWorksSection({
  locale,
  steps
}: {
  locale: Locale;
  steps: InfluencerNetworkPageContent["steps"];
}) {
  const [activeStep, setActiveStep] = useState(0);
  const active = steps[activeStep] ?? steps[0];
  const stepBenefits = [
    {
      th: [
        "สมัครง่าย 5 นาที",
        "เชื่อมต่อโซเชียล",
        "สร้างโปรไฟล์ครีเอเตอร์",
        "ทีมเห็นสไตล์ของคุณ"
      ],
      en: [
        "5-minute signup",
        "Connect socials",
        "Build creator profile",
        "Team reviews your style"
      ]
    },
    {
      th: [
        "งานตรงกับโปรไฟล์",
        "เลือกงานที่สนใจ",
        "เห็นเงื่อนไขก่อนสมัคร",
        "สมัครได้ทันที"
      ],
      en: [
        "Profile-fit jobs",
        "Choose preferred work",
        "See terms first",
        "Apply instantly"
      ]
    },
    {
      th: [
        "ทีมคอนเฟิร์มงาน",
        "บรีฟชัดเจน",
        "เช็กไทม์ไลน์",
        "รู้ deliverables ก่อนเริ่ม"
      ],
      en: [
        "Team confirmation",
        "Clear brief",
        "Timeline check",
        "Know deliverables first"
      ]
    },
    {
      th: [
        "สร้างในสไตล์ตัวเอง",
        "ส่งดราฟต์ผ่านระบบ",
        "ทีมช่วยตรวจรายละเอียด",
        "แก้งานเป็นขั้นตอน"
      ],
      en: [
        "Create in your style",
        "Submit drafts",
        "Team reviews details",
        "Structured revisions"
      ]
    },
    {
      th: [
        "แจ้ง feedback ชัดเจน",
        "รู้ว่าต้องแก้อะไร",
        "อนุมัติก่อนโพสต์",
        "ลดงานวนซ้ำ"
      ],
      en: [
        "Clear feedback",
        "Know what to edit",
        "Approve before posting",
        "Reduce repeated edits"
      ]
    },
    {
      th: [
        "โพสต์ตามกำหนด",
        "ทีมติดตามสถานะ",
        "เก็บ proof of post",
        "ปิดงานเป็นระบบ"
      ],
      en: [
        "Post on schedule",
        "Team tracks status",
        "Collect proof of post",
        "Close work clearly"
      ]
    },
    {
      th: [
        "รับ Buddy Points",
        "แลกเป็นเงินสด",
        "รอบจ่ายชัดเจน",
        "ตรวจสถานะได้"
      ],
      en: [
        "Receive Buddy Points",
        "Redeem to cash",
        "Clear payout cycle",
        "Track payout status"
      ]
    }
  ];
  const activeBenefits =
    stepBenefits[activeStep]?.[locale] ?? stepBenefits[0][locale];

  return (
    <SectionShell className="py-16 md:py-24" id="how-it-works">
      <MotionFadeUp>
        <SectionHeading
          align="center"
          description={
            locale === "th"
              ? "เลือกดูแต่ละขั้นตอน ตั้งแต่สมัคร รับบรีฟ สร้างคอนเทนต์ จนถึงรับเงิน"
              : "Explore each step from registration and briefing to content creation and payout."
          }
          title="Path to Partnership"
        />
      </MotionFadeUp>
      <div className="mt-12 grid gap-5 lg:grid-cols-[0.72fr_1.28fr]">
        <div className="grid gap-2">
          {steps.map((step, index) => (
            <button
              className={cn(
                "flex items-center gap-3 rounded-full border px-4 py-3 text-left text-sm font-semibold transition-colors",
                activeStep === index
                  ? "border-primary bg-primary text-white shadow-[0_16px_40px_rgba(255,0,137,0.22)]"
                  : "border-border text-foreground bg-white/70 hover:bg-white"
              )}
              key={step.step}
              onClick={() => setActiveStep(index)}
              type="button"
            >
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full text-xs",
                  activeStep === index
                    ? "bg-white/18"
                    : "bg-primary/10 text-primary"
                )}
              >
                {step.step}
              </span>
              <span>{step.title[locale]}</span>
            </button>
          ))}
        </div>

        <MotionFadeUp className="blur-gradient-surface min-h-[24rem] rounded-[1.4rem] p-6 md:p-8">
          <div className="mb-8 flex items-center justify-between">
            <span className="bg-primary grid size-14 place-items-center rounded-full text-lg font-semibold text-white">
              {active.step}
            </span>
            <ArrowRight className="text-primary" />
          </div>
          <p className="text-primary mb-3 text-sm font-semibold">
            {locale === "th" ? "Interactive Step" : "Interactive Step"}
          </p>
          <h3 className="mb-5 text-4xl leading-tight font-semibold">
            {active.title[locale]}
          </h3>
          <p className="text-muted-foreground max-w-2xl text-lg leading-8">
            {active.description[locale]}
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {activeBenefits.map((item) => (
              <div
                className="flex items-center gap-3 rounded-full bg-white/70 px-4 py-3"
                key={item}
              >
                <CheckCircle2 className="text-primary size-4" />
                <span className="text-sm font-semibold">{item}</span>
              </div>
            ))}
          </div>
        </MotionFadeUp>
      </div>
    </SectionShell>
  );
}
