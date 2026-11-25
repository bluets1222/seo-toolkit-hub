"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Check, Copy, Download, Link2, Trash2, History as HistoryIcon, AlertCircle, AlertTriangle, CheckCircle2 } from "lucide-react";
import type { HistoryItem } from "@/hooks/useHistory";

export const inputCls =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100";

export function fmt(template: string, vars: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
}

export function downloadFile(filename: string, content: string, mime = "text/plain") {
  const blob = new Blob([content], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function Card({
  title,
  actions,
  children,
  className = "",
}: {
  title?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/50 ${className}`}>
      {(title || actions) && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          {title && <h2 className="text-sm font-semibold text-slate-900 dark:text-white">{title}</h2>}
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

export function Field({ label, hint, required, children }: { label: string; hint?: string; required?: boolean; children: ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </span>
      {children}
      {hint && <span className="block text-[11px] text-slate-500">{hint}</span>}
    </label>
  );
}

const btnBase =
  "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50";
const btnVariants = {
  primary: "bg-brand-600 text-white hover:bg-brand-700",
  secondary: "border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800",
  ghost: "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800",
};

export function Btn({
  children,
  onClick,
  variant = "secondary",
  disabled,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: keyof typeof btnVariants;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${btnBase} ${btnVariants[variant]}`}>
      {children}
    </button>
  );
}

export function useFlash(ms = 1800) {
  const [on, setOn] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (t.current) clearTimeout(t.current); }, []);
  const flash = useCallback(() => {
    setOn(true);
    if (t.current) clearTimeout(t.current);
    t.current = setTimeout(() => setOn(false), ms);
  }, [ms]);
  return [on, flash] as const;
}

async function writeClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
}

export function CopyButton({ text, label, copiedLabel, disabled }: { text: string; label: string; copiedLabel: string; disabled?: boolean }) {
  const [copied, flash] = useFlash();
  return (
    <Btn
      variant="primary"
      disabled={disabled || !text}
      onClick={async () => {
        await writeClipboard(text);
        flash();
      }}
    >
      {copied ? <Check className="size-3.5" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
      {copied ? copiedLabel : label}
    </Btn>
  );
}

export function DownloadButton({
  filename,
  content,
  mime,
  label,
  disabled,
}: {
  filename: string;
  content: string;
  mime?: string;
  label: string;
  disabled?: boolean;
}) {
  return (
    <Btn disabled={disabled || !content} onClick={() => downloadFile(filename, content, mime)}>
      <Download className="size-3.5" aria-hidden />
      {label}
    </Btn>
  );
}

/** Serialises state into the current URL's query string and copies it. */
export function ShareButton({ params, label, copiedLabel }: { params: Record<string, string | undefined>; label: string; copiedLabel: string }) {
  const [copied, flash] = useFlash();
  return (
    <Btn
      onClick={async () => {
        const qs = new URLSearchParams();
        for (const [k, v] of Object.entries(params)) if (v) qs.set(k, v);
        const url = `${window.location.origin}${window.location.pathname}${qs.size ? `?${qs}` : ""}`;
        await writeClipboard(url);
        flash();
      }}
    >
      {copied ? <Check className="size-3.5" aria-hidden /> : <Link2 className="size-3.5" aria-hidden />}
      {copied ? copiedLabel : label}
    </Btn>
  );
}

export function Segmented<T extends string>({
  value,
  onChange,
  options,
  label,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
  label?: string;
}) {
  return (
    <div role="tablist" aria-label={label} className="inline-flex max-w-full overflow-x-auto rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="tab"
          aria-selected={value === o.value}
          onClick={() => onChange(o.value)}
          className={`shrink-0 whitespace-nowrap rounded-md px-3 py-1 text-xs font-semibold transition ${
            value === o.value
              ? "bg-white text-brand-700 shadow-sm dark:bg-slate-950 dark:text-brand-400"
              : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export interface Issue {
  level: "error" | "warning";
  msg: string;
}

export function IssueList({ issues, okText }: { issues: Issue[]; okText: string }) {
  if (issues.length === 0) {
    return (
      <p className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
        <CheckCircle2 className="size-4 shrink-0" aria-hidden />
        {okText}
      </p>
    );
  }
  return (
    <ul className="space-y-1.5">
      {issues.map((i, idx) => (
        <li
          key={idx}
          className={`flex items-start gap-2 rounded-lg px-3 py-2 text-sm ${
            i.level === "error"
              ? "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300"
              : "bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
          }`}
        >
          {i.level === "error" ? <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden /> : <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />}
          {i.msg}
        </li>
      ))}
    </ul>
  );
}

export function CodeBlock({ value, label }: { value: string; label: string }) {
  return (
    <pre
      aria-label={label}
      tabIndex={0}
      className="max-h-[28rem] overflow-auto whitespace-pre-wrap break-all rounded-lg bg-slate-950 p-3 font-mono text-xs leading-relaxed text-slate-100"
    >
      {value || " "}
    </pre>
  );
}

export interface HistoryLabels {
  history: string;
  historyEmpty: string;
  clearHistory: string;
  delete: string;
  load: string;
}

export function HistoryPanel<T>({
  items,
  labels,
  onLoad,
  onDelete,
  onClear,
}: {
  items: HistoryItem<T>[];
  labels: HistoryLabels;
  onLoad: (item: HistoryItem<T>) => void;
  onDelete: (id: string) => void;
  onClear: () => void;
}) {
  return (
    <Card
      title={`${labels.history} (${items.length}/10)`}
      actions={
        items.length > 0 && (
          <Btn variant="ghost" onClick={onClear}>
            <Trash2 className="size-3.5" aria-hidden />
            {labels.clearHistory}
          </Btn>
        )
      }
    >
      {items.length === 0 ? (
        <p className="flex items-start gap-2 text-xs text-slate-500">
          <HistoryIcon className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          {labels.historyEmpty}
        </p>
      ) : (
        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {items.map((it) => (
            <li key={it.id} className="flex items-center gap-2 py-1.5">
              <button
                type="button"
                onClick={() => onLoad(it)}
                title={labels.load}
                className="min-w-0 flex-1 text-left text-sm text-slate-700 hover:text-brand-600 dark:text-slate-300"
              >
                <span className="block truncate">{it.label || "—"}</span>
                <span className="block text-[11px] text-slate-400">{new Date(it.ts).toLocaleString()}</span>
              </button>
              <button
                type="button"
                onClick={() => onDelete(it.id)}
                aria-label={labels.delete}
                title={labels.delete}
                className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-red-600 dark:hover:bg-slate-800"
              >
                <Trash2 className="size-4" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

export function readQuery(): URLSearchParams {
  return new URLSearchParams(typeof window === "undefined" ? "" : window.location.search);
}
