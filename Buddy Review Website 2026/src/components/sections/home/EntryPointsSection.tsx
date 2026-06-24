import Link from "next/link";
import { Building2, UserRoundCheck } from "lucide-react";
import { SectionShell } from "@/components/common/SectionShell";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/config/locales";

export function EntryPointsSection({ locale }: { locale: Locale }) {
  const entries = [
    {
      href: `/${locale}/contact`,
      icon: Building2,
      title: {
        th: "สำหรับแบรนด์และเอเจนซี่",
        en: "For brands and agencies"
      },
      description: {
        th: "เริ่มวางแผนแคมเปญครีเอเตอร์ที่มีเป้าหมาย วัดผล และบริหารได้ครบวงจร",
        en: "Plan creator campaigns with clear goals, measurable outcomes, and full-service management."
      },
      cta: { th: "คุยกับทีม", en: "Start a campaign" }
    },
    {
      href: `/${locale}/influencer-network`,
      icon: UserRoundCheck,
      title: {
        th: "สำหรับครีเอเตอร์",
        en: "For creators"
      },
      description: {
        th: "เข้าร่วมเครือข่ายเพื่อรับโอกาสร่วมงานกับแบรนด์ผ่านบรีฟที่ชัดเจนและทีมที่ดูแลจริง",
        en: "Join the network for brand opportunities, clear briefs, and professional campaign support."
      },
      cta: { th: "สมัครเข้าร่วม", en: "Join the network" }
    }
  ];

  return (
    <SectionShell className="py-16 md:py-24">
      <div className="editorial-panel overflow-hidden rounded-[1.5rem]">
        {entries.map((entry) => {
          const Icon = entry.icon;

          return (
            <div
              className="grid gap-6 border-b border-white/10 p-6 last:border-b-0 md:grid-cols-[4rem_1fr_auto] md:items-center md:p-8"
              key={entry.href}
            >
              <span className="bg-primary/14 text-primary flex size-12 items-center justify-center rounded-full">
                <Icon className="size-5" />
              </span>
              <div>
                <h3 className="text-3xl font-semibold">
                  {entry.title[locale]}
                </h3>
                <p className="text-muted-foreground mt-3 max-w-2xl text-sm leading-6">
                  {entry.description[locale]}
                </p>
              </div>
              <Button
                asChild
                variant={entry.href.includes("contact") ? "default" : "outline"}
              >
                <Link href={entry.href}>{entry.cta[locale]}</Link>
              </Button>
            </div>
          );
        })}
      </div>
    </SectionShell>
  );
}
