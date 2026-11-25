"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Sparkles, Star } from "lucide-react";
import type { ToolProps } from "./types";
import { Btn, Card, Field, HistoryPanel, Segmented, ShareButton, inputCls, readQuery } from "./kit";
import { useHistory } from "@/hooks/useHistory";

type Device = "desktop" | "mobile";

interface State {
  title: string;
  desc: string;
  url: string;
  device: Device;
  stars: boolean;
  date: boolean;
  crumbs: boolean;
  rating: string;
  reviews: string;
  dateValue: string;
}

const initial: State = {
  title: "",
  desc: "",
  url: "",
  device: "desktop",
  stars: false,
  date: false,
  crumbs: true,
  rating: "4.8",
  reviews: "1,204",
  dateValue: "Jan 15, 2025",
};

const sample: State = {
  ...initial,
  title: "Free SEO Toolkit for Marketers & Webmasters | SEO Toolkit Hub",
  desc: "Generate JSON-LD schema, preview Google SERP snippets, build UTM links, create llms.txt and robots.txt, and calculate ROAS. 100% client-side, no sign-up required and completely free to use.",
  url: "https://seo.beesvia.com/en/serp-preview",
  stars: true,
  date: true,
};

// Approximate Google display widths (px) – see ui.serp.limitNote.
const LIMITS = {
  desktop: { title: 600, desc: 960, titleFont: "20px Arial, sans-serif", descFont: "14px Arial, sans-serif" },
  mobile: { title: 660, desc: 740, titleFont: "20px Arial, sans-serif", descFont: "14px Arial, sans-serif" },
} as const;

let ctx: CanvasRenderingContext2D | null = null;
function measure(text: string, font: string): number {
  if (typeof document === "undefined") return text.length * 8;
  ctx ??= document.createElement("canvas").getContext("2d");
  if (!ctx) return text.length * 8;
  ctx.font = font;
  return ctx.measureText(text).width;
}

function truncate(text: string, font: string, max: number): string {
  if (measure(text, font) <= max) return text;
  let lo = 0;
  let hi = text.length;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (measure(text.slice(0, mid).trimEnd() + "…", font) <= max) lo = mid;
    else hi = mid - 1;
  }
  return text.slice(0, lo).trimEnd() + "…";
}

function displayUrl(url: string, crumbs: boolean) {
  try {
    const u = new URL(url);
    const parts = u.pathname.split("/").filter(Boolean);
    return crumbs ? [u.hostname, ...parts].join(" › ") : url;
  } catch {
    return url || "example.com";
  }
}

function Meter({ label, px, max, chars, ui }: { label: string; px: number; max: number; chars: number; ui: ToolProps<"serp">["ui"] }) {
  const over = px > max;
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="font-medium text-slate-700 dark:text-slate-300">{label}</span>
        <span className={over ? "font-semibold text-red-600" : "text-slate-500"}>
          {Math.round(px)}/{max} {ui.pixels} · {chars} {ui.chars} · {over ? ui.truncated : ui.fits}
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div className={`h-full ${over ? "bg-red-500" : "bg-emerald-500"}`} style={{ width: `${Math.min(100, (px / max) * 100)}%` }} />
      </div>
    </div>
  );
}

