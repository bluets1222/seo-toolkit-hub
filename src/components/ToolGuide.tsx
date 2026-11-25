import type { ToolGuideContent } from "@/i18n/guides/types";
import { faqJsonLd } from "@/lib/seo";
import FaqAccordion from "./FaqAccordion";
import JsonLd from "./JsonLd";

/** Static SSR/SSG guide & FAQ block rendered below every tool UI, with FAQPage JSON-LD. */
export default function ToolGuide({ guide }: { guide: ToolGuideContent }) {
  return (
    <article className="mt-8 space-y-8 border-t border-slate-200 pt-8 dark:border-slate-800">
      <JsonLd data={faqJsonLd(guide.faq)} />

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">{guide.heading}</h2>
        <p className="leading-relaxed text-slate-600 dark:text-slate-400">{guide.intro}</p>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/40">
          <h3 className="mb-3 text-base font-semibold text-slate-900 dark:text-white">{guide.howToHeading}</h3>
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {guide.howTo.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/40">
          <h3 className="mb-3 text-base font-semibold text-slate-900 dark:text-white">{guide.tipsHeading}</h3>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {guide.tips.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="space-y-3">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{guide.faqHeading}</h3>
        <FaqAccordion items={guide.faq} />
      </section>
    </article>
  );
}
