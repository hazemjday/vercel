export interface StartupInput {
  name: string;
  industry: string;
  problem: string;
  solution: string;
  targetAudience: string;
  businessModel: string;
  usp: string; // Unique Selling Proposition
}

export interface MetricScore {
  name: string;
  score: number; // 0-100
  fullMark: number;
}

export interface Competitor {
  name: string;
  description: string;
  threatLevel: 'Low' | 'Medium' | 'High';
}

export interface AnalysisResult {
  successPercentage: number;
  tagline: string;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  metrics: MetricScore[];
  competitors: Competitor[];
  personaReaction: string;
}

export interface AnalysisHistoryItem {
  id: string;
  timestamp: number;
  input: StartupInput;
  result: AnalysisResult;
}

export const INDUSTRIES = [
  "SaaS / B2B Software",
  "E-commerce / D2C",
  "FinTech",
  "HealthTech",
  "EdTech",
  "GreenTech / Sustainability",
  "Consumer Social",
  "AI / Machine Learning",
  "Logistics / Supply Chain",
  "Real Estate / PropTech",
  "Other"
];