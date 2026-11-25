import Link from "next/link";
import { Menu } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { mainTools } from "@/lib/tools";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import ToolIconView from "./ToolIconView";

export function Logo({ lang, name }: { lang: Locale; name: string }) {
  return (
    <Link href={`/${lang}`} className="flex min-w-0 items-center gap-2 font-bold tracking-tight text-slate-900 dark:text-white">
      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-sm font-black text-white">S</span>
      <span className="truncate text-sm sm:text-base">{name}</span>
    </Link>
  );
}

export default function Header({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3 sm:px-4">
        <Logo lang={lang} name={dict.site.name} />
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* CSS-only dropdown keeps the nav fully server-rendered and crawlable */}
          <details className="group relative">
            <summary className="flex h-9 cursor-pointer list-none items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 sm:px-3 dark:text-slate-200 dark:hover:bg-slate-800 [&::-webkit-details-marker]:hidden">
              <Menu className="size-4" aria-hidden />
              <span>{dict.nav.tools}</span>
            </summary>
            <nav
              aria-label={dict.nav.tools}
              className="absolute right-0 mt-2 w-72 max-w-[calc(100vw-1.5rem)] rounded-xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-800 dark:bg-slate-900"
            >
              {mainTools.map((t) => (
                <Link
                  key={t.slug}
                  href={`/${lang}/${t.slug}`}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <ToolIconView icon={t.icon} className="size-4 shrink-0 text-brand-600 dark:text-brand-400" />
                  {dict.tools[t.slug].name}
                </Link>
              ))}
              <div className="mt-1 border-t border-slate-100 pt-1 sm:hidden dark:border-slate-800">
                <Link
                  href={`/${lang}/faq`}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {dict.nav.faq}
                </Link>
              </div>
            </nav>
          </details>
          <Link
            href={`/${lang}/faq`}
            className="hidden h-9 items-center rounded-lg px-3 text-sm font-medium text-slate-700 hover:bg-slate-100 sm:inline-flex dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {dict.nav.faq}
          </Link>
          <LanguageSwitcher current={lang} label={dict.nav.language} />
          <ThemeToggle label={dict.theme.toggle} />
        </div>
      </div>
    </header>
  );
}
