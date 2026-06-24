import Image from "next/image";
import { Award } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import type { Locale } from "@/config/locales";
import type { Partner } from "@/types/content";

type AwardsPartnersSectionProps = {
  locale: Locale;
  awards: Partner[];
};

export function AwardsPartnersSection({
  locale,
  awards
}: AwardsPartnersSectionProps) {
  return (
    <SectionShell className="py-12 md:py-16">
      <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-[0.95fr_1.05fr] md:items-center">
        <SectionHeading
          description={
            locale === "th"
              ? "รางวัลที่ช่วยยืนยันความน่าเชื่อถือของ Buddy Review ในตลาด Influencer Marketing"
              : "Recognition that reinforces Buddy Review's credibility in influencer marketing."
          }
          title={locale === "th" ? "Our Awards" : "Our Awards"}
        />
        <div className="flex justify-start md:justify-end">
          <div className="grid w-full max-w-sm gap-3">
            {awards.map((award) => (
              <div
                className="rounded-[1rem] border border-white/10 bg-white/6 p-4"
                key={award.name}
              >
                <div className="mb-4 flex items-center justify-between gap-4">
                  <Award className="text-primary size-5" />
                  <span className="rounded-full border border-white/10 bg-white/8 px-2 py-1 text-[10px] tracking-[0.22em] text-white/60 uppercase">
                    Award
                  </span>
                </div>
                <div className="relative mb-4 aspect-[16/8] overflow-hidden rounded-[0.85rem]">
                  <Image
                    alt={award.name}
                    className="object-cover"
                    fill
                    src="/branding/award-02.avif"
                  />
                </div>
                <p className="leading-6 font-semibold">{award.name}</p>
                <p className="text-muted-foreground mt-2 text-sm leading-6">
                  {locale === "th"
                    ? "รางวัล MarTech Providers ที่มีการใช้มากที่สุด ในปี 2025"
                    : "Recognized as one of the most-used MarTech providers in 2025."}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
