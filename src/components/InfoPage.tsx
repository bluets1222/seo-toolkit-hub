import type { Dictionary } from "@/i18n/dictionaries";
import TrustBadge from "./TrustBadge";

export type InfoPageKey = "about" | "privacy" | "terms" | "contact";

export default function InfoPage({ dict, page }: { dict: Dictionary; page: InfoPageKey }) {
  const content = dict.pages[page];
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10">
      <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{content.title}</h1>
      <TrustBadge text={dict.common.trustBadge} />
      <div className="mt-8 space-y-6">
        {content.sections.map((s) => (
          <section key={s.h}>
            <h2 className="mb-2 text-xl font-semibold text-slate-900 dark:text-white">{s.h}</h2>
            <p className="leading-relaxed text-slate-600 dark:text-slate-400">{s.p}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
