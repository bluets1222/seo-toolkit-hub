import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata, faqJsonLd, websiteJsonLd } from "@/lib/seo";
import { getVariants, mainTools } from "@/lib/tools";
import JsonLd from "@/components/JsonLd";
import TrustBadge from "@/components/TrustBadge";
import ToolIconView from "@/components/ToolIconView";
import AdSlot from "@/components/AdSlot";
import FaqAccordion from "@/components/FaqAccordion";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return buildMetadata({
    lang,
    title: `${dict.site.name} — ${dict.site.tagline}`,
    description: dict.site.description,
    absoluteTitle: true,
  });
}

export default async function HubPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const h = dict.hub;

  return (
    <>
      <JsonLd data={[websiteJsonLd(lang, dict.site.description), faqJsonLd(h.faq)]} />

      <section className="border-b border-slate-200 bg-gradient-to-b from-brand-50 to-white dark:border-slate-800 dark:from-slate-900 dark:to-slate-950">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center">
          <p className="mb-4 inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-600/20 dark:text-brand-400">
            {h.badge}
          </p>
          <h1 className="mx-auto max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            {h.heroTitle}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg dark:text-slate-400">{h.heroDesc}</p>
          <ul className="mx-auto mt-5 flex max-w-3xl flex-wrap items-center justify-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200">
            {h.highlights.map((item) => (
              <li
                key={item}
                className="rounded-full border border-slate-200 bg-white/80 px-3 py-1 shadow-xs dark:border-slate-700 dark:bg-slate-900/80"
              >
                ✓ {item}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col items-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {h.featuredLabel}:
              </span>
              {h.featuredChips.map((chip) => (
                <Link
                  key={chip.slug}
                  href={`/${lang}/${chip.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-xs font-semibold text-brand-700 transition hover:border-brand-500 hover:bg-brand-100 dark:border-brand-500/40 dark:bg-brand-600/20 dark:text-brand-300 dark:hover:bg-brand-600/30"
                >
                  {chip.label}
                  <ArrowRight className="size-3.5" aria-hidden />
                </Link>
              ))}
            </div>
            <a
              href="#tools"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 font-semibold text-white shadow hover:bg-brand-700"
            >
              {h.primaryCta}
              <ArrowRight className="size-4" aria-hidden />
            </a>
            <TrustBadge text={dict.common.trustBadge} />
          </div>
        </div>
      </section>

      <section id="tools" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{h.toolsTitle}</h2>
        <p className="mt-1 text-slate-600 dark:text-slate-400">{h.toolsDesc}</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {mainTools.map((t) => {
            const variants = getVariants(t.slug);
            return (
              <li
                key={t.slug}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand-500 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/50"
              >
                <span className="mb-3 inline-flex size-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-600/20 dark:text-brand-400">
                  <ToolIconView icon={t.icon} className="size-5" />
                </span>
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  <Link href={`/${lang}/${t.slug}`} className="hover:text-brand-600">
                    {dict.tools[t.slug].name}
                  </Link>
                </h3>
                <p className="mt-1 flex-1 text-sm text-slate-600 dark:text-slate-400">{dict.tools[t.slug].desc}</p>
                {variants.length > 0 && (
                  <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
                    <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">{h.presets}</p>
                    <ul className="flex flex-wrap gap-1.5">
                      {variants.map((v) => (
                        <li key={v.slug}>
                          <Link
                            href={`/${lang}/${v.slug}`}
                            className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-700 hover:bg-brand-100 hover:text-brand-700 dark:bg-slate-800 dark:text-slate-300"
                          >
                            {dict.tools[v.slug].name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        <AdSlot variant="in-article" label={dict.common.adLabel} />
      </div>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{h.whyTitle}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {h.features.map((f) => (
            <div key={f.title} className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
              <h3 className="font-semibold text-slate-900 dark:text-white">{f.title}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{f.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-xl bg-slate-900 p-5 text-white dark:bg-slate-800">
          <h3 className="mb-3 font-semibold">{h.pipelineTitle}</h3>
          <ul className="flex flex-wrap gap-2 text-sm">
            {h.pipeline.map((p) => (
              <li key={p} className="rounded-full bg-white/10 px-3 py-1">{p}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-6">
        <h2 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">{h.faqTitle}</h2>
        <FaqAccordion items={h.faq} />
      </section>
    </>
  );
}
