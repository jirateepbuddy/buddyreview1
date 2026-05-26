import { BadgeCheck, BarChart3, Handshake, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { AboutPageContent } from "@/types/content";

type AboutIntroSectionProps = {
  intro: AboutPageContent["companyIntro"];
  locale: Locale;
};

export function AboutIntroSection({ intro, locale }: AboutIntroSectionProps) {
  const trustSignals = [
    {
      icon: ShieldCheck,
      title:
        locale === "th" ? "โครงสร้างบริษัทชัดเจน" : "Clear company structure",
      description:
        locale === "th"
          ? "ดำเนินงานภายใต้ Bubblely Co., Ltd. พร้อมข้อมูลติดต่อและเอกสารธุรกิจที่ตรวจสอบได้"
          : "Operates under Bubblely Co., Ltd. with verifiable business and contact information."
    },
    {
      icon: BarChart3,
      title: locale === "th" ? "วัดผลได้จริง" : "Measured outcomes",
      description:
        locale === "th"
          ? "แคมเปญถูกออกแบบให้เห็น reach, engagement, creator mix และ insight ที่นำไปต่อยอดได้"
          : "Campaigns are designed around reach, engagement, creator mix, and reusable insight."
    },
    {
      icon: Handshake,
      title: locale === "th" ? "ทีมทำงานแบบพาร์ตเนอร์" : "Partner-style team",
      description:
        locale === "th"
          ? "ทีมช่วยคิดโจทย์ วางบรีฟ ประสานงาน และดูแลคุณภาพงานจนจบแคมเปญ"
          : "The team helps shape briefs, coordinate creators, and manage quality through campaign completion."
    },
    {
      icon: BadgeCheck,
      title: locale === "th" ? "มี social proof รองรับ" : "Backed by proof",
      description:
        locale === "th"
          ? "ใช้ case studies, awards, testimonials และตัวเลข performance เพื่อช่วยลดความเสี่ยงก่อนตัดสินใจ"
          : "Case studies, awards, testimonials, and performance metrics reduce decision risk."
    }
  ];

  return (
    <SectionShell>
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <MotionFadeUp>
          <SectionHeading
            description={intro.body[0][locale]}
            title={intro.title[locale]}
          />
        </MotionFadeUp>
        <MotionFadeUp transition={{ delay: 0.08 }}>
          <div className="blur-gradient-surface overflow-hidden rounded-[1.35rem]">
            <div className="border-b border-white/10 p-6 md:p-8">
              <p className="text-foreground max-w-3xl text-xl leading-9 md:text-2xl">
                {intro.body[1][locale]}
              </p>
            </div>

            <div className="grid gap-px bg-white/10 md:grid-cols-2">
              {trustSignals.map((signal) => {
                const Icon = signal.icon;

                return (
                  <div
                    className="interactive-lift bg-brand-midnight/45 p-5 md:p-6"
                    key={signal.title}
                  >
                    <div className="bg-primary/15 text-primary mb-5 flex size-12 items-center justify-center rounded-full">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="mb-3 text-xl font-semibold">
                      {signal.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-6">
                      {signal.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </MotionFadeUp>
      </div>
    </SectionShell>
  );
}
