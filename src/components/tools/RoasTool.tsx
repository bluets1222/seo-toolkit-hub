"use client";

import { useEffect, useMemo, useState } from "react";
import { Sparkles, TrendingDown, TrendingUp } from "lucide-react";
import type { ToolProps } from "./types";
import { Btn, Card, Field, HistoryPanel, ShareButton, inputCls, readQuery } from "./kit";
import { useHistory } from "@/hooks/useHistory";
import { calcRoas, emptyRoas, sampleRoas, type RoasState } from "@/lib/roas";

const SYMBOLS: Record<RoasState["currency"], string> = { USD: "$", EUR: "€", KRW: "₩", JPY: "¥" };

function fmtMoney(v: number, c: RoasState["currency"]) {
  const zeroDec = c === "KRW" || c === "JPY";
  const sign = v < 0 ? "-" : "";
  const abs = Math.abs(v);
  return `${sign}${SYMBOLS[c]}${abs.toLocaleString("en-US", {
    minimumFractionDigits: zeroDec ? 0 : 2,
    maximumFractionDigits: zeroDec ? 0 : 2,
  })}`;
}

export default function RoasTool({ ui, common, banner }: ToolProps<"roas">) {
  const [s, setS] = useState<RoasState>(emptyRoas);
  const set = <K extends keyof RoasState>(k: K, v: RoasState[K]) => setS((p) => ({ ...p, [k]: v }));

  useEffect(() => {
    const q = readQuery();
    if (!q.size) return;
    const cur = q.get("cur");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setS((p) => ({
      currency: cur === "USD" || cur === "EUR" || cur === "KRW" || cur === "JPY" ? cur : p.currency,
      adSpend: q.get("spend") ?? p.adSpend,
      cpc: q.get("cpc") ?? p.cpc,
      ctr: q.get("ctr") ?? p.ctr,
      cvr: q.get("cvr") ?? p.cvr,
      aov: q.get("aov") ?? p.aov,
      margin: q.get("margin") ?? p.margin,
    }));
  }, []);

  const m = useMemo(() => calcRoas(s), [s]);
  const history = useHistory<RoasState>(
    "roas",
    m.adSpend > 0 ? s : null,
    (v) => `${SYMBOLS[v.currency]}${v.adSpend} · ROAS ${calcRoas(v).roas.toFixed(2)}x`,
  );

  const maxBar = Math.max(m.revenue, m.adSpend, Math.abs(m.netProfit), 1);
  const roasScale = Math.max(m.roas, m.bepRoas, 1) * 1.15;

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-4">
        <Card
          actions={
            <>
              <Btn onClick={() => setS(sampleRoas)}>
                <Sparkles className="size-3.5" aria-hidden />
                {common.fillSample}
              </Btn>
              <Btn variant="ghost" onClick={() => setS(emptyRoas())}>
                {common.reset}
              </Btn>
            </>
          }
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label={ui.currency}>
              <select className={inputCls} value={s.currency} onChange={(e) => set("currency", e.target.value as RoasState["currency"])}>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="KRW">KRW (₩)</option>
                <option value="JPY">JPY (¥)</option>
              </select>
            </Field>
            <Field label={ui.adSpend}>
              <input className={inputCls} type="number" min="0" step="any" value={s.adSpend} onChange={(e) => set("adSpend", e.target.value)} />
            </Field>
            <Field label={ui.cpc}>
              <input className={inputCls} type="number" min="0" step="any" value={s.cpc} onChange={(e) => set("cpc", e.target.value)} />
            </Field>
            <Field label={ui.ctr}>
              <input className={inputCls} type="number" min="0" max="100" step="any" value={s.ctr} onChange={(e) => set("ctr", e.target.value)} />
            </Field>
            <Field label={ui.cvr}>
              <input className={inputCls} type="number" min="0" max="100" step="any" value={s.cvr} onChange={(e) => set("cvr", e.target.value)} />
            </Field>
            <Field label={ui.aov}>
              <input className={inputCls} type="number" min="0" step="any" value={s.aov} onChange={(e) => set("aov", e.target.value)} />
            </Field>
            <div className="sm:col-span-2">
              <Field label={ui.margin}>
                <input className={inputCls} type="number" min="1" max="100" step="any" value={s.margin} onChange={(e) => set("margin", e.target.value)} />
              </Field>
            </div>
          </div>
        </Card>

        <HistoryPanel items={history.items} labels={common} onLoad={(it) => setS(it.data)} onDelete={history.remove} onClear={history.clear} />
      </div>

      <div className="space-y-4">
        <Card
          title={ui.resultsTitle}
          actions={
            <ShareButton
              label={common.shareLink}
              copiedLabel={common.linkCopied}
              params={{
                cur: s.currency,
                spend: s.adSpend,
                cpc: s.cpc,
                ctr: s.ctr,
                cvr: s.cvr,
                aov: s.aov,
                margin: s.margin,
              }}
            />
          }
        >
          <div
            className={`mb-4 flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${
              m.profitable
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                : "bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300"
            }`}
          >
            {m.profitable ? <TrendingUp className="size-4" aria-hidden /> : <TrendingDown className="size-4" aria-hidden />}
            {m.profitable ? ui.profitable : ui.unprofitable}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <p className="text-[11px] text-slate-500">{ui.roas}</p>
              <p className="mt-0.5 text-xl font-bold text-brand-600 dark:text-brand-400">{m.roas.toFixed(2)}x</p>
              <p className="text-[11px] text-slate-400">{(m.roas * 100).toFixed(0)}%</p>
            </div>
            <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <p className="text-[11px] text-slate-500">{ui.bepRoas}</p>
              <p className="mt-0.5 text-xl font-bold text-slate-900 dark:text-white">{m.bepRoas.toFixed(2)}x</p>
              <p className="text-[11px] text-slate-400">{(m.bepRoas * 100).toFixed(0)}%</p>
            </div>
            <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <p className="text-[11px] text-slate-500">{ui.roi}</p>
              <p className={`mt-0.5 text-xl font-bold ${m.roi >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>
                {m.roi.toFixed(1)}%
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <p className="text-[11px] text-slate-500">{ui.cpa}</p>
              <p className="mt-0.5 text-xl font-bold text-slate-900 dark:text-white">{fmtMoney(m.cpa, s.currency)}</p>
            </div>
          </div>

          {/* ROAS vs BEP visual bar */}
          <div className="mt-5 space-y-2">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{ui.roasCompare}</p>
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-28 shrink-0 text-slate-500">{ui.roas}</span>
                <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full ${m.roas >= m.bepRoas ? "bg-emerald-500" : "bg-red-500"}`}
                    style={{ width: `${Math.min(100, (m.roas / roasScale) * 100)}%` }}
                  />
                </div>
                <span className="w-12 text-right font-mono font-semibold">{m.roas.toFixed(2)}x</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-28 shrink-0 text-slate-500">{ui.bepRoas}</span>
                <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-slate-400 dark:bg-slate-500"
                    style={{ width: `${Math.min(100, (m.bepRoas / roasScale) * 100)}%` }}
                  />
                </div>
                <span className="w-12 text-right font-mono font-semibold">{m.bepRoas.toFixed(2)}x</span>
              </div>
            </div>
          </div>

          {/* Financial bar chart */}
          <div className="mt-5 space-y-2">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{ui.chartTitle}</p>
            {[
              { label: ui.revenue, val: m.revenue, color: "bg-brand-600" },
              { label: ui.grossProfit, val: m.grossProfit, color: "bg-sky-500" },
              { label: ui.adSpend, val: m.adSpend, color: "bg-amber-500" },
              { label: ui.netProfit, val: m.netProfit, color: m.netProfit >= 0 ? "bg-emerald-500" : "bg-red-500" },
            ].map((row) => (
              <div key={row.label} className="flex items-center gap-2 text-xs">
                <span className="w-24 shrink-0 truncate text-slate-600 dark:text-slate-400">{row.label}</span>
                <div className="h-3.5 flex-1 overflow-hidden rounded bg-slate-100 dark:bg-slate-800">
                  <div className={`h-full rounded ${row.color}`} style={{ width: `${Math.min(100, (Math.abs(row.val) / maxBar) * 100)}%` }} />
                </div>
                <span className="w-24 shrink-0 text-right font-mono font-semibold">{fmtMoney(row.val, s.currency)}</span>
              </div>
            ))}
          </div>

          {/* Funnel summary */}
          <div className="mt-5 grid grid-cols-3 gap-2 rounded-lg bg-slate-50 p-3 text-center dark:bg-slate-900">
            <div>
              <p className="text-[11px] text-slate-500">{ui.impressions}</p>
              <p className="font-mono text-sm font-bold">{Math.round(m.impressions).toLocaleString("en-US")}</p>
            </div>
            <div>
              <p className="text-[11px] text-slate-500">{ui.clicks}</p>
              <p className="font-mono text-sm font-bold">{Math.round(m.clicks).toLocaleString("en-US")}</p>
            </div>
            <div>
              <p className="text-[11px] text-slate-500">{ui.conversions}</p>
              <p className="font-mono text-sm font-bold">{m.conversions.toFixed(1)}</p>
            </div>
          </div>
        </Card>
        {banner}
      </div>
    </div>
  );
}
