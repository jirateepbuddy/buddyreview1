import Image from "next/image";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { AboutPageContent } from "@/types/content";

type AboutCoFoundersSectionProps = {
  coFounders: AboutPageContent["coFounders"];
  locale: Locale;
};

export function AboutCoFoundersSection({
  coFounders,
  locale
}: AboutCoFoundersSectionProps) {
  return (
    <SectionShell className="py-16 md:py-24">
      <MotionFadeUp>
        <SectionHeading
          align="center"
          description={
            locale === "th"
              ? "ทีมผู้ร่วมก่อตั้งที่เชื่อมความเข้าใจด้านเทคโนโลยี ระบบปฏิบัติการ และตลาดอินฟลูเอนเซอร์เข้าด้วยกัน"
              : "The founding team connecting technology, operations, and influencer market understanding."
          }
          title="Our Co-founder"
        />
      </MotionFadeUp>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {coFounders.map((founder, index) => (
          <MotionFadeUp
            key={founder.name.en}
            transition={{ delay: index * 0.06 }}
          >
            <article className="h-full overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/7">
              <div className="relative h-[28rem] bg-white">
                <Image
                  alt={founder.name[locale]}
                  className="object-contain object-bottom"
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  src={founder.image}
                />
              </div>
              <div className="p-5">
                <p className="text-primary mb-2 text-sm font-semibold">
                  {founder.role[locale]}
                </p>
                <h3 className="mb-3 text-2xl font-semibold">
                  {founder.name[locale]}
                </h3>
                <p className="text-muted-foreground text-sm leading-6">
                  {founder.bio[locale]}
                </p>
              </div>
            </article>
          </MotionFadeUp>
        ))}
      </div>
    </SectionShell>
  );
}
