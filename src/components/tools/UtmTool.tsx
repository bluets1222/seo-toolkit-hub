"use client";

import { useEffect, useMemo, useState } from "react";
import { QrCode, Sparkles } from "lucide-react";
import type { ToolProps } from "./types";
import { Btn, Card, CopyButton, DownloadButton, Field, HistoryPanel, Segmented, ShareButton, fmt, inputCls, readQuery, IssueList } from "./kit";
import { useHistory } from "@/hooks/useHistory";
import { ALL_PLATFORMS, PLATFORMS, buildTaggedUrl, csvEscape, isHttpUrl, type PlatformOption, type UtmPreset } from "@/lib/utm";

interface State {
  mode: "single" | "bulk";
  platform: string;
  base: string;
  source: string;
  medium: string;
  campaign: string;
  term: string;
  content: string;
  id: string;
  normalize: boolean;
  bulkUrls: string;
  bulkCampaigns: string;
}

const MAX_ROWS = 500;

function applyPlatform(p: PlatformOption, s: State): State {
  return {
    ...s,
    platform: p.id,
    source: p.source || s.source,
    medium: p.medium || s.medium,
    term: p.term ?? "",
    content: p.content ?? "",
    id: p.id_ ?? "",
    campaign: p.campaign ?? s.campaign,
  };
}

const blank: State = {
  mode: "single", platform: "custom", base: "", source: "", medium: "", campaign: "", term: "", content: "", id: "",
  normalize: true, bulkUrls: "", bulkCampaigns: "",
};

