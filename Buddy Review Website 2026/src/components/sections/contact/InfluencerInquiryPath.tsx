import { ArrowRight, BadgeCheck, UsersRound } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/config/locales";

export function InfluencerInquiryPath({ locale }: { locale: Locale }) {
  return (
    <aside className="rounded-lg border border-border bg-brand-midnight/70 p-5">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-md bg-primary/15 text-primary">
          <UsersRound className="size-5" />
        </div>
        <div>
          <p className="text-sm font-semibold text-primary">
            {locale === "th" ? "สำหรับครีเอเตอร์" : "For creators"}
          </p>
          <h3 className="text-xl font-semibold">
            {locale === "th" ? "สมัครเข้าร่วมเครือข่าย" : "Join the creator network"}
          </h3>
        </div>
      </div>
      <p className="mb-5 leading-7 text-muted-foreground">
        {locale === "th"
          ? "ถ้าต้องการร่วมงานในฐานะครีเอเตอร์ สามารถส่งข้อมูลผ่านเส้นทางสมัครเฉพาะเพื่อให้ทีมดูโปรไฟล์และหมวดคอนเทนต์ได้เร็วขึ้น"
          : "Creator inquiries can use the dedicated registration path so the team can review profile fit and content categories faster."}
      </p>
      <div className="mb-6 grid gap-3">
        {[
          locale === "th" ? "โปรไฟล์และช่องทางหลัก" : "Profile and main channels",
          locale === "th" ? "หมวดคอนเทนต์ที่ถนัด" : "Preferred content categories"
        ].map((item) => (
          <div className="flex items-center gap-2 text-sm text-muted-foreground" key={item}>
            <BadgeCheck className="size-4 text-brand-pink" />
            {item}
          </div>
        ))}
      </div>
      <Button asChild className="w-full" variant="outline">
        <Link href={`/${locale}/influencer-network`}>
          {locale === "th" ? "ไปหน้าครีเอเตอร์" : "Go to creator page"}
          <ArrowRight className="size-4" />
        </Link>
      </Button>
    </aside>
  );
}
