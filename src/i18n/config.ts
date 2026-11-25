export const locales = ["en", "ko", "ja", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  ko: "한국어",
  ja: "日本語",
  es: "Español",
};

/** OpenGraph locale codes */
export const ogLocales: Record<Locale, string> = {
  en: "en_US",
  ko: "ko_KR",
  ja: "ja_JP",
  es: "es_ES",
};

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
