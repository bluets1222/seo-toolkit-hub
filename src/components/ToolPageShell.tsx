import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { getTool, getVariants, type ToolSlug } from "@/lib/tools";
import { breadcrumbJsonLd, localizedUrl, softwareApplicationJsonLd } from "@/lib/seo";
import AdSlot from "./AdSlot";
import JsonLd from "./JsonLd";
import TrustBadge from "./TrustBadge";

/**
 * Common frame for every tool page:
 *  breadcrumb + H1 + trust badge → [tool UI | desktop sidebar ad] → in-article ad → guide/FAQ (SSR).
 * Stage 2/3 tools pass their interactive UI as `children` and static content as `guide`.
 */
export default function ToolPageShell({
  lang,
  dict,
  slug,
  children,
  guide,
}: {
  lang: Locale;
  dict: Dictionary;
  slug: ToolSlug;
  children: ReactNode;
  guide?: ReactNode;
}) {
  const tool = getTool(slug)!;
  const text = dict.tools[slug];
  const parentText = dict.tools[tool.parent];
  const siblings = [tool.parent, ...getVariants(tool.parent).map((v) => v.slug)].filter((s) => s !== slug) as ToolSlug[];

  const crumbs = [
    { name: dict.common.breadcrumbHome, url: localizedUrl(lang) },
    ...(tool.parent !== slug ? [{ name: parentText.name, url: localizedUrl(lang, `/${tool.parent}`) }] : []),
    { name: text.name, url: localizedUrl(lang, `/${slug}`) },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6">
      <JsonLd
        data={[
          softwareApplicationJsonLd({ lang, path: `/${slug}`, name: text.name, description: text.desc }),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <nav aria-label="Breadcrumb" className="mb-3 text-xs text-slate-500">
        <ol className="flex flex-wrap items-center gap-1.5">
          {crumbs.map((c, i) => (
            <li key={c.url} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden>/</span>}
              {i < crumbs.length - 1 ? (
                <Link href={c.url.replace(localizedUrl(lang), `/${lang}`)} className="hover:text-brand-600">
                  {c.name}
                </Link>
              ) : (
                <span aria-current="page">{c.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>

      <div className="mb-5 space-y-3">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">{text.title}</h1>
        <p className="max-w-3xl text-slate-600 dark:text-slate-400">{text.desc}</p>
        <TrustBadge text={dict.common.trustBadge} />
      </div>

      <div className="flex items-start gap-6">
        <section className="min-w-0 flex-1" aria-label={text.name}>
          {children}
        </section>
        <div className="sticky top-20 hidden empty:hidden xl:block">
          <AdSlot variant="sidebar" label={dict.common.adLabel} />
        </div>
      </div>

      <div className="my-8 empty:hidden">
        <AdSlot variant="in-article" label={dict.common.adLabel} />
      </div>

      {guide}

      {siblings.length > 0 && (
        <nav aria-label={dict.common.related} className="mt-10">
          <h2 className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">{dict.common.related}</h2>
          <ul className="flex flex-wrap gap-2">
            {siblings.map((s) => (
              <li key={s}>
                <Link
                  href={`/${lang}/${s}`}
                  className="inline-block rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-700 hover:border-brand-500 hover:text-brand-600 dark:border-slate-700 dark:text-slate-300"
                >
                  {dict.tools[s].name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
