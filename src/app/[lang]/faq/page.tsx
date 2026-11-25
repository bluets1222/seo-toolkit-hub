import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { faqPages } from "@/i18n/faq";
import { breadcrumbJsonLd, buildMetadata, faqJsonLd, localizedUrl } from "@/lib/seo";
import AdSlot from "@/components/AdSlot";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import TrustBadge from "@/components/TrustBadge";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const data = faqPages[lang];
  return buildMetadata({ lang, path: "/faq", title: data.metaTitle, description: data.description });
}

export default async function FaqPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const data = faqPages[lang];
  const allItems = data.categories.flatMap((c) => c.items);

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8">
      <JsonLd
        data={[
          faqJsonLd(allItems),
          breadcrumbJsonLd([
            { name: dict.common.breadcrumbHome, url: localizedUrl(lang) },
            { name: data.title, url: localizedUrl(lang, "/faq") },
          ]),
        ]}
      />

      <div className="mb-8 space-y-3">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">{data.title}</h1>
        <p className="text-slate-600 dark:text-slate-400">{data.intro}</p>
        <TrustBadge text={dict.common.trustBadge} />
      </div>

      <div className="space-y-8">
        {data.categories.map((cat) => (
          <section key={cat.title} className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{cat.title}</h2>
            <FaqAccordion items={cat.items} />
          </section>
        ))}
      </div>

      <div className="my-8">
        <AdSlot variant="in-article" label={dict.common.adLabel} />
      </div>

      <section className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center dark:border-slate-800 dark:bg-slate-900/50">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">{data.ctaTitle}</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{data.ctaDesc}</p>
        <Link
          href={`/${lang}#tools`}
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
        >
          {data.ctaBtn}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </section>
    </div>
  );
}