export default function SerpTool({ ui, common, lang, banner }: ToolProps<"serp">) {
  const [s, setS] = useState<State>(initial);
  const [ready, setReady] = useState(false);
  const set = <K extends keyof State>(k: K, v: State[K]) => setS((p) => ({ ...p, [k]: v }));

  // Restore from share link, then enable canvas measurement (avoids hydration mismatch).
  useEffect(() => {
    const q = readQuery();
    if (q.size) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setS((p) => ({
        ...p,
        title: q.get("t") ?? p.title,
        desc: q.get("d") ?? p.desc,
        url: q.get("u") ?? p.url,
        device: q.get("m") === "mobile" ? "mobile" : p.device,
        stars: q.get("s") === "1",
        date: q.get("dt") === "1",
        crumbs: q.get("b") !== "0",
        rating: q.get("r") ?? p.rating,
        reviews: q.get("rv") ?? p.reviews,
        dateValue: q.get("dv") ?? p.dateValue,
      }));
    }
    setReady(true);
  }, []);

  const lim = LIMITS[s.device];
  const title = s.title || "Your page title appears here";
  const baseDesc = s.desc || "Your meta description appears here. Write a compelling summary of the page.";
  const desc = (s.date ? `${s.dateValue} — ` : "") + baseDesc;

  const m = useMemo(
    () => ({
      titlePx: ready ? measure(title, lim.titleFont) : 0,
      descPx: ready ? measure(desc, lim.descFont) : 0,
    }),
    [ready, title, desc, lim],
  );
  const shownTitle = ready ? truncate(title, lim.titleFont, lim.title) : title;
  const shownDesc = ready ? truncate(desc, lim.descFont, lim.desc) : desc;

  const history = useHistory<State>("serp", s.title.trim() ? s : null, (v) => v.title);

  const ogHref = `/${lang}/og-preview?${new URLSearchParams({ title: s.title, description: s.desc, url: s.url })}`;
  const host = (() => {
    try {
      return new URL(s.url).hostname;
    } catch {
      return "example.com";
    }
  })();
  const mobile = s.device === "mobile";

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-4">
        <Card
          actions={
            <>
              <Btn onClick={() => setS(sample)}>
                <Sparkles className="size-3.5" aria-hidden />
                {common.fillSample}
              </Btn>
              <Btn variant="ghost" onClick={() => setS(initial)}>
                {common.reset}
              </Btn>
            </>
          }
        >
          <div className="space-y-3">
            <Field label={ui.titleLabel}>
              <input className={inputCls} value={s.title} onChange={(e) => set("title", e.target.value)} placeholder="Free SEO Toolkit | Example" />
            </Field>
            <Field label={ui.descLabel}>
              <textarea className={inputCls} rows={4} value={s.desc} onChange={(e) => set("desc", e.target.value)} />
            </Field>
            <Field label={ui.urlLabel}>
              <input className={inputCls} inputMode="url" value={s.url} onChange={(e) => set("url", e.target.value)} placeholder="https://example.com/blog/post" />
            </Field>
            <Meter label={ui.titleUsage} px={m.titlePx} max={lim.title} chars={s.title.length} ui={ui} />
            <Meter label={ui.descUsage} px={m.descPx} max={lim.desc} chars={s.desc.length} ui={ui} />
            <p className="text-[11px] text-slate-500">{ui.limitNote}</p>
          </div>
        </Card>

        <Card title={ui.richTitle}>
          <div className="space-y-3 text-sm">
            <label className="flex items-center gap-2"><input type="checkbox" checked={s.crumbs} onChange={(e) => set("crumbs", e.target.checked)} />{ui.breadcrumb}</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={s.stars} onChange={(e) => set("stars", e.target.checked)} />{ui.stars}</label>
            {s.stars && (
              <div className="grid grid-cols-2 gap-3">
                <Field label={ui.rating}><input className={inputCls} value={s.rating} onChange={(e) => set("rating", e.target.value)} /></Field>
                <Field label={ui.reviews}><input className={inputCls} value={s.reviews} onChange={(e) => set("reviews", e.target.value)} /></Field>
              </div>
            )}
            <label className="flex items-center gap-2"><input type="checkbox" checked={s.date} onChange={(e) => set("date", e.target.checked)} />{ui.date}</label>
            {s.date && (
              <Field label={ui.dateValue}><input className={inputCls} value={s.dateValue} onChange={(e) => set("dateValue", e.target.value)} /></Field>
            )}
          </div>
        </Card>

        <HistoryPanel items={history.items} labels={common} onLoad={(it) => setS(it.data)} onDelete={history.remove} onClear={history.clear} />
      </div>

      <div className="space-y-4">
        <Card
          title={ui.previewTitle}
          actions={
            <>
              <Segmented
                value={s.device}
                onChange={(v) => set("device", v)}
                options={[
                  { value: "desktop", label: ui.desktop },
                  { value: "mobile", label: ui.mobile },
                ]}
              />
              <ShareButton
                label={common.shareLink}
                copiedLabel={common.linkCopied}
                params={{
                  t: s.title, d: s.desc, u: s.url,
                  m: s.device === "mobile" ? "mobile" : undefined,
                  s: s.stars ? "1" : undefined, dt: s.date ? "1" : undefined, b: s.crumbs ? undefined : "0",
                  r: s.stars ? s.rating : undefined, rv: s.stars ? s.reviews : undefined, dv: s.date ? s.dateValue : undefined,
                }}
              />
            </>
          }
        >
          <div className="overflow-x-auto rounded-lg bg-white p-4 ring-1 ring-slate-200 dark:ring-slate-700">
            <div className={`mx-auto font-[Arial,sans-serif] ${mobile ? "w-[360px] max-w-full" : "w-[652px] max-w-full"}`}>
              <div className="mb-1 flex items-center gap-2.5">
                <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
                  {host[0]?.toUpperCase()}
                </span>
                <div className="min-w-0 leading-tight">
                  <div className="truncate text-sm text-[#202124]">{host}</div>
                  <div className="truncate text-xs text-[#4d5156]">{displayUrl(s.url, s.crumbs)}</div>
                </div>
              </div>
              <h3 className={`text-[20px] leading-[1.3] text-[#1a0dab] ${mobile ? "" : "whitespace-nowrap overflow-hidden"}`}>{shownTitle}</h3>
              {s.stars && (
                <div className="mt-0.5 flex items-center gap-1 text-sm text-[#4d5156]">
                  <span>{s.rating}</span>
                  <span className="flex text-[#fbbc04]">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="size-3.5" fill={i < Math.round(Number(s.rating) || 0) ? "currentColor" : "none"} aria-hidden />
                    ))}
                  </span>
                  <span>({s.reviews})</span>
                </div>
              )}
              <p className="mt-1 text-sm leading-[1.58] text-[#4d5156]">{shownDesc}</p>
            </div>
          </div>

          <div className="mt-4">
            <Link
              href={ogHref}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white hover:bg-brand-700"
            >
              {ui.toOg}
            </Link>
          </div>
        </Card>
        {banner}
      </div>
    </div>
  );
}
