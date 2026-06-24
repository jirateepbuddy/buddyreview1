import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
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
  const serviceImages = [
    "/home/services-01.avif",
    "/home/services-02.avif",
    "/home/services-03.avif",
    "/home/services-04.avif",
    "/home/hero-portrait.avif",
    "/platform/dashboard-report.png"
  ];

  return (
    <SectionShell className="py-16 md:py-24">
      <MotionFadeUp className="mx-auto max-w-3xl text-center">
        <SectionHeading
          align="center"
          description={
            locale === "th"
              ? "เลือกบริการให้ตรงเป้าหมายของแคมเปญ ตั้งแต่รีวิวสินค้า สร้างชาเลนจ์ ไปจนถึง paid media เพื่อขยายผลลัพธ์"
              : "Choose the right service for each campaign goal, from product reviews and social challenges to paid media amplification."
          }
          title={locale === "th" ? "Our Services" : "Our Services"}
        />
      </MotionFadeUp>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {services.map((service, index) => (
          <MotionFadeUp key={service.slug} transition={{ delay: index * 0.06 }}>
            <article className="group flex h-full flex-col overflow-hidden rounded-[1.65rem] border border-white/16 bg-[linear-gradient(145deg,rgba(255,255,255,0.105),rgba(255,255,255,0.035))] p-6 shadow-[0_28px_80px_rgba(1,8,47,0.18)]">
              <div className="mb-7 flex items-center justify-between gap-4">
                <span className="text-primary text-xs font-semibold tracking-[0.18em]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/[0.045] text-white/70">
                  <ArrowUpRight className="size-4" />
                </span>
              </div>

              <div className="flex flex-1 flex-col">
                <h3 className="text-primary text-2xl leading-tight font-semibold md:text-3xl">
                  {service.title[locale]}
                </h3>
                <p className="mt-5 text-base leading-7 text-white/82">
                  {service.summary[locale]}
                </p>
              </div>

              <div className="relative mt-8 aspect-[1.62/1] overflow-hidden rounded-[1.35rem] bg-white/10">
                <Image
                  alt={service.title[locale]}
                  className="object-cover transition duration-500 group-hover:scale-105"
                  fill
                  sizes="(min-width: 1024px) 24rem, (min-width: 768px) 45vw, 100vw"
                  src={serviceImages[index] ?? "/home/services-01.avif"}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(6,9,31,0.18))]" />
              </div>
            </article>
          </MotionFadeUp>
        ))}
      </div>
    </SectionShell>
  );
}
