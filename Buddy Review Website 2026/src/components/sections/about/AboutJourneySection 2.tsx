import Image from "next/image";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { AboutPageContent } from "@/types/content";

type AboutJourneySectionProps = {
  journey: AboutPageContent["journey"];
  locale: Locale;
};

export function AboutJourneySection({
  journey,
  locale
}: AboutJourneySectionProps) {
  return (
    <SectionShell className="py-16 md:py-24">
      <MotionFadeUp>
        <SectionHeading
          align="center"
          description={
            locale === "th"
              ? "เส้นทางจากจุดเริ่มต้นของแพลตฟอร์ม สู่การเป็นเทคโนโลยีและโซลูชัน Influencer Marketing ที่เติบโตต่อเนื่อง"
              : "The journey from platform beginnings to a growing influencer marketing technology and solution."
          }
          title="Our Journey"
        />
      </MotionFadeUp>
      <div className="relative mt-12 md:pl-14">
        <div className="from-brand-pink via-primary absolute top-8 bottom-8 left-2 hidden w-px bg-gradient-to-b to-transparent md:block" />
        <div className="grid gap-6">
          {journey.map((item, index) => (
            <article
              className="group relative grid overflow-hidden rounded-[1.35rem] border border-white/10 bg-white/7 md:grid-cols-[8rem_1fr]"
              key={item.year}
            >
              <span className="bg-brand-pink absolute top-1/2 -left-[3.25rem] hidden size-4 -translate-y-1/2 rounded-full border-4 border-[#070a25] shadow-[0_0_24px_rgba(255,0,137,0.65)] md:block" />
              <div className="relative flex min-h-28 items-center justify-center border-b border-white/10 bg-white/8 md:border-r md:border-b-0">
                <p className="font-display text-primary text-4xl md:text-5xl">
                  {item.year}
                </p>
              </div>
              <div className="grid gap-0 md:grid-cols-[0.95fr_1.05fr]">
                <div className="relative min-h-[13rem] overflow-hidden">
                  <Image
                    alt={item.title[locale]}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    fill
                    src={item.image}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,9,31,0.05),rgba(6,9,31,0.55))]" />
                </div>
                <div className="flex flex-col justify-center p-5 md:p-7">
                  <p className="text-brand-pink mb-3 text-xs font-semibold tracking-[0.18em] uppercase">
                    {locale === "th"
                      ? `Milestone ${index + 1}`
                      : `Milestone ${index + 1}`}
                  </p>
                  <h3 className="mb-3 text-2xl leading-tight font-semibold">
                    {item.title[locale]}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-6">
                    {item.description[locale]}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
