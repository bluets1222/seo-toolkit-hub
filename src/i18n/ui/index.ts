import "server-only";
import type { Locale } from "../config";
import type { ToolUi as BaseToolUi } from "./en";
import type { ExtraToolUi } from "./extra/en";

export type ToolUi = BaseToolUi & ExtraToolUi;

const baseLoaders: Record<Locale, () => Promise<BaseToolUi>> = {
  en: () => import("./en").then((m) => m.default),
  ko: () => import("./ko").then((m) => m.default),
  ja: () => import("./ja").then((m) => m.default),
  es: () => import("./es").then((m) => m.default),
};

const extraLoaders: Record<Locale, () => Promise<ExtraToolUi>> = {
  en: () => import("./extra/en").then((m) => m.default),
  ko: () => import("./extra/ko").then((m) => m.default),
  ja: () => import("./extra/ja").then((m) => m.default),
  es: () => import("./extra/es").then((m) => m.default),
};

export async function getToolUi(locale: Locale): Promise<ToolUi> {
  const [base, extra] = await Promise.all([baseLoaders[locale](), extraLoaders[locale]()]);
  return { ...base, ...extra };
}
