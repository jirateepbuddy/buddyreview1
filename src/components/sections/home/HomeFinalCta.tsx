import { ConversionActions } from "@/components/common/ConversionActions";
import { SectionShell } from "@/components/common/SectionShell";
import type { Locale } from "@/config/locales";

export function HomeFinalCta({ locale }: { locale: Locale }) {
  return (
    <SectionShell className="pb-24 pt-10 md:pb-32">
      <div className="blur-gradient-surface relative overflow-hidden rounded-lg p-8 text-center md:p-12">
        <div className="absolute left-1/2 top-[-10rem] size-80 -translate-x-1/2 rounded-full bg-brand-pink/25 blur-3xl" />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6">
          <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
            {locale === "th"
              ? "เปลี่ยน Influence ให้เป็น Impact ที่วัดผลได้"
              : "Turn influence into measurable impact"}
          </h2>
          <p className="text-base leading-7 text-muted-foreground">
            {locale === "th"
              ? "เริ่มจากเป้าหมายของแบรนด์ แล้วให้ Buddy Review ช่วยออกแบบแคมเปญที่เหมาะกับตลาด ครีเอเตอร์ และข้อมูลจริง"
              : "Start with your brand goal and let Buddy Review shape the campaign around market context, creators, and data."}
          </p>
          <ConversionActions align="center" locale={locale} />
        </div>
      </div>
    </SectionShell>
  );
}
