import { CheckCircle2 } from "lucide-react";
import { BentoItem } from "@/components/common/BentoGrid";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { Service } from "@/types/content";

type ServicesGridSectionProps = {
  locale: Locale;
  services: Service[];
};

export function ServicesGridSection({
  locale,
  services
}: ServicesGridSectionProps) {
  return (
    <SectionShell className="py-16 md:py-24">
      <MotionFadeUp>
        <SectionHeading
          align="center"
          description={
            locale === "th"
              ? "แต่ละบริการถูกออกแบบให้ใช้งานแยกได้ หรือทำงานร่วมกันเป็นแคมเปญครบวงจร"
              : "Each service can stand alone or connect into a full-service campaign workflow."
          }
          title={locale === "th" ? "บริการหลัก" : "Core services"}
        />
      </MotionFadeUp>
      <div className="mt-12 grid items-stretch gap-4 md:grid-cols-2">
        {services.map((service, index) => (
          <MotionFadeUp
            className="h-full"
            key={service.slug}
            transition={{ delay: index * 0.06 }}
          >
            <BentoItem className="flex h-full min-h-[34rem] flex-col">
              <div className="mb-8 flex items-center justify-between gap-4">
                <span className="border-border text-primary rounded-md border bg-white/8 px-3 py-2 text-xs font-semibold tracking-normal uppercase">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="bg-border h-px flex-1" />
              </div>
              <h3 className="mb-3 text-2xl leading-tight font-semibold">
                {service.title[locale]}
              </h3>
              <p className="text-muted-foreground text-sm leading-6">
                {service.summary[locale]}
              </p>
              {service.description ? (
                <p className="text-muted-foreground mt-4 text-sm leading-6">
                  {service.description[locale]}
                </p>
              ) : null}

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div>
                  <p className="text-foreground mb-3 text-sm font-semibold">
                    {locale === "th" ? "สิ่งที่ส่งมอบ" : "Deliverables"}
                  </p>
                  <ul className="flex flex-col gap-3">
                    {service.deliverables.map((item) => (
                      <li
                        className="text-muted-foreground flex gap-3 text-sm leading-6"
                        key={item.en}
                      >
                        <CheckCircle2 className="text-primary mt-1 size-4 shrink-0" />
                        <span>{item[locale]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-foreground mb-3 text-sm font-semibold">
                    {locale === "th" ? "เหมาะสำหรับ" : "Ideal for"}
                  </p>
                  <ul className="flex flex-col gap-3">
                    {service.idealFor.map((item) => (
                      <li
                        className="text-muted-foreground flex gap-3 text-sm leading-6"
                        key={item.en}
                      >
                        <CheckCircle2 className="text-brand-pink mt-1 size-4 shrink-0" />
                        <span>{item[locale]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {service.outcomes?.length ? (
                <div className="mt-8">
                  <p className="text-foreground mb-3 text-sm font-semibold">
                    {locale === "th"
                      ? "ผลลัพธ์ที่คาดหวัง"
                      : "Expected outcomes"}
                  </p>
                  <ul className="flex flex-col gap-3">
                    {service.outcomes.map((item) => (
                      <li
                        className="text-muted-foreground flex gap-3 text-sm leading-6"
                        key={item.en}
                      >
                        <CheckCircle2 className="text-primary mt-1 size-4 shrink-0" />
                        <span>{item[locale]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </BentoItem>
          </MotionFadeUp>
        ))}
      </div>
    </SectionShell>
  );
}
