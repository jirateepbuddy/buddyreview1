import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { Testimonial } from "@/types/content";

export function CreatorTestimonialsSection({
  locale,
  testimonials
}: {
  locale: Locale;
  testimonials: Testimonial[];
}) {
  return (
    <SectionShell className="py-16 md:py-24">
      <MotionFadeUp>
        <SectionHeading
          align="center"
          description={
            locale === "th"
              ? "เสียงจากครีเอเตอร์ที่ให้ความสำคัญกับบรีฟที่ชัดและการร่วมงานที่เป็นมืออาชีพ"
              : "Creator voices around clear briefs and professional campaign collaboration."
          }
          title={locale === "th" ? "Creator testimonials" : "Creator testimonials"}
        />
      </MotionFadeUp>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {testimonials.map((testimonial, index) => (
          <MotionFadeUp key={testimonial.name} transition={{ delay: index * 0.06 }}>
            <div className="h-full rounded-lg border border-border bg-white/6 p-6">
              <Quote className="mb-6 size-6 text-primary" />
              <p className="mb-6 text-lg leading-8 text-foreground">{testimonial.quote[locale]}</p>
              <p className="font-semibold">{testimonial.name}</p>
              <p className="text-sm text-muted-foreground">{testimonial.role[locale]}</p>
            </div>
          </MotionFadeUp>
        ))}
      </div>
    </SectionShell>
  );
}
