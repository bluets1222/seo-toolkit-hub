"use client";

import { usePathname, useRouter } from "next/navigation";
import { Globe } from "lucide-react";
import { locales, localeNames, type Locale } from "@/i18n/config";

export default function LanguageSwitcher({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname();
  const router = useRouter();

  function onChange(next: string) {
    const segments = pathname.split("/");
    segments[1] = next; // /{locale}/...
    const search = typeof window !== "undefined" ? window.location.search : "";
    router.push(segments.join("/") + search);
  }

  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">{label}</span>
      <Globe className="pointer-events-none absolute left-2.5 size-4 text-slate-500" aria-hidden />
      <select
        value={current}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 cursor-pointer appearance-none rounded-lg border border-slate-200 bg-transparent pl-8 pr-3 text-sm text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
      >
        {locales.map((l) => (
          <option key={l} value={l} className="text-slate-900">
            {localeNames[l]}
          </option>
        ))}
      </select>
    </label>
  );
}
