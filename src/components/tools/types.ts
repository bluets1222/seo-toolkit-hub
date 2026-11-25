import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { ToolUi } from "@/i18n/ui";

export type Common = Dictionary["common"];

export interface ToolProps<K extends keyof ToolUi> {
  ui: ToolUi[K];
  common: Common;
  lang: Locale;
  /** Server-rendered AffiliateBanner, placed directly below the results. */
  banner: ReactNode;
}
