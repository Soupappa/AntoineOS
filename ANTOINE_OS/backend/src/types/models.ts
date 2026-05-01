export type Front = {
  id: string;
  name: string;
  description: string;
  category: string;
  vision: string;
  state: string;
  momentum: number;
  priority: number;
  nextCrystal: string;
  readyAssets: string[];
  blockers: string[];
  openThreads: string[];
  linkedFronts: string[];
  archived?: boolean;
  updatedAt: string;
};

export type Memory = {
  identity: string;
  recurringPatterns: string[];
  currentFocus: string[];
  goodIdeas: string[];
  deadEnds: string[];
  notes: string[];
  history: { timestamp: string; summary: string }[];
};

export type DailyPriority = {
  mostPromisingFront: Front | null;
  finishNowFront: Front | null;
  ignoreTodayFront: Front | null;
  quickWin20min: string;
  dispersionRisk: string;
};
