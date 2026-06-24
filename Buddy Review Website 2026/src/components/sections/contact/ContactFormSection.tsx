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
    <section className="py-16 md:py-24" data-section="lead-form" id="lead-form">
      <div className="section-shell">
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
      </div>
    </section>
  );
}