export default function UtmTool({ ui, common, banner, preset }: ToolProps<"utm"> & { preset: UtmPreset }) {
  const options = preset === "generic" ? ALL_PLATFORMS : PLATFORMS[preset];
  const initial = useMemo<State>(() => (preset === "generic" ? blank : applyPlatform(options[0], blank)), [preset, options]);
  const [s, setS] = useState<State>(initial);
  const set = <K extends keyof State>(k: K, v: State[K]) => setS((p) => ({ ...p, [k]: v }));

  useEffect(() => {
    const q = readQuery();
    if (!q.size) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setS((p) => ({
      ...p,
      mode: q.get("mode") === "bulk" ? "bulk" : "single",
      base: q.get("u") ?? p.base,
      source: q.get("s") ?? p.source,
      medium: q.get("m") ?? p.medium,
      campaign: q.get("c") ?? p.campaign,
      term: q.get("t") ?? p.term,
      content: q.get("ct") ?? p.content,
      id: q.get("id") ?? p.id,
      normalize: q.get("n") !== "0",
      bulkUrls: q.get("bu") ?? p.bulkUrls,
      bulkCampaigns: q.get("bc") ?? p.bulkCampaigns,
    }));
  }, []);

  const { rows, invalid } = useMemo(() => {
    const vals = { source: s.source, medium: s.medium, campaign: s.campaign, term: s.term, content: s.content, id: s.id };
    if (!s.source.trim() || !s.medium.trim()) return { rows: [], invalid: false };
    const out: { url: string; campaign: string; link: string }[] = [];
    let bad = false;
    if (s.mode === "single") {
      if (!s.campaign.trim()) return { rows: [], invalid: false };
      if (!isHttpUrl(s.base)) return { rows: [], invalid: !!s.base.trim() };
      out.push({ url: s.base.trim(), campaign: s.campaign, link: buildTaggedUrl(s.base, vals, s.normalize) });
    } else {
      const urls = s.bulkUrls.split("\n").map((l) => l.trim()).filter(Boolean);
      const camps = s.bulkCampaigns.split("\n").map((l) => l.trim()).filter(Boolean);
      const campaigns = camps.length ? camps : s.campaign.trim() ? [s.campaign] : [];
      for (const url of urls) {
        if (!isHttpUrl(url)) {
          bad = true;
          continue;
        }
        for (const c of campaigns) {
          if (out.length >= MAX_ROWS) break;
          out.push({ url, campaign: c, link: buildTaggedUrl(url, { ...vals, campaign: c }, s.normalize) });
        }
      }
    }
    return { rows: out, invalid: bad };
  }, [s]);

  const links = rows.map((r) => r.link).join("\n");
  const csv = useMemo(() => {
    const head = ["base_url", "utm_source", "utm_medium", "utm_campaign", "utm_id", "utm_term", "utm_content", "tagged_url"];
    const lines = rows.map((r) =>
      [r.url, s.source, s.medium, r.campaign, s.id, s.term, s.content, r.link].map((c) => csvEscape(c)).join(","),
    );
    return [head.join(","), ...lines].join("\n");
  }, [rows, s.source, s.medium, s.id, s.term, s.content]);

  const history = useHistory<State>("utm", rows.length ? s : null, (v) => `${v.campaign || v.bulkCampaigns.split("\n")[0] || ""} · ${v.source}/${v.medium}`);

  const sample = (): void => {
    const p = options.find((o) => o.id !== "custom") ?? options[0];
    setS(
      applyPlatform(p, {
        ...s,
        base: "https://example.com/landing-page",
        campaign: preset === "email" ? "spring_newsletter" : "spring_sale_2025",
        bulkUrls: "https://example.com/landing-page\nhttps://example.com/pricing",
        bulkCampaigns: "spring_sale_2025\nsummer_launch",
      }),
    );
  };

  const issues = [
    ...(invalid ? [{ level: "error" as const, msg: ui.invalidUrl }] : []),
    ...(rows.length === 0 && !invalid && (s.base || s.bulkUrls) ? [{ level: "warning" as const, msg: ui.required }] : []),
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-4">
        <Card
          actions={
            <>
              <Segmented
                value={s.mode}
                onChange={(v) => set("mode", v)}
                options={[
                  { value: "single", label: ui.single },
                  { value: "bulk", label: ui.bulk },
                ]}
              />
              <Btn onClick={sample}>
                <Sparkles className="size-3.5" aria-hidden />
                {common.fillSample}
              </Btn>
              <Btn variant="ghost" onClick={() => setS(initial)}>{common.reset}</Btn>
            </>
          }
        >
          <div className="space-y-3">
            <div>
              <p className="mb-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">{ui.platform}</p>
              <div className="flex flex-wrap gap-1.5">
                {options.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => setS((p) => (o.id === "custom" ? { ...p, platform: "custom" } : applyPlatform(o, p)))}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                      s.platform === o.id
                        ? "border-brand-600 bg-brand-50 text-brand-700 dark:bg-brand-600/20 dark:text-brand-400"
                        : "border-slate-300 text-slate-600 hover:border-brand-500 dark:border-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>

            {s.mode === "single" ? (
              <Field label={ui.baseUrl} required>
                <input className={inputCls} inputMode="url" value={s.base} onChange={(e) => set("base", e.target.value)} placeholder="https://example.com/landing-page" />
              </Field>
            ) : (
              <>
                <Field label={ui.bulkUrls} required hint={ui.bulkHint}>
                  <textarea className={`${inputCls} font-mono text-xs`} rows={4} value={s.bulkUrls} onChange={(e) => set("bulkUrls", e.target.value)} />
                </Field>
                <Field label={ui.bulkCampaigns}>
                  <textarea className={`${inputCls} font-mono text-xs`} rows={3} value={s.bulkCampaigns} onChange={(e) => set("bulkCampaigns", e.target.value)} />
                </Field>
              </>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              <Field label={ui.source} required><input className={inputCls} value={s.source} onChange={(e) => set("source", e.target.value)} placeholder="google" /></Field>
              <Field label={ui.medium} required><input className={inputCls} value={s.medium} onChange={(e) => set("medium", e.target.value)} placeholder="cpc" /></Field>
              {s.mode === "single" && (
                <Field label={ui.campaign} required><input className={inputCls} value={s.campaign} onChange={(e) => set("campaign", e.target.value)} placeholder="spring_sale" /></Field>
              )}
              <Field label={ui.id}><input className={inputCls} value={s.id} onChange={(e) => set("id", e.target.value)} /></Field>
              <Field label={ui.term}><input className={inputCls} value={s.term} onChange={(e) => set("term", e.target.value)} /></Field>
              <Field label={ui.content}><input className={inputCls} value={s.content} onChange={(e) => set("content", e.target.value)} /></Field>
            </div>
            <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
              <input type="checkbox" checked={s.normalize} onChange={(e) => set("normalize", e.target.checked)} />
              {ui.normalize}
            </label>
          </div>
        </Card>
        <HistoryPanel items={history.items} labels={common} onLoad={(it) => setS(it.data)} onDelete={history.remove} onClear={history.clear} />
      </div>

      <div className="space-y-4">
        <Card
          title={rows.length > 1 ? ui.results : ui.result}
          actions={
            <>
              <ShareButton
                label={common.shareLink}
                copiedLabel={common.linkCopied}
                params={{
                  mode: s.mode === "bulk" ? "bulk" : undefined,
                  u: s.base, s: s.source, m: s.medium, c: s.campaign, t: s.term, ct: s.content, id: s.id,
                  n: s.normalize ? undefined : "0",
                  bu: s.mode === "bulk" ? s.bulkUrls : undefined, bc: s.mode === "bulk" ? s.bulkCampaigns : undefined,
                }}
              />
              <CopyButton text={links} label={rows.length > 1 ? ui.copyAll : common.copy} copiedLabel={common.copied} />
              <DownloadButton filename="utm-links.csv" content={csv} mime="text/csv" label={ui.csv} disabled={rows.length === 0} />
            </>
          }
        >
          {issues.length > 0 && <div className="mb-3"><IssueList issues={issues} okText="" /></div>}
          {rows.length === 0 ? (
            <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-500 dark:bg-slate-900">{ui.required}</p>
          ) : s.mode === "single" ? (
            <p className="break-all rounded-lg bg-slate-950 p-3 font-mono text-xs text-emerald-300">{rows[0].link}</p>
          ) : (
            <div>
              <p className="mb-2 text-xs text-slate-500">{fmt(ui.count, { n: rows.length })}</p>
              <div className="max-h-96 overflow-auto rounded-lg border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left text-xs">
                  <thead className="sticky top-0 bg-slate-100 dark:bg-slate-800">
                    <tr>
                      <th className="px-2 py-1.5">{ui.colCampaign}</th>
                      <th className="px-2 py-1.5">{ui.colLink}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {rows.map((r, i) => (
                      <tr key={i}>
                        <td className="whitespace-nowrap px-2 py-1.5 align-top">{r.campaign}</td>
                        <td className="break-all px-2 py-1.5 font-mono">{r.link}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {rows.length > 0 && (
            <div className="mt-4">
              <a
                href={`https://exact-img.vercel.app/?text=${encodeURIComponent(rows[0].link)}`}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white hover:bg-brand-700"
              >
                <QrCode className="size-4" aria-hidden />
                {ui.toQr}
              </a>
            </div>
          )}
        </Card>
        {banner}
      </div>
    </div>
  );
}
