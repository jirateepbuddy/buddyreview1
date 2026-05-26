import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import type { Locale } from "@/config/locales";
import type { Partner } from "@/types/content";

type PartnersSectionProps = {
  locale: Locale;
  partners: Partner[];
};

export function PartnersSection({ locale, partners }: PartnersSectionProps) {
  return (
    <SectionShell className="py-16 md:py-24">
      <div className="mb-10 flex justify-center">
        <SectionHeading
          align="center"
          description={
            locale === "th"
              ? "เครือข่ายพาร์ตเนอร์ด้านแพลตฟอร์ม สื่อ และคอมมูนิตี้ที่ช่วยต่อยอดแคมเปญให้ไปได้ไกลขึ้น"
              : "Platform, media, and community partners that help campaigns scale further."
          }
          title="Partners"
        />
      </div>
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {partners.map((partner) => (
          <div
            className="flex min-h-20 items-center justify-center rounded-[1rem] border border-white/10 bg-white/7 px-4 py-4 text-center text-sm font-semibold text-white/76"
            key={partner.name}
          >
            {partner.name}
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
