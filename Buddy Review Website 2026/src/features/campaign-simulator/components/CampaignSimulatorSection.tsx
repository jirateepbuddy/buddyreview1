import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import { CampaignSimulator } from "@/features/campaign-simulator/components/CampaignSimulator";

export function CampaignSimulatorSection({ locale }: { locale: Locale }) {
  return (
    <SectionShell className="border-border border-y py-16 md:py-24">
      <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <MotionFadeUp className="lg:sticky lg:top-28">
          <SectionHeading
            description={
              locale === "th"
                ? "ปรับอุตสาหกรรม เป้าหมาย และงบประมาณ เพื่อดู creator mix, reach และ next step สำหรับคุยบรีฟได้ทันที"
                : "Adjust industry, objective, and budget to preview creator mix, reach, and the next brief-ready step."
            }
            title={
              locale === "th"
                ? "จำลองแคมเปญก่อนเริ่มบรีฟ"
                : "Simulate the campaign before the brief"
            }
          />
          <div className="text-muted-foreground mt-6 grid gap-3 text-sm leading-6">
            <p>
              {locale === "th"
                ? "ตัวเลขเป็น estimate สำหรับ prototype เท่านั้น ทีมจะปรับตามข้อมูลจริงของแบรนด์และตลาด"
                : "Figures are prototype estimates only. The team will tune the plan against real brand and market data."}
            </p>
          </div>
        </MotionFadeUp>
        <MotionFadeUp transition={{ delay: 0.08, duration: 0.6 }}>
          <CampaignSimulator locale={locale} />
        </MotionFadeUp>
      </div>
    </SectionShell>
  );
}
