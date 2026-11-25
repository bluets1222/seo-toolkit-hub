"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Bot, Sparkles } from "lucide-react";
import type { ToolProps } from "./types";
import { Btn, Card, CodeBlock, CopyButton, DownloadButton, Field, HistoryPanel, Segmented, inputCls } from "./kit";
import { useHistory } from "@/hooks/useHistory";
import { BOTS, emptyRobots, generateRobotsTxt, generateXmlSitemap, sampleRobots, type RobotsState } from "@/lib/robots";

export default function RobotsTool({ ui, common, lang, banner }: ToolProps<"robots">) {
  const [tab, setTab] = useState<"robots" | "sitemap">("robots");
  const [s, setS] = useState<RobotsState>(emptyRobots);

  const robotsOutput = useMemo(() => generateRobotsTxt(s), [s]);
  const sitemapOutput = useMemo(() => generateXmlSitemap(s), [s]);
  const output = tab === "robots" ? robotsOutput : sitemapOutput;

  const isDirty = s.sitemapUrl.trim() !== "" || s.sitemapUrls.trim() !== "" || Object.values(s.bots).some((v, i) => v !== BOTS[i].defaultAllow);
  const history = useHistory<RobotsState>("robots", isDirty ? s : null, (v) => v.sitemapUrl || v.sitemapUrls.split("\n")[0] || "robots.txt");

  const toggleBot = (id: string, allow: boolean) =>
    setS((p) => ({ ...p, bots: { ...p.bots, [id]: allow } }));

  const searchBots = BOTS.filter((b) => b.group === "search");
  const aiBots = BOTS.filter((b) => b.group === "ai");

  return (
    <div className="space-y-4">
      <Segmented
        value={tab}
        onChange={setTab}
        options={[
          { value: "robots", label: ui.tabRobots },
          { value: "sitemap", label: ui.tabSitemap },
        ]}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-4">
          <Card
            actions={
              <>
                <Btn onClick={() => setS(sampleRobots)}>
                  <Sparkles className="size-3.5" aria-hidden />
                  {common.fillSample}
                </Btn>
                <Btn variant="ghost" onClick={() => setS(emptyRobots())}>
                  {common.reset}
                </Btn>
              </>
            }
          >
            {tab === "robots" ? (
              <div className="space-y-4">
                <div>
                  <p className="mb-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">{ui.defaultRule}</p>
                  <Segmented
                    value={s.defaultAllow ? "allow" : "block"}
                    onChange={(v) => setS({ ...s, defaultAllow: v === "allow" })}
                    options={[
                      { value: "allow", label: ui.allowAll },
                      { value: "block", label: ui.disallowAll },
                    ]}
                  />
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{ui.botsTitle}</p>
                  {[
                    { title: ui.searchBots, list: searchBots },
                    { title: ui.aiBots, list: aiBots },
                  ].map((grp) => (
                    <div key={grp.title} className="space-y-1.5">
                      <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">{grp.title}</p>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {grp.list.map((b) => {
                          const allowed = s.bots[b.id] ?? b.defaultAllow;
                          return (
                            <label
                              key={b.id}
                              className="flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-slate-200 px-2.5 py-2 text-xs dark:border-slate-800"
                            >
                              <span className="min-w-0">
                                <span className="block truncate font-semibold text-slate-800 dark:text-slate-100">{b.name}</span>
                                <span className="block truncate text-[11px] text-slate-500">{b.desc}</span>
                              </span>
                              <span className="flex items-center gap-1.5">
                                <input
                                  type="checkbox"
                                  checked={allowed}
                                  onChange={(e) => toggleBot(b.id, e.target.checked)}
                                />
                                <span className={allowed ? "font-medium text-emerald-600 dark:text-emerald-400" : "font-medium text-red-600 dark:text-red-400"}>
                                  {allowed ? ui.allow : ui.block}
                                </span>
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={ui.disallowPaths}>
                    <textarea className={`${inputCls} font-mono text-xs`} rows={3} value={s.disallow} onChange={(e) => setS({ ...s, disallow: e.target.value })} />
                  </Field>
                  <Field label={ui.allowPaths}>
                    <textarea className={`${inputCls} font-mono text-xs`} rows={3} value={s.allow} onChange={(e) => setS({ ...s, allow: e.target.value })} />
                  </Field>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={ui.sitemapUrl}>
                    <input className={inputCls} inputMode="url" value={s.sitemapUrl} onChange={(e) => setS({ ...s, sitemapUrl: e.target.value })} placeholder="https://example.com/sitemap.xml" />
                  </Field>
                  <Field label={ui.crawlDelay}>
                    <input className={inputCls} type="number" min="0" value={s.crawlDelay} onChange={(e) => setS({ ...s, crawlDelay: e.target.value })} placeholder="0" />
                  </Field>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <Field label={ui.sitemapUrls}>
                  <textarea
                    className={`${inputCls} font-mono text-xs`}
                    rows={8}
                    value={s.sitemapUrls}
                    onChange={(e) => setS({ ...s, sitemapUrls: e.target.value })}
                    placeholder={"https://example.com/\nhttps://example.com/about\nhttps://example.com/blog"}
                  />
                </Field>
                <div className="grid gap-3 sm:grid-cols-3">
                  <Field label={ui.changefreq}>
                    <select className={inputCls} value={s.changefreq} onChange={(e) => setS({ ...s, changefreq: e.target.value })}>
                      {["always", "hourly", "daily", "weekly", "monthly", "yearly", "never"].map((v) => (
                        <option key={v} value={v}>{v}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label={ui.priority}>
                    <select className={inputCls} value={s.priority} onChange={(e) => setS({ ...s, priority: e.target.value })}>
                      {["1.0", "0.9", "0.8", "0.7", "0.6", "0.5", "0.3", "0.1"].map((v) => (
                        <option key={v} value={v}>{v}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label={ui.lastmod}>
                    <input className={inputCls} type="date" value={s.lastmod} onChange={(e) => setS({ ...s, lastmod: e.target.value })} />
                  </Field>
                </div>
              </div>
            )}
          </Card>

          <HistoryPanel items={history.items} labels={common} onLoad={(it) => setS(it.data)} onDelete={history.remove} onClear={history.clear} />
        </div>

        <div className="space-y-4">
          <Card
            title={ui.outputTitle}
            actions={
              <>
                <CopyButton text={output} label={common.copy} copiedLabel={common.copied} />
                <DownloadButton
                  filename={tab === "robots" ? "robots.txt" : "sitemap.xml"}
                  content={output}
                  mime={tab === "robots" ? "text/plain" : "application/xml"}
                  label={tab === "robots" ? ui.downloadRobots : ui.downloadSitemap}
                />
              </>
            }
          >
            <CodeBlock value={output} label={ui.outputTitle} />
            <div className="mt-4">
              <Link
                href={`/${lang}/llms-txt-generator`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white hover:bg-brand-700"
              >
                <Bot className="size-4" aria-hidden />
                {ui.toLlms}
              </Link>
            </div>
          </Card>
          {banner}
        </div>
      </div>
    </div>
  );
}
