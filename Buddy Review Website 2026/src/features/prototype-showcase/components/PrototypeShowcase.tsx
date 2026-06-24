"use client";

import { MonitorDot } from "lucide-react";
import { useState } from "react";
import type { Locale } from "@/config/locales";
import { prototypeShowcaseFrames } from "@/data/prototype-showcase";
import { cn } from "@/lib/utils";

type FrameId = (typeof prototypeShowcaseFrames)[number]["id"];

export function PrototypeShowcase({ locale }: { locale: Locale }) {
  const [activeFrame, setActiveFrame] = useState<FrameId>("matching");
  const frame = prototypeShowcaseFrames.find((item) => item.id === activeFrame) ?? prototypeShowcaseFrames[0];

  return (
    <div className="rounded-lg border border-border bg-white/8 p-5">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-md bg-primary/15 text-primary">
          <MonitorDot />
        </div>
        <div>
          <p className="text-sm font-semibold text-primary">
            {locale === "th" ? "Live Prototype Showcase" : "Live Prototype Showcase"}
          </p>
          <h3 className="text-2xl font-semibold">
            {locale === "th" ? "ดู workflow แบบ interactive" : "Explore the campaign workflow"}
          </h3>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {prototypeShowcaseFrames.map((item) => (
          <button
            className={cn(
              "rounded-md border px-3 py-2 text-sm font-semibold transition-colors",
              item.id === activeFrame
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-white/8 text-muted-foreground hover:text-foreground"
            )}
            key={item.id}
            onClick={() => setActiveFrame(item.id)}
            type="button"
          >
            {item.label[locale]}
          </button>
        ))}
      </div>

      <div className="relative overflow-hidden rounded-lg border border-border bg-brand-midnight/80 p-5">
        <div className="absolute right-[-3rem] top-[-3rem] size-40 rounded-full bg-brand-pink/20 blur-3xl" />
        <div className="relative grid gap-5 md:grid-cols-[0.65fr_1fr] md:items-end">
          <div>
            <p className="font-display text-6xl text-primary">{frame.metric}</p>
            <p className="mt-3 text-sm uppercase tracking-normal text-muted-foreground">
              {frame.label[locale]}
            </p>
          </div>
          <div>
            <h4 className="text-3xl font-semibold leading-tight">{frame.title[locale]}</h4>
            <p className="mt-3 leading-7 text-muted-foreground">{frame.description[locale]}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
