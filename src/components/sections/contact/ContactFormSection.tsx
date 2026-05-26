import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { ContactPageContent } from "@/types/content";
import { LeadForm } from "@/features/contact/components/LeadForm";

type ContactFormSectionProps = {
  content: ContactPageContent;
  locale: Locale;
};

export function ContactFormSection({
  content,
  locale
}: ContactFormSectionProps) {
  return (
    <section className="py-16 md:py-24" id="lead-form">
      <div className="section-shell grid gap-8 lg:grid-cols-[1fr_0.78fr]">
        <MotionFadeUp className="blur-gradient-surface shadow-glow relative overflow-hidden rounded-lg p-5 md:p-8">
          <div className="bg-brand-pink/20 absolute top-[-5rem] right-[-5rem] size-60 rounded-full blur-3xl" />
          <div className="relative">
            <p className="text-primary mb-3 text-sm font-semibold tracking-normal uppercase">
              {locale === "th" ? "Lead form" : "Lead form"}
            </p>
            <h2 className="mb-4 text-3xl leading-tight font-semibold md:text-5xl">
              {locale === "th"
                ? "ส่งรายละเอียดแคมเปญ"
                : "Send campaign details"}
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl leading-7">
              {locale === "th"
                ? "เล่าเป้าหมาย งบประมาณคร่าวๆ หรือโจทย์ที่ต้องการให้ทีมช่วยคิด ทีมจะติดต่อกลับพร้อมคำถามถัดไป"
                : "Share the goal, rough budget, or challenge you want the team to solve. The team will follow up with the right next questions."}
            </p>
            <LeadForm
              audienceTypes={content.audienceTypes}
              budgetRanges={content.budgetRanges}
              consentText={content.consentText}
              locale={locale}
              privacyNote={content.privacyNote}
              timelineOptions={content.timelineOptions}
            />
          </div>
        </MotionFadeUp>

        <MotionFadeUp
          className="flex flex-col gap-4"
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <div className="border-border rounded-lg border bg-white/8 p-5">
            <p className="text-primary mb-2 text-sm font-semibold">
              {locale === "th" ? "Response window" : "Response window"}
            </p>
            <p className="text-muted-foreground leading-7">
              {locale === "th"
                ? "ทีมจะใช้ข้อมูลนี้เพื่อประเมินโจทย์แบรนด์ เอเจนซี่ พาร์ตเนอร์ หรือคำถามธุรกิจ แล้วติดต่อกลับพร้อมแนวทางถัดไป"
                : "The team uses this information to review brand, agency, partner, or business inquiries and follow up with the right next step."}
            </p>
          </div>
        </MotionFadeUp>
      </div>
    </section>
  );
}
