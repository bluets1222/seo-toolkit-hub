import "server-only";
import type { Locale } from "../config";
import type { Dictionary } from "./en";

const loaders: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./en").then((m) => m.default),
  ko: () => import("./ko").then((m) => m.default),
  ja: () => import("./ja").then((m) => m.default),
  es: () => import("./es").then((m) => m.default),
};

export const getDictionary = (locale: Locale): Promise<Dictionary> => loaders[locale]();
export type { Dictionary };
