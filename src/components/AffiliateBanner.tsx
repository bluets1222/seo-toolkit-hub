import { ExternalLink } from "lucide-react";
import { affiliatePartners } from "@/lib/affiliates";
import type { AffiliateKind } from "@/lib/tools";
import type { Dictionary } from "@/i18n/dictionaries";

/** One-line, non-intrusive sponsored recommendation. Place directly below tool results. */
export default function AffiliateBanner({ kind, dict }: { kind: AffiliateKind; dict: Dictionary }) {
  const partners = affiliatePartners[kind];
  if (partners.length === 0) return null;
  const copy = dict.affiliate[kind];
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm dark:border-slate-800 dark:bg-slate-900/60">
      <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300">
        {dict.common.sponsored}
      </span>
      <span className="min-w-0 flex-1 text-slate-600 dark:text-slate-300">{copy.text}</span>
      <span className="flex flex-wrap gap-2">
        {partners.map((p) => (
          <a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="sponsored nofollow noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md bg-brand-600 px-3 py-1 text-xs font-semibold text-white transition hover:bg-brand-700"
          >
            {p.name} · {copy.cta}
            <ExternalLink className="size-3" aria-hidden />
          </a>
        ))}
      </span>
    </div>
  );
}
