import type { ToolSlug } from "@/lib/tools";

export interface ToolGuideContent {
  heading: string;
  intro: string;
  howToHeading: string;
  howTo: string[];
  tipsHeading: string;
  tips: string[];
  faqHeading: string;
  faq: { q: string; a: string }[];
}

export type GuideMap = Record<ToolSlug, ToolGuideContent>;
