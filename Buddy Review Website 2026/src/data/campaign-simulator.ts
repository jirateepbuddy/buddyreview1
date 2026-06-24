export const campaignSimulatorDefaults = {
  industries: [
    { value: "beauty", label: { th: "Beauty / Skincare", en: "Beauty / Skincare" }, multiplier: 1.08 },
    { value: "food", label: { th: "Food / Beverage", en: "Food / Beverage" }, multiplier: 1 },
    { value: "retail", label: { th: "Retail / Lifestyle", en: "Retail / Lifestyle" }, multiplier: 1.04 },
    { value: "technology", label: { th: "Technology", en: "Technology" }, multiplier: 0.94 },
    { value: "finance", label: { th: "Finance", en: "Finance" }, multiplier: 0.88 }
  ],
  objectives: [
    { value: "awareness", label: { th: "Awareness", en: "Awareness" }, weight: 1 },
    { value: "engagement", label: { th: "Engagement", en: "Engagement" }, weight: 1.12 },
    { value: "conversion", label: { th: "Conversion", en: "Conversion" }, weight: 0.92 },
    { value: "affiliate", label: { th: "Affiliate", en: "Affiliate" }, weight: 0.98 }
  ],
  budgetTiers: [
    {
      value: "starter",
      label: { th: "Starter", en: "Starter" },
      budget: "100K - 300K THB",
      creators: 18,
      reach: 420000
    },
    {
      value: "growth",
      label: { th: "Growth", en: "Growth" },
      budget: "300K - 700K THB",
      creators: 42,
      reach: 1100000
    },
    {
      value: "enterprise",
      label: { th: "Enterprise", en: "Enterprise" },
      budget: "700K+ THB",
      creators: 88,
      reach: 2600000
    }
  ],
  deliverables: [
    { th: "Creator shortlist พร้อม data fit", en: "Creator shortlist with data-fit rationale" },
    { th: "Campaign timeline และ content mix", en: "Campaign timeline and content mix" },
    { th: "Performance dashboard และ next-step insight", en: "Performance dashboard and next-step insight" }
  ]
} as const;
