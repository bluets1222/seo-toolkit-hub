"use client";

import { useEffect, useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import type { ToolProps } from "./types";
import { Btn, Card, CodeBlock, CopyButton, DownloadButton, Field, HistoryPanel, IssueList, ShareButton, fmt, inputCls, readQuery } from "./kit";
import { useHistory } from "@/hooks/useHistory";
import { emptyKeywords, mixKeywords, sampleKeywords, type KeywordState } from "@/lib/keywords";
import { csvEscape } from "@/lib/utm";

export default function KeywordTool({ ui, common, banner }: ToolProps<"keyword">) {
  const [s, setS] = useState<KeywordState>(emptyKeywords);

  useEffect(() => {
    const q = readQuery();
    if (!q.size) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setS((p) => ({
      groups: [
        q.get("g1") ?? p.groups[0],
        q.get("g2") ?? p.groups[1],
        q.get("g3") ?? p.groups[2],
        q.get("g4") ?? p.groups[3],
      ],
      separator: q.has("sep") ? (q.get("sep") ?? " ") : p.separator,
      lowercase: q.get("lc") !== "0",
      dedupe: q.get("dd") !== "0",
      broad: q.get("br") !== "0",
      phrase: q.get("ph") === "1",
      exact: q.get("ex") === "1",
    }));
  }, []);

  const { list, truncated } = useMemo(() => mixKeywords(s), [s]);
  const txt = useMemo(() => list.join("\n"), [list]);
  const csv = useMemo(() => ["keyword", ...list.map(csvEscape)].join("\n"), [list]);

  const history = useHistory<KeywordState>(
    "keywords",
    list.length > 0 ? s : null,
    (v) => v.groups.map((g) => g.split("\n")[0]?.trim()).filter(Boolean).join(" + "),
  );

  const setGroup = (idx: number, val: string) =>
    setS((p) => {
      const next = [...p.groups] as KeywordState["groups"];
      next[idx] = val;
      return { ...p, groups: next };
    });

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-4">
        <Card
          actions={
            <>
              <Btn onClick={() => setS(sampleKeywords)}>
                <Sparkles className="size-3.5" aria-hidden />
                {common.fillSample}
              </Btn>
              <Btn variant="ghost" onClick={() => setS(emptyKeywords())}>
                {common.reset}
              </Btn>
            </>
          }
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {s.groups.map((g, i) => (
              <Field key={i} label={fmt(ui.group, { n: i + 1 })}>
                <textarea
                  className={`${inputCls} font-mono text-xs`}
                  rows={5}
                  value={g}
                  placeholder={ui.groupPlaceholder}
                  onChange={(e) => setGroup(i, e.target.value)}
                />
              </Field>
            ))}
          </div>

          <div className="mt-4 space-y-3 border-t border-slate-100 pt-3 dark:border-slate-800">
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{ui.optionsTitle}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label={ui.separator}>
                <select className={inputCls} value={s.separator} onChange={(e) => setS({ ...s, separator: e.target.value })}>
                  <option value=" ">{ui.sepSpace}</option>
                  <option value="-">{ui.sepHyphen}</option>
                  <option value="">{ui.sepNone}</option>
                </select>
              </Field>
              <div className="flex flex-col justify-center gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={s.lowercase} onChange={(e) => setS({ ...s, lowercase: e.target.checked })} />
                  {ui.lowercase}
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={s.dedupe} onChange={(e) => setS({ ...s, dedupe: e.target.checked })} />
                  {ui.dedupe}
                </label>
              </div>
            </div>

            <div>
              <p className="mb-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">{ui.matchTypes}</p>
              <div className="flex flex-wrap gap-4 text-xs text-slate-700 dark:text-slate-300">
                <label className="flex items-center gap-1.5">
                  <input type="checkbox" checked={s.broad} onChange={(e) => setS({ ...s, broad: e.target.checked })} />
                  {ui.broad}
                </label>
                <label className="flex items-center gap-1.5">
                  <input type="checkbox" checked={s.phrase} onChange={(e) => setS({ ...s, phrase: e.target.checked })} />
                  {ui.phrase}
                </label>
                <label className="flex items-center gap-1.5">
                  <input type="checkbox" checked={s.exact} onChange={(e) => setS({ ...s, exact: e.target.checked })} />
                  {ui.exact}
                </label>
              </div>
            </div>
          </div>
        </Card>

        <HistoryPanel items={history.items} labels={common} onLoad={(it) => setS(it.data)} onDelete={history.remove} onClear={history.clear} />
      </div>

      <div className="space-y-4">
        <Card
          title={list.length > 0 ? `${ui.outputTitle} · ${fmt(ui.count, { n: list.length })}` : ui.outputTitle}
          actions={
            <>
              <ShareButton
                label={common.shareLink}
                copiedLabel={common.linkCopied}
                params={{
                  g1: s.groups[0] || undefined,
                  g2: s.groups[1] || undefined,
                  g3: s.groups[2] || undefined,
                  g4: s.groups[3] || undefined,
                  sep: s.separator !== " " ? s.separator : undefined,
                  lc: s.lowercase ? undefined : "0",
                  dd: s.dedupe ? undefined : "0",
                  br: s.broad ? undefined : "0",
                  ph: s.phrase ? "1" : undefined,
                  ex: s.exact ? "1" : undefined,
                }}
              />
              <CopyButton text={txt} label={common.copy} copiedLabel={common.copied} disabled={list.length === 0} />
              <DownloadButton filename="keywords.txt" content={txt} label={ui.downloadTxt} disabled={list.length === 0} />
              <DownloadButton filename="keywords.csv" content={csv} mime="text/csv" label={ui.downloadCsv} disabled={list.length === 0} />
            </>
          }
        >
          {truncated && (
            <div className="mb-3">
              <IssueList issues={[{ level: "warning", msg: ui.truncated }]} okText="" />
            </div>
          )}
          {list.length === 0 ? (
            <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-500 dark:bg-slate-900">{ui.empty}</p>
          ) : (
            <CodeBlock value={txt} label={ui.outputTitle} />
          )}
        </Card>
        {banner}
      </div>
    </div>
  );
}
