import Link from "next/link";
import {
  Bell,
  ChevronRight,
  CircleDollarSign,
  CirclePlay,
  Clapperboard,
  Edit3,
  Search,
  Settings,
  Sparkles,
  UserRound
} from "lucide-react";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/config/locales";
import type { PageHero } from "@/types/content";

export function InfluencerHero({
  hero,
  locale
}: {
  hero: PageHero;
  locale: Locale;
}) {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="influencer-hero-aurora absolute inset-0 -z-10" />
      <div className="section-shell grid min-h-[calc(88vh-4rem)] gap-10 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-20">
        <MotionFadeUp className="flex flex-col gap-7">
          <div className="text-muted-foreground inline-flex w-fit items-center gap-2 rounded-full border border-white/50 bg-white/65 px-4 py-2 text-sm shadow-[0_18px_50px_rgba(95,38,229,0.14)] backdrop-blur-xl">
            <Sparkles className="text-primary size-4" />
            {hero.eyebrow?.[locale] ?? "Influencer Network"}
          </div>
          <h1 className="max-w-5xl text-5xl leading-[1.02] font-semibold tracking-normal md:text-7xl">
            {hero.title[locale]}
          </h1>
          <p className="text-muted-foreground max-w-2xl text-lg leading-8 md:text-xl">
            {hero.description[locale]}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            {hero.primaryCta ? (
              <Button asChild size="lg">
                <Link href={`/${locale}${hero.primaryCta.href}`}>
                  {hero.primaryCta.label[locale]}
                </Link>
              </Button>
            ) : null}
            {hero.secondaryCta ? (
              <Button asChild size="lg" variant="outline">
                <Link href={`/${locale}${hero.secondaryCta.href}`}>
                  {hero.secondaryCta.label[locale]}
                </Link>
              </Button>
            ) : null}
          </div>
        </MotionFadeUp>

        <MotionFadeUp transition={{ delay: 0.12, duration: 0.6 }}>
          <div className="creator-system-mock relative mx-auto w-full max-w-[42rem]">
            <div className="creator-system-mock__panel overflow-hidden rounded-[2rem] border border-white/62 bg-white/72 shadow-[0_30px_90px_rgba(95,38,229,0.18)] backdrop-blur-2xl">
              <div className="flex items-center justify-between border-b border-[#5f26e5]/10 px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="grid size-9 place-items-center rounded-xl bg-[#5f26e5] text-white">
                    br
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#160a4f]">
                      Buddy Review Creator
                    </p>
                    <p className="text-xs text-[#160a4f]/55">
                      {locale === "th"
                        ? "ระบบจัดการงานรีวิว"
                        : "Creator work system"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[#160a4f]/65">
                  <Bell className="size-4" />
                  <Settings className="size-4" />
                </div>
              </div>

              <div className="grid md:grid-cols-[12rem_1fr]">
                <aside className="hidden border-r border-[#5f26e5]/10 bg-[#f4fbff]/65 p-4 md:block">
                  {[
                    [Search, locale === "th" ? "งานใหม่" : "New jobs"],
                    [CircleDollarSign, locale === "th" ? "รายได้" : "Earning"],
                    [UserRound, locale === "th" ? "โปรไฟล์" : "Profile"]
                  ].map(([Icon, label], index) => (
                    <div
                      className={[
                        "mb-2 flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-semibold",
                        index === 0
                          ? "bg-white text-[#5f26e5] shadow-sm"
                          : "text-[#160a4f]/58"
                      ].join(" ")}
                      key={label as string}
                    >
                      <Icon className="size-4" />
                      {label as string}
                    </div>
                  ))}
                </aside>

                <div className="p-4 md:p-6">
                  <div className="mb-5 rounded-2xl bg-[#fff0cf]/82 px-4 py-3 text-sm text-[#160a4f]">
                    <p className="font-semibold">
                      {locale === "th"
                        ? "คุณมี 3 ช่องทางรีวิวที่รอการเชื่อมต่อ"
                        : "3 review channels are waiting to connect"}
                    </p>
                    <p className="text-[#160a4f]/62">
                      {locale === "th"
                        ? "เชื่อมต่ออีกครั้งเพื่อรับงานรีวิว"
                        : "Reconnect to get matched with review jobs"}
                    </p>
                  </div>

                  <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="text-2xl font-semibold text-[#160a4f]">
                      {locale === "th" ? "ค้นหางานใหม่" : "Find new jobs"}
                    </h3>
                    <div className="flex rounded-2xl border border-[#5f26e5]/12 bg-white/78 p-1 shadow-sm">
                      <div className="flex items-center gap-2 px-3 text-sm text-[#160a4f]/48">
                        <Search className="size-4" />
                        {locale === "th" ? "ค้นหา" : "Search"}
                      </div>
                      <span className="rounded-xl bg-[#5f26e5] px-4 py-2 text-sm font-semibold text-white">
                        {locale === "th" ? "ค้นหา" : "Search"}
                      </span>
                    </div>
                  </div>

                  <div className="mb-5 flex flex-wrap gap-2">
                    {[
                      "ทั้งหมด",
                      "Instagram",
                      "TikTok",
                      "YouTube",
                      "Lemon8"
                    ].map((channel, index) => (
                      <span
                        className={[
                          "rounded-full border px-3 py-1.5 text-xs font-semibold",
                          index === 0
                            ? "border-[#5f26e5] bg-[#5f26e5]/8 text-[#5f26e5]"
                            : "border-[#5f26e5]/12 bg-white/65 text-[#160a4f]/68"
                        ].join(" ")}
                        key={channel}
                      >
                        {locale === "en" && channel === "ทั้งหมด"
                          ? "All"
                          : channel}
                      </span>
                    ))}
                  </div>

                  <div className="grid gap-3">
                    {[
                      {
                        title:
                          locale === "th"
                            ? "Short video review campaign"
                            : "Short video review campaign",
                        meta: "TikTok / Instagram",
                        urgent: true
                      },
                      {
                        title:
                          locale === "th"
                            ? "Lifestyle creator seeding"
                            : "Lifestyle creator seeding",
                        meta: "Lemon8 / YouTube",
                        urgent: false
                      }
                    ].map((job) => (
                      <div
                        className="group grid grid-cols-[3.5rem_1fr_auto] items-center gap-4 rounded-2xl border border-[#5f26e5]/10 bg-white/78 p-4 shadow-[0_16px_45px_rgba(95,38,229,0.08)]"
                        key={job.title}
                      >
                        <div className="grid size-14 place-items-center rounded-2xl bg-[linear-gradient(135deg,#fff,#efe7ff)] text-[#5f26e5]">
                          {job.urgent ? (
                            <Clapperboard className="size-6" />
                          ) : (
                            <CirclePlay className="size-6" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-[#160a4f]">
                            {job.title}
                          </p>
                          <p className="text-sm text-[#160a4f]/56">
                            {job.meta}
                          </p>
                          <span
                            className={[
                              "mt-2 inline-flex rounded-lg px-2 py-1 text-xs font-semibold",
                              job.urgent
                                ? "bg-[#ff0089]/10 text-[#ff0089]"
                                : "bg-[#5f26e5]/10 text-[#5f26e5]"
                            ].join(" ")}
                          >
                            {job.urgent
                              ? locale === "th"
                                ? "ปิดรับวันนี้"
                                : "Ends today"
                              : locale === "th"
                                ? "กำลังรับสมัคร"
                                : "Open"}
                          </span>
                        </div>
                        <ChevronRight className="size-5 text-[#160a4f]/36 transition group-hover:translate-x-1" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="creator-profile-mock absolute -right-3 -bottom-9 hidden w-64 rounded-[1.6rem] border border-white/60 bg-white/80 p-4 shadow-[0_24px_70px_rgba(255,0,137,0.18)] backdrop-blur-2xl md:block">
              <div className="mb-4 flex items-center gap-3">
                <div className="grid size-14 place-items-center rounded-full bg-[linear-gradient(135deg,#5f26e5,#ff0089)] text-lg font-semibold text-white">
                  CR
                </div>
                <div>
                  <p className="font-semibold text-[#160a4f]">
                    Creator profile
                  </p>
                  <p className="text-xs text-[#160a4f]/55">
                    {locale === "th" ? "พร้อมรับงาน" : "Ready for jobs"}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  ["4,000", "Points"],
                  ["6", "Channels"],
                  ["92%", "Match"]
                ].map(([value, label]) => (
                  <div
                    className="rounded-2xl bg-[#f7f2ff] p-3 text-center"
                    key={label}
                  >
                    <p className="font-semibold text-[#160a4f]">{value}</p>
                    <p className="text-[0.68rem] text-[#160a4f]/50">{label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between rounded-2xl bg-[#5f26e5] px-3 py-2 text-sm font-semibold text-white">
                <span>{locale === "th" ? "แก้ไขโปรไฟล์" : "Edit profile"}</span>
                <Edit3 className="size-4" />
              </div>
            </div>
          </div>
        </MotionFadeUp>
      </div>
    </section>
  );
}
