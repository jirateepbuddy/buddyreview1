"use client";

import { Calculator, TrendingUp } from "lucide-react";
import { useMemo, useState } from "react";
import type { Locale } from "@/config/locales";
import { campaignSimulatorDefaults } from "@/data/campaign-simulator";

type IndustryValue = (typeof campaignSimulatorDefaults.industries)[number]["value"];
type ObjectiveValue = (typeof campaignSimulatorDefaults.objectives)[number]["value"];
type BudgetValue = (typeof campaignSimulatorDefaults.budgetTiers)[number]["value"];

const formatNumber = (value: number) => new Intl.NumberFormat("en").format(Math.round(value));

export function CampaignSimulator({ locale }: { locale: Locale }) {
  const [industry, setIndustry] = useState<IndustryValue>("beauty");
  const [objective, setObjective] = useState<ObjectiveValue>("awareness");
  const [budgetTier, setBudgetTier] = useState<BudgetValue>("growth");

  const result = useMemo(() => {
    const selectedIndustry = campaignSimulatorDefaults.industries.find((item) => item.value === industry);
    const selectedObjective = campaignSimulatorDefaults.objectives.find((item) => item.value === objective);
    const selectedBudget = campaignSimulatorDefaults.budgetTiers.find((item) => item.value === budgetTier);
    const reach =
      (selectedBudget?.reach ?? 0) *
      (selectedIndustry?.multiplier ?? 1) *
      (selectedObjective?.weight ?? 1);
    const creators = (selectedBudget?.creators ?? 0) * (selectedObjective?.weight ?? 1);
    const engagementRate = objective === "engagement" ? 4.8 : objective === "conversion" ? 3.1 : 3.9;

    return {
      budget: selectedBudget?.budget ?? "-",
      creators,
      engagementRate,
      reach
    };
  }, [budgetTier, industry, objective]);

  return (
    <div className="rounded-lg border border-border bg-white/8 p-5">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-md bg-primary/15 text-primary">
          <Calculator />
        </div>
        <div>
          <p className="text-sm font-semibold text-primary">
            {locale === "th" ? "Campaign Simulator" : "Campaign Simulator"}
          </p>
          <h3 className="text-2xl font-semibold">
            {locale === "th" ? "จำลองแผน creator campaign" : "Model a creator campaign"}
          </h3>
        </div>
      </div>

      <div className="grid gap-4">
        <label className="grid gap-2 text-sm font-semibold">
          {locale === "th" ? "อุตสาหกรรม" : "Industry"}
          <select
            className="h-11 rounded-md border border-input bg-white/10 px-3 text-sm text-foreground"
            onChange={(event) => setIndustry(event.target.value as IndustryValue)}
            value={industry}
          >
            {campaignSimulatorDefaults.industries.map((item) => (
              <option className="bg-brand-midnight text-foreground" key={item.value} value={item.value}>
                {item.label[locale]}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          {locale === "th" ? "เป้าหมาย" : "Objective"}
          <select
            className="h-11 rounded-md border border-input bg-white/10 px-3 text-sm text-foreground"
            onChange={(event) => setObjective(event.target.value as ObjectiveValue)}
            value={objective}
          >
            {campaignSimulatorDefaults.objectives.map((item) => (
              <option className="bg-brand-midnight text-foreground" key={item.value} value={item.value}>
                {item.label[locale]}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          {locale === "th" ? "งบประมาณ" : "Budget tier"}
          <select
            className="h-11 rounded-md border border-input bg-white/10 px-3 text-sm text-foreground"
            onChange={(event) => setBudgetTier(event.target.value as BudgetValue)}
            value={budgetTier}
          >
            {campaignSimulatorDefaults.budgetTiers.map((item) => (
              <option className="bg-brand-midnight text-foreground" key={item.value} value={item.value}>
                {item.label[locale]} · {item.budget}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {[
          { label: locale === "th" ? "Reach โดยประมาณ" : "Estimated reach", value: formatNumber(result.reach) },
          { label: locale === "th" ? "ครีเอเตอร์" : "Creators", value: formatNumber(result.creators) },
          { label: locale === "th" ? "Engagement" : "Engagement", value: `${result.engagementRate}%` }
        ].map((item) => (
          <div className="rounded-md bg-brand-midnight/70 p-3" key={item.label}>
            <p className="font-display text-2xl text-foreground">{item.value}</p>
            <p className="text-xs text-muted-foreground">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-md border border-border bg-background/45 p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary">
          <TrendingUp />
          {locale === "th" ? "แผนที่ควรเตรียม" : "Recommended package"}
        </div>
        <div className="grid gap-2 text-sm leading-6 text-muted-foreground">
          {campaignSimulatorDefaults.deliverables.map((item) => (
            <p key={item.en}>{item[locale]}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
