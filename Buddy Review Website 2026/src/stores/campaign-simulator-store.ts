import { create } from "zustand";

type CampaignSimulatorState = {
  industry: string;
  objective: string;
  budgetTier: string;
  setIndustry: (industry: string) => void;
  setObjective: (objective: string) => void;
  setBudgetTier: (budgetTier: string) => void;
};

export const useCampaignSimulatorStore = create<CampaignSimulatorState>((set) => ({
  industry: "beauty",
  objective: "awareness",
  budgetTier: "growth",
  setIndustry: (industry) => set({ industry }),
  setObjective: (objective) => set({ objective }),
  setBudgetTier: (budgetTier) => set({ budgetTier })
}));
