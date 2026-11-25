"use client";

import { useMemo, useState } from "react";
import { Plus, Sparkles, X } from "lucide-react";
import type { ToolProps } from "./types";
import { Btn, Card, CodeBlock, CopyButton, DownloadButton, Field, HistoryPanel, IssueList, Segmented, fmt, inputCls, type Issue } from "./kit";
import { useHistory } from "@/hooks/useHistory";
import { emptyLlms, generateLlms, parseLinks, sampleLlms, validateLlms, type LlmsState } from "@/lib/llms";

export default function LlmsTool({ ui, common, banner }: ToolProps<"llms">) {
  const [tab, setTab] = useState<"generate" | "validate">("generate");
  const [kind, setKind] = useState<"llms" | "full">("llms");
  const [s, setS] = useState<LlmsState>(emptyLlms);
  const [input, setInput] = useState("");

  const output = useMemo(() => generateLlms(s, kind), [s, kind]);
  const hasLinks = s.sections.some((sec) => parseLinks(sec.links).length > 0);
  const history = useHistory<LlmsState>("llms", s.name.trim() && hasLinks ? s : null, (v) => v.name);

  const result = useMemo(() => validateLlms(input), [input]);
  const issues: Issue[] = result.issues.map((i) => ({
    level: i.level,
    msg: fmt(ui.msgs[i.code], { n: i.n ?? "", url: i.url ?? "", name: i.name ?? "" }),
  }));

  const setSection = (idx: number, patch: Partial<LlmsState["sections"][number]>) =>
    setS((p) => ({ ...p, sections: p.sections.map((sec, i) => (i === idx ? { ...sec, ...patch } : sec)) }));

  const filename = kind === "llms" ? "llms.txt" : "llms-full.txt";

  return (
    <div className="space-y-4">
      <Segmented
        value={tab}
        onChange={setTab}
        options={[
          { value: "generate", label: ui.tabGenerate },
          { value: "validate", label: ui.tabValidate },
        ]}
      />

      {tab === "generate" ? (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-4">
            <Card
              actions={
                <>
                  <Btn onClick={() => setS(sampleLlms)}>
                    <Sparkles className="size-3.5" aria-hidden />
                    {common.fillSample}
                  </Btn>
                  <Btn variant="ghost" onClick={() => setS(emptyLlms())}>{common.reset}</Btn>
                </>
              }
            >
              <div className="space-y-3">
                <Field label={ui.siteName} required>
                  <input className={inputCls} value={s.name} onChange={(e) => setS({ ...s, name: e.target.value })} />
                </Field>
                <Field label={ui.summary}>
                  <textarea className={inputCls} rows={2} value={s.summary} onChange={(e) => setS({ ...s, summary: e.target.value })} />
                </Field>
                <Field label={ui.details}>
                  <textarea className={inputCls} rows={2} value={s.details} onChange={(e) => setS({ ...s, details: e.target.value })} />
                </Field>

                <h3 className="pt-2 text-sm font-semibold text-slate-900 dark:text-white">{ui.sections}</h3>
                {s.sections.map((sec, i) => (
                  <div key={i} className="space-y-2 rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                    <div className="flex items-end gap-2">
                      <div className="flex-1">
                        <Field label={ui.sectionName}>
                          <input
                            className={inputCls}
                            value={sec.optional ? "Optional" : sec.name}
                            disabled={sec.optional}
                            onChange={(e) => setSection(i, { name: e.target.value })}
                          />
                        </Field>
                      </div>
                      {s.sections.length > 1 && (
                        <button
                          type="button"
                          aria-label={ui.removeSection}
                          title={ui.removeSection}
                          className="mb-1 rounded p-1.5 text-slate-400 hover:text-red-600"
                          onClick={() => setS((p) => ({ ...p, sections: p.sections.filter((_, j) => j !== i) }))}
                        >
                          <X className="size-4" aria-hidden />
                        </button>
                      )}
                    </div>
                    <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                      <input type="checkbox" checked={sec.optional} onChange={(e) => setSection(i, { optional: e.target.checked })} />
                      {ui.optional}
                    </label>
                    <Field label={ui.links}>
                      <textarea
                        className={`${inputCls} font-mono text-xs`}
                        rows={4}
                        value={sec.links}
                        onChange={(e) => setSection(i, { links: e.target.value })}
                        placeholder="Getting Started | https://example.com/docs/start | Quick intro"
                      />
                    </Field>
                  </div>
                ))}
                <Btn onClick={() => setS((p) => ({ ...p, sections: [...p.sections, { name: "", links: "", optional: false }] }))}>
                  <Plus className="size-3.5" aria-hidden />
                  {ui.addSection}
                </Btn>

                {kind === "full" && (
                  <Field label={ui.fullContent}>
                    <textarea className={`${inputCls} font-mono text-xs`} rows={6} value={s.full} onChange={(e) => setS({ ...s, full: e.target.value })} />
                  </Field>
                )}
              </div>
            </Card>
            <HistoryPanel items={history.items} labels={common} onLoad={(it) => setS(it.data)} onDelete={history.remove} onClear={history.clear} />
          </div>

          <div className="space-y-4">
            <Card
              title={ui.outputTitle}
              actions={
                <>
                  <Segmented
                    value={kind}
                    onChange={setKind}
                    label={ui.fileType}
                    options={[
                      { value: "llms", label: "llms.txt" },
                      { value: "full", label: "llms-full.txt" },
                    ]}
                  />
                  <CopyButton text={output} label={common.copy} copiedLabel={common.copied} />
                  <DownloadButton filename={filename} content={output} label={`${ui.download} ${filename}`} />
                  <Btn
                    variant="ghost"
                    onClick={() => {
                      setInput(output);
                      setTab("validate");
                    }}
                  >
                    {ui.tabValidate}
                  </Btn>
                </>
              }
            >
              <CodeBlock value={output} label={ui.outputTitle} />
            </Card>
            {banner}
          </div>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card
            title={ui.validateInput}
            actions={
              <Btn onClick={() => setInput(output)}>{ui.loadGenerated}</Btn>
            }
          >
            <textarea className={`${inputCls} font-mono text-xs`} rows={16} value={input} onChange={(e) => setInput(e.target.value)} />
          </Card>
          <div className="space-y-4">
            <Card title={ui.tabValidate}>
              {input.trim() ? (
                <div className="space-y-3">
                  <p className="text-xs text-slate-500">
                    {fmt(ui.stats, { lines: result.lines, links: result.links, sections: result.sections })}
                  </p>
                  <IssueList issues={issues} okText={ui.valid} />
                </div>
              ) : (
                <IssueList issues={[{ level: "warning", msg: ui.msgs.empty }]} okText="" />
              )}
            </Card>
            {banner}
          </div>
        </div>
      )}
    </div>
  );
}
