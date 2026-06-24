"use client";

import { Activity } from "lucide-react";
import { useState } from "react";
import type { Locale } from "@/config/locales";
import { trendLabTopics } from "@/data/trend-lab";
import { cn } from "@/lib/utils";

type TrendId = (typeof trendLabTopics)[number]["id"];

export function TrendLab({ locale }: { locale: Locale }) {
  const [activeTrend, setActiveTrend] = useState<TrendId>("social-commerce");
  const trend = trendLabTopics.find((item) => item.id === activeTrend) ?? trendLabTopics[0];

  return (
    <div className="rounded-lg border border-border bg-white/8 p-5">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-md bg-primary/15 text-primary">
          <Activity />
        </div>
        <div>
          <p className="text-sm font-semibold text-primary">
            {locale === "th" ? "Interactive Trend Lab" : "Interactive Trend Lab"}
          </p>
          <h3 className="text-2xl font-semibold">
            {locale === "th" ? "อ่านสัญญาณตลาดแบบเร็ว" : "Read market signals quickly"}
          </h3>
        </div>
      </div>

      <div className="grid gap-2">
        {trendLabTopics.map((item) => (
          <button
            className={cn(
              "rounded-md border p-3 text-left transition-colors",
              item.id === activeTrend
                ? "border-primary bg-primary/15"
                : "border-border bg-white/8 hover:bg-white/12"
            )}
            key={item.id}
            onClick={() => setActiveTrend(item.id)}
            type="button"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-semibold">{item.label[locale]}</span>
              <span className="text-sm text-primary">{item.momentum}/100</span>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-5 rounded-lg bg-brand-midnight/70 p-4">
        <div className="mb-3 h-2 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-primary" style={{ width: `${trend.momentum}%` }} />
        </div>
        <p className="leading-7 text-muted-foreground">{trend.signal[locale]}</p>
      </div>
    </div>
  );
}
