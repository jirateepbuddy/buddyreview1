import Link from "next/link";
import { Building2, UserRoundCheck } from "lucide-react";
import { SectionShell } from "@/components/common/SectionShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
      <div className="grid gap-4 md:grid-cols-2">
        {entries.map((entry) => {
          const Icon = entry.icon;

          return (
            <Card className="h-full" key={entry.href}>
              <CardHeader>
                <Icon className="text-primary mb-6" />
                <CardTitle className="text-3xl">
                  {entry.title[locale]}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-6">
                <p className="text-muted-foreground text-sm leading-6">
                  {entry.description[locale]}
                </p>
                <Button
                  asChild
                  variant={
                    entry.href.includes("contact") ? "default" : "outline"
                  }
                >
                  <Link href={entry.href}>{entry.cta[locale]}</Link>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </SectionShell>
  );
}
