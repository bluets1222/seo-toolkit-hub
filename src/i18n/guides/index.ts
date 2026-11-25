import "server-only";
import type { Locale } from "../config";
import type { ToolSlug } from "@/lib/tools";
import type { GuideMap, ToolGuideContent } from "./types";

const loaders: Record<Locale, () => Promise<GuideMap>> = {
  en: () => import("./en").then((m) => m.default),
  ko: () => import("./ko").then((m) => m.default),
  ja: () => import("./ja").then((m) => m.default),
  es: () => import("./es").then((m) => m.default),
};

export async function getToolGuide(locale: Locale, slug: ToolSlug): Promise<ToolGuideContent> {
  const map = await loaders[locale]();
  return map[slug];
}
