import Link from "next/link";
import { ExternalLink } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { mainTools } from "@/lib/tools";
import { Logo } from "./Header";

export default function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const f = dict.footer;
  const linkCls = "text-slate-600 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400";
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div className="space-y-3">
          <Logo lang={lang} name={dict.site.name} />
          <p className="text-sm text-slate-600 dark:text-slate-400">{f.tagline}</p>
          <a
            href="https://beesvia.com"
            target="_blank"
            rel="noopener"
            className="block rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-brand-500 dark:border-slate-800 dark:bg-slate-900/60"
          >
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-white">
              {f.portfolio}
              <ExternalLink className="size-3.5 text-brand-600 dark:text-brand-400" aria-hidden />
            </span>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{f.portfolioDesc}</p>
          </a>
        </div>
        <nav aria-label={f.toolsHeading}>
          <h2 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">{f.toolsHeading}</h2>
          <ul className="space-y-2 text-sm">
            {mainTools.map((t) => (
              <li key={t.slug}>
                <Link href={`/${lang}/${t.slug}`} className={linkCls}>
                  {dict.tools[t.slug].name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={f.companyHeading}>
          <h2 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">{f.companyHeading}</h2>
          <ul className="space-y-2 text-sm">
            <li><Link href={`/${lang}/faq`} className={linkCls}>{f.faq}</Link></li>
            <li><Link href={`/${lang}/about`} className={linkCls}>{f.about}</Link></li>
            <li><Link href={`/${lang}/privacy`} className={linkCls}>{f.privacy}</Link></li>
            <li><Link href={`/${lang}/terms`} className={linkCls}>{f.terms}</Link></li>
            <li><Link href={`/${lang}/contact`} className={linkCls}>{f.contact}</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-slate-200 py-4 text-center text-xs text-slate-500 dark:border-slate-800">
        © 2026 Beesvia · {dict.site.name}. {f.rights}
      </div>
    </footer>
  );
}
