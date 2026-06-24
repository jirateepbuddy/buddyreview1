import { ConversionActions } from "@/components/common/ConversionActions";
import type { Locale } from "@/config/locales";

type SectionCtaProps = {
  locale: Locale;
};

export function SectionCta({ locale }: SectionCtaProps) {
  return (
    <div className="blur-gradient-surface flex flex-col gap-5 rounded-lg p-6 md:flex-row md:items-center md:justify-between md:p-8">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold">
          {locale === "th" ? "พร้อมเริ่มแคมเปญที่วัดผลได้แล้วหรือยัง" : "Ready to build measurable growth?"}
        </h2>
        <p className="text-sm leading-6 text-muted-foreground">
          {locale === "th"
            ? "คุยกับทีม Buddy Review เพื่อออกแบบแคมเปญที่เหมาะกับเป้าหมายธุรกิจของคุณ"
            : "Talk to Buddy Review about campaign strategy, creator matching, and analytics."}
        </p>
      </div>
      <ConversionActions className="shrink-0" locale={locale} />
    </div>
  );
}
