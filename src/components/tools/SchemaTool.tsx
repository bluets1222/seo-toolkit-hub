"use client";

import { useMemo, useState } from "react";
import { Plus, Sparkles, X } from "lucide-react";
import type { ToolProps } from "./types";
import {
  Btn, Card, CodeBlock, CopyButton, DownloadButton, Field, HistoryPanel, IssueList, Segmented, fmt, inputCls, type Issue,
} from "./kit";
import { useHistory } from "@/hooks/useHistory";
import {
  buildSchema, emptyState, fieldSpecs, sampleState, validateForm, validatePasted,
  type FieldSpec, type SchemaState, type SchemaType,
} from "@/lib/schema";

interface Snapshot {
  type: SchemaType;
  state: SchemaState;
}

export default function SchemaTool({
  ui, common, banner, fixedType,
}: ToolProps<"schema"> & { fixedType?: SchemaType }) {
  const [tab, setTab] = useState<SchemaType>(fixedType ?? "faq");
  const type = fixedType ?? tab;
  const [state, setState] = useState<SchemaState>(emptyState);
  const [wrap, setWrap] = useState(true);
  const [pasted, setPasted] = useState("");

  const schema = useMemo(() => buildSchema(type, state), [type, state]);
  const json = useMemo(() => JSON.stringify(schema, null, 2), [schema]);
  const output = wrap ? `<script type="application/ld+json">\n${json}\n</script>` : json;

  const raw = useMemo(() => validateForm(type, state), [type, state]);
  const issues: Issue[] = raw.map((r) => {
    const field = r.field ? ui.fields[r.field as keyof typeof ui.fields] : "";
    return { level: r.level, msg: fmt(ui.msgs[r.code], { field }) };
  });
  const hasError = raw.some((r) => r.level === "error");

  const current: Snapshot | null = !hasError && Object.keys(schema).length > 2 ? { type, state } : null;
  const history = useHistory<Snapshot>(`schema-${fixedType ?? "all"}`, current, (s) => {
    const v = s.state[s.type];
    const name = Array.isArray(v) ? v[0]?.q : v.name || v.headline;
    return `${ui.tabs[s.type]} · ${name ?? ""}`;
  });

  const pasteIssues = useMemo(() => validatePasted(pasted), [pasted]);
  const pasteView: Issue[] = pasteIssues
    .filter((p) => p.code !== "pasteOk")
    .map((p) => ({
      level: p.level,
      msg: fmt(ui.msgs[p.code], { detail: p.detail ?? "", type: p.type ?? "", prop: p.prop ?? "" }),
    }));

  const setField = (key: string, value: string) =>
    setState((s) => ({ ...s, [type]: { ...(s[type as Exclude<SchemaType, "faq">] as Record<string, string>), [key]: value } }));

  const renderField = (f: FieldSpec) => {
    const values = state[type as Exclude<SchemaType, "faq">];
    const label = ui.fields[f.key as keyof typeof ui.fields];
    const value = values[f.key] ?? "";
    const common_ = { id: `f-${f.key}`, className: inputCls, value, placeholder: f.placeholder };
    return (
      <Field key={f.key} label={label} required={f.required}>
        {f.kind === "textarea" ? (
          <textarea {...common_} rows={3} onChange={(e) => setField(f.key, e.target.value)} />
        ) : f.kind === "select" ? (
          <select {...common_} onChange={(e) => setField(f.key, e.target.value)}>
            {f.options!.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        ) : (
          <input
            {...common_}
            type={f.kind === "date" ? "date" : f.kind === "number" ? "number" : "text"}
            step={f.kind === "number" ? "any" : undefined}
            inputMode={f.kind === "url" ? "url" : undefined}
            onChange={(e) => setField(f.key, e.target.value)}
          />
        )}
      </Field>
    );
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-4">
        <Card
          title={ui.formTitle}
          actions={
            <>
              {!fixedType && (
                <Segmented
                  value={tab}
                  onChange={setTab}
                  options={(Object.keys(ui.tabs) as SchemaType[]).map((k) => ({ value: k, label: ui.tabs[k] }))}
                />
              )}
              <Btn onClick={() => setState((s) => ({ ...s, [type]: sampleState[type] }))}>
                <Sparkles className="size-3.5" aria-hidden />
                {common.fillSample}
              </Btn>
              <Btn variant="ghost" onClick={() => setState((s) => ({ ...s, [type]: emptyState()[type] }))}>
                {common.reset}
              </Btn>
            </>
          }
        >
          {type === "faq" ? (
            <div className="space-y-3">
              {state.faq.map((item, i) => (
                <div key={i} className="space-y-2 rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">#{i + 1}</span>
                    {state.faq.length > 1 && (
                      <button
                        type="button"
                        aria-label={ui.remove}
                        title={ui.remove}
                        className="rounded p-1 text-slate-400 hover:text-red-600"
                        onClick={() => setState((s) => ({ ...s, faq: s.faq.filter((_, j) => j !== i) }))}
                      >
                        <X className="size-4" aria-hidden />
                      </button>
                    )}
                  </div>
                  <Field label={ui.question} required>
                    <input
                      className={inputCls}
                      value={item.q}
                      onChange={(e) => setState((s) => ({ ...s, faq: s.faq.map((x, j) => (j === i ? { ...x, q: e.target.value } : x)) }))}
                    />
                  </Field>
                  <Field label={ui.answer} required>
                    <textarea
                      className={inputCls}
                      rows={3}
                      value={item.a}
                      onChange={(e) => setState((s) => ({ ...s, faq: s.faq.map((x, j) => (j === i ? { ...x, a: e.target.value } : x)) }))}
                    />
                  </Field>
                </div>
              ))}
              <Btn onClick={() => setState((s) => ({ ...s, faq: [...s.faq, { q: "", a: "" }] }))}>
                <Plus className="size-3.5" aria-hidden />
                {ui.addQuestion}
              </Btn>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {fieldSpecs[type].map((f) => (
                <div key={f.key} className={f.kind === "textarea" ? "sm:col-span-2" : ""}>
                  {renderField(f)}
                </div>
              ))}
            </div>
          )}
        </Card>

        <HistoryPanel
          items={history.items}
          labels={common}
          onLoad={(it) => {
            setTab(it.data.type);
            setState(it.data.state);
          }}
          onDelete={history.remove}
          onClear={history.clear}
        />
      </div>

      <div className="space-y-4">
        <Card
          title={ui.outputTitle}
          actions={
            <>
              <label className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                <input type="checkbox" checked={wrap} onChange={(e) => setWrap(e.target.checked)} />
                {ui.includeScript}
              </label>
              <CopyButton text={output} label={common.copy} copiedLabel={common.copied} disabled={hasError} />
              <DownloadButton filename={`${type}-schema.json`} content={json} mime="application/ld+json" label={ui.downloadJson} disabled={hasError} />
            </>
          }
        >
          <CodeBlock value={output} label={ui.outputTitle} />
        </Card>

        {banner}

        <Card title={ui.validatorTitle}>
          <IssueList issues={issues} okText={ui.valid} />
          <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
            <Field label={ui.pasteLabel}>
              <textarea className={`${inputCls} font-mono text-xs`} rows={5} value={pasted} onChange={(e) => setPasted(e.target.value)} />
            </Field>
            {pasted.trim() && (
              <div className="mt-2">
                <IssueList issues={pasteView} okText={ui.msgs.pasteOk} />
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
