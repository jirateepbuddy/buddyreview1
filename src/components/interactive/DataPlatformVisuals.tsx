import Image from "next/image";
import {
  BarChart3,
  BrainCircuit,
  CircleDot,
  Gauge,
  MousePointer2,
  Network,
  Search,
  UsersRound
} from "lucide-react";
import type { Locale } from "@/config/locales";

export function DashboardReportVisual({ locale }: { locale: Locale }) {
  return (
    <div className="data-visual-shell data-visual-float relative mx-auto min-h-[34rem] w-full max-w-[46rem]">
      <div className="absolute -inset-10 -z-10 rounded-[4rem] bg-[radial-gradient(circle_at_22%_18%,rgba(255,0,137,0.28),transparent_32%),radial-gradient(circle_at_78%_36%,rgba(95,38,229,0.36),transparent_38%)] blur-2xl" />

      <div className="absolute top-4 left-2 z-10 w-[68%] overflow-hidden rounded-[1.6rem] border border-white/18 bg-[#f7f1ff] shadow-[0_30px_90px_rgba(1,8,47,0.34)]">
        <div className="relative aspect-[1.18/1]">
          <Image
            alt="Buddy Review campaign dashboard report"
            className="object-cover object-[50%_33%]"
            fill
            priority
            src="/platform/dashboard-report.png"
          />
        </div>
      </div>

      <div className="absolute top-0 right-3 z-20 w-[40%] rounded-[1.25rem] border border-[#5f26e5]/12 bg-white p-4 text-[#15182b] shadow-[0_22px_70px_rgba(95,38,229,0.2)]">
        <p className="text-xs font-semibold text-[#5b6478]">Total Reach</p>
        <p className="mt-3 text-3xl font-semibold">7,150,812</p>
        <div className="mt-4 h-2 rounded-full bg-[#ece7ff]">
          <div className="h-full w-[78%] rounded-full bg-[#5f26e5]" />
        </div>
      </div>

      <div className="absolute top-28 right-0 z-30 w-[43%] rounded-[1.25rem] border border-[#5f26e5]/12 bg-white p-4 text-[#15182b] shadow-[0_24px_76px_rgba(1,8,47,0.22)]">
        <p className="mb-4 font-semibold">Platform Distribution</p>
        {[
          ["Facebook", "63%", "#2278f0"],
          ["TikTok", "25%", "#111827"],
          ["Instagram", "13%", "#ff0089"]
        ].map(([name, percent, color]) => (
          <div className="mb-3" key={name}>
            <div className="mb-1 flex justify-between text-xs font-semibold text-[#39445a]">
              <span>{name}</span>
              <span>{percent}</span>
            </div>
            <div className="h-2 rounded-full bg-[#e8e5ef]">
              <div
                className="h-full rounded-full"
                style={{ backgroundColor: color, width: percent }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-20 left-0 z-30 w-[52%] rounded-[1.25rem] border border-[#5f26e5]/12 bg-white p-4 text-[#15182b] shadow-[0_24px_76px_rgba(1,8,47,0.22)]">
        <p className="mb-4 font-semibold">Overall Sentiment</p>
        <div className="flex h-12 overflow-hidden rounded-2xl text-sm font-semibold text-white">
          <div
            className="grid place-items-center bg-[#16c784]"
            style={{ width: "41%" }}
          >
            41%
          </div>
          <div
            className="grid place-items-center bg-[#f59e0b]"
            style={{ width: "46%" }}
          >
            46%
          </div>
          <div
            className="grid place-items-center bg-[#ef4444]"
            style={{ width: "13%" }}
          >
            13%
          </div>
        </div>
      </div>

      <div className="absolute right-8 bottom-3 z-20 w-[46%] rounded-[1.25rem] border border-[#5f26e5]/12 bg-white p-5 text-[#15182b] shadow-[0_24px_76px_rgba(95,38,229,0.18)]">
        <p className="mb-4 font-semibold">
          {locale === "th" ? "Engagement Metrics" : "Engagement Metrics"}
        </p>
        <div className="grid grid-cols-2 gap-3">
          {[
            ["Likes", "105K"],
            ["Comments", "927"],
            ["Saves", "4.2K"],
            ["Shares", "10.7K"]
          ].map(([label, value]) => (
            <div
              className="rounded-2xl border border-[#5f26e5]/8 p-3"
              key={label}
            >
              <p className="text-xs text-[#5b6478]">{label}</p>
              <p className="mt-1 text-lg font-semibold">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function KOLIntelligenceVisual({ locale }: { locale: Locale }) {
  const pillars = [
    "Persona",
    "Content",
    "Storytelling",
    "Location",
    "Occupation",
    "Demographic"
  ];

  return (
    <div className="data-visual-shell relative mx-auto min-h-[54rem] w-full max-w-[48rem] pt-6">
      <div className="absolute -inset-10 -z-10 rounded-[4rem] bg-[radial-gradient(circle_at_24%_22%,rgba(255,0,137,0.28),transparent_34%),radial-gradient(circle_at_82%_54%,rgba(95,38,229,0.38),transparent_40%)] blur-2xl" />

      <div className="group absolute top-10 left-0 z-10 w-[64%] rounded-[1.6rem] border border-white/14 bg-white p-4 text-[#15182b] shadow-[0_28px_85px_rgba(1,8,47,0.36)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_34px_95px_rgba(95,38,229,0.32)]">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#160a4f]">
            <Search className="size-4 text-[#5f26e5]" />
            KOL Discovery
          </div>
          <span className="rounded-full bg-[#f1eaff] px-3 py-1 text-xs font-semibold text-[#5f26e5]">
            TikTok
          </span>
        </div>
        <div className="mb-3 flex items-center gap-2 rounded-xl border border-[#5f26e5]/12 px-3 py-2 text-xs text-[#5b6478]">
          <Search className="size-3.5" />
          beauty food lifestyle
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            ["Beauty Lab", "1.2M", "8.9%"],
            ["Foodies", "820K", "6.4%"],
            ["Lifestyle", "640K", "7.8%"],
            ["Family", "510K", "5.7%"],
            ["Travel", "430K", "6.1%"],
            ["Tech", "390K", "4.8%"]
          ].map(([name, followers, er], index) => (
            <div
              className="overflow-hidden rounded-xl border border-[#5f26e5]/10 bg-[#fbfaff] shadow-[0_12px_28px_rgba(95,38,229,0.08)]"
              key={name}
            >
              <div
                className="relative h-16"
                style={{
                  background:
                    index % 2 === 0
                      ? "linear-gradient(135deg, rgba(95,38,229,0.78), rgba(255,0,137,0.58))"
                      : "linear-gradient(135deg, rgba(1,8,47,0.78), rgba(95,38,229,0.52))"
                }}
              >
                <div className="absolute right-2 bottom-2 grid size-9 place-items-center rounded-full border border-white/60 bg-white/90 text-[0.68rem] font-semibold text-[#5f26e5]">
                  {name.slice(0, 2)}
                </div>
              </div>
              <div className="p-2">
                <p className="truncate text-[0.7rem] font-semibold text-[#160a4f]">
                  {name}
                </p>
                <div className="mt-2 grid grid-cols-2 gap-1 text-[0.6rem]">
                  <span className="rounded-md bg-[#f1eaff] px-1.5 py-1 text-[#5f26e5]">
                    {followers}
                  </span>
                  <span className="rounded-md bg-[#fff0f8] px-1.5 py-1 text-[#ff0089]">
                    ER {er}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute top-28 -right-4 hidden rounded-full bg-[#5f26e5] p-2 text-white shadow-[0_12px_36px_rgba(95,38,229,0.32)] md:block">
          <MousePointer2 className="size-4" />
        </div>
      </div>

      <div className="absolute top-0 right-0 z-20 grid w-[37%] gap-4">
        <div className="rounded-[1.25rem] border border-white/14 bg-white p-4 text-[#15182b] shadow-[0_22px_70px_rgba(95,38,229,0.22)] transition-transform duration-300 hover:-translate-y-1">
          <div className="mb-3 flex items-center gap-2 font-semibold text-[#160a4f]">
            <BrainCircuit className="size-4 text-[#ff0089]" />6 Pillars
          </div>
          <div className="grid grid-cols-2 gap-2">
            {pillars.map((pillar, index) => (
              <div
                className="rounded-xl border border-[#5f26e5]/8 bg-[#f8f5ff] p-2"
                key={pillar}
              >
                <div className="mb-1 flex items-center gap-1.5">
                  <CircleDot className="size-3.5 text-[#ff0089]" />
                  <p className="text-[0.68rem] font-semibold">{pillar}</p>
                </div>
                <div className="h-1.5 rounded-full bg-[#ece7ff]">
                  <div
                    className="h-full rounded-full bg-[#ff0089]"
                    style={{ width: `${52 + index * 7}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[1.25rem] border border-white/14 bg-white p-5 text-[#15182b] shadow-[0_22px_70px_rgba(95,38,229,0.18)] transition-transform duration-300 hover:-translate-y-1">
          <div className="mb-3 flex items-center gap-2 font-semibold text-[#160a4f]">
            <BarChart3 className="size-4 text-[#5f26e5]" />
            Social Listening
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {["#megabangna", "#beauty", "#review", "#tiktok", "#lifestyle"].map(
              (tag, index) => (
                <span
                  className="rounded-full bg-[#f1eaff] px-2 py-1 text-[0.68rem] font-semibold text-[#5f26e5]"
                  key={tag}
                  style={{ transform: `scale(${0.9 + index * 0.04})` }}
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 left-10 z-30 w-[48%] rounded-[1.35rem] border border-white/14 bg-white p-5 text-[#15182b] shadow-[0_24px_78px_rgba(1,8,47,0.28)] transition-transform duration-300 hover:-translate-y-1">
        <div className="mb-3 flex items-center gap-2 font-semibold text-[#160a4f]">
          <Network className="size-4 text-[#5f26e5]" />
          KOL Audience Overlap
        </div>
        <div className="grid grid-cols-[0.85fr_1.15fr] items-center gap-4">
          <div className="relative h-36 overflow-hidden rounded-2xl bg-[#f8f5ff]">
            <span className="absolute top-7 left-8 size-24 rounded-full bg-[#f6c9a7]/80" />
            <span className="absolute top-8 left-20 size-20 rounded-full bg-[#77a7ce]/60" />
            <span className="absolute top-16 left-12 size-20 rounded-full bg-[#6b6aa8]/62" />
          </div>
          <div className="grid gap-2">
            {["218.1K", "188.2K", "237.9K"].map((value) => (
              <div
                className="rounded-xl border border-[#5f26e5]/8 bg-[#f8f5ff] px-3 py-2"
                key={value}
              >
                <p className="text-xs text-[#5b6478]">Overlap</p>
                <p className="font-semibold">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute right-2 bottom-0 z-20 w-[36%] rounded-[1.35rem] border border-white/14 bg-white p-5 text-[#15182b] shadow-[0_24px_78px_rgba(95,38,229,0.22)] transition-transform duration-300 hover:-translate-y-1">
        <div className="mb-3 flex items-center gap-2 font-semibold text-[#160a4f]">
          <UsersRound className="size-4 text-[#ff0089]" />
          {locale === "th" ? "Right audience" : "Right audience"}
        </div>
        <p className="text-sm leading-6 text-[#5b6478]">
          {locale === "th"
            ? "เลือกครีเอเตอร์จาก brand fit, audience fit และ performance"
            : "Select creators from brand fit, audience fit, and performance."}
        </p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {["Fit", "Audience", "ER"].map((label, index) => (
            <div
              className="rounded-xl bg-[#f8f5ff] p-2 text-center"
              key={label}
            >
              <Gauge className="mx-auto mb-1 size-4 text-[#ff0089]" />
              <p className="text-xs font-semibold">{label}</p>
              <p className="text-[0.68rem] text-[#5b6478]">
                {[94, 88, 76][index]}%
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ReportInsightStrip({ locale }: { locale: Locale }) {
  return (
    <div className="mt-10 grid gap-4 md:grid-cols-3">
      {[
        [
          "Monitor",
          locale === "th"
            ? "ติดตาม reach, view, ER และ sentiment"
            : "Track reach, views, ER, and sentiment"
        ],
        [
          "Discover",
          locale === "th"
            ? "หา KOL จาก audience และ content fit"
            : "Find KOLs from audience and content fit"
        ],
        [
          "Optimize",
          locale === "th"
            ? "เลือก creator mix จาก overlap และ performance"
            : "Choose creator mix from overlap and performance"
        ]
      ].map(([title, copy]) => (
        <div
          className="rounded-2xl border border-white/10 bg-white/7 p-5 backdrop-blur-xl"
          key={title}
        >
          <p className="text-primary mb-2 text-sm font-semibold">{title}</p>
          <p className="text-muted-foreground text-sm leading-6">{copy}</p>
        </div>
      ))}
    </div>
  );
}
