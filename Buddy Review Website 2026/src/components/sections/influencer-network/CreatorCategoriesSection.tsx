import { Hash } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { InfluencerCategory } from "@/types/content";

export function CreatorCategoriesSection({
  categories,
  locale
}: {
  categories: InfluencerCategory[];
  locale: Locale;
}) {
  return (
    <SectionShell className="py-16 md:py-24">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <MotionFadeUp>
          <SectionHeading
            description={
              locale === "th"
                ? "เรารองรับครีเอเตอร์หลายหมวด โดยจับคู่จากความเหมาะสมของแบรนด์ กลุ่มผู้ติดตาม และสไตล์คอนเทนต์"
                : "We support creators across categories, matched by brand fit, audience profile, and content style."
            }
            title={
              locale === "th"
                ? "Influencer categories"
                : "Influencer categories"
            }
          />
        </MotionFadeUp>
        <div className="flex flex-wrap gap-2">
          {categories.map((category, index) => (
            <MotionFadeUp
              key={category.name.en}
              transition={{ delay: index * 0.04 }}
            >
              <div className="border-border inline-flex items-center gap-2 rounded-full border bg-white/70 px-4 py-2 shadow-sm">
                <span className="bg-primary/10 grid size-7 shrink-0 place-items-center rounded-full">
                  <Hash className="text-primary size-3.5" />
                </span>
                <span className="text-sm font-semibold">
                  {category.name[locale]}
                </span>
              </div>
            </MotionFadeUp>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
