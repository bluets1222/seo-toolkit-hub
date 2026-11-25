"use client";

import { useEffect, useMemo, useState } from "react";
import { Image as ImageIcon, Sparkles } from "lucide-react";
import type { ToolProps } from "./types";
import { Btn, Card, CodeBlock, CopyButton, DownloadButton, Field, HistoryPanel, Segmented, inputCls, readQuery } from "./kit";
import { useHistory } from "@/hooks/useHistory";

type Platform = "x" | "linkedin" | "facebook" | "slack" | "kakao";

interface OgState {
  title: string;
  description: string;
  url: string;
  image: string;
  siteName: string;
  type: string;
  twitterCard: "summary_large_image" | "summary";
  twitterSite: string;
}

const emptyOg: OgState = {
  title: "",
  description: "",
  url: "",
  image: "",
  siteName: "",
  type: "website",
  twitterCard: "summary_large_image",
  twitterSite: "",
};

const sampleOg: OgState = {
  title: "Free All-in-One SEO Toolkit for Marketers & Webmasters",
  description: "Generate JSON-LD schema, preview SERP & Open Graph cards, build UTM links, and calculate ROAS — 100% in your browser.",
  url: "https://seo.beesvia.com/en/og-preview",
  image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
  siteName: "SEO Toolkit Hub",
  type: "website",
  twitterCard: "summary_large_image",
  twitterSite: "@beesvia",
};

const esc = (v: string) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function buildMetaTags(s: OgState): string {
  const tags: string[] = [];
  if (s.type) tags.push(`<meta property="og:type" content="${esc(s.type)}" />`);
  if (s.url) tags.push(`<meta property="og:url" content="${esc(s.url)}" />`);
  if (s.siteName) tags.push(`<meta property="og:site_name" content="${esc(s.siteName)}" />`);
  if (s.title) tags.push(`<meta property="og:title" content="${esc(s.title)}" />`);
  if (s.description) tags.push(`<meta property="og:description" content="${esc(s.description)}" />`);
  if (s.image) tags.push(`<meta property="og:image" content="${esc(s.image)}" />`);
  tags.push(`<meta name="twitter:card" content="${esc(s.twitterCard)}" />`);
  if (s.twitterSite) tags.push(`<meta name="twitter:site" content="${esc(s.twitterSite)}" />`);
  if (s.title) tags.push(`<meta name="twitter:title" content="${esc(s.title)}" />`);
  if (s.description) tags.push(`<meta name="twitter:description" content="${esc(s.description)}" />`);
  if (s.image) tags.push(`<meta name="twitter:image" content="${esc(s.image)}" />`);
  return tags.join("\n");
}

function getHost(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return "example.com";
  }
}

function OgThumb({
  src,
  show,
  noImage,
  onError,
  ratio = "aspect-[1.91/1]",
}: {
  src: string;
  show: boolean;
  noImage: string;
  onError: () => void;
  ratio?: string;
}) {
  if (show) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt="" onError={onError} className={`${ratio} w-full object-cover bg-slate-100`} />;
  }
  return (
    <div className={`${ratio} flex w-full flex-col items-center justify-center gap-1.5 bg-slate-100 p-4 text-center text-xs text-slate-400 dark:bg-slate-800`}>
      <ImageIcon className="size-6" aria-hidden />
      <span>{noImage}</span>
    </div>
  );
}

export default function OgTool({ ui, common, banner }: ToolProps<"og">) {
  const [s, setS] = useState<OgState>(emptyOg);
  const [platform, setPlatform] = useState<Platform>("x");
  const [imgErr, setImgErr] = useState(false);

  const set = <K extends keyof OgState>(k: K, v: OgState[K]) => {
    if (k === "image") setImgErr(false);
    setS((p) => ({ ...p, [k]: v }));
  };

  // Receive title/description/url from SERP preview pipeline
  useEffect(() => {
    const q = readQuery();
    if (!q.size) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setS((p) => ({
      ...p,
      title: q.get("title") ?? p.title,
      description: q.get("description") ?? p.description,
      url: q.get("url") ?? p.url,
    }));
  }, []);

  const code = useMemo(() => buildMetaTags(s), [s]);
  const history = useHistory<OgState>("og", s.title.trim() ? s : null, (v) => v.title);

  const title = s.title || "Your Open Graph Title";
  const desc = s.description || "Your Open Graph description appears here when shared on social networks and messengers.";
  const host = getHost(s.url);
  const showImg = !!s.image.trim() && !imgErr;
  const thumbProps = { src: s.image, show: showImg, noImage: ui.noImage, onError: () => setImgErr(true) };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-4">
        <Card
          actions={
            <>
              <Btn onClick={() => { setImgErr(false); setS(sampleOg); }}>
                <Sparkles className="size-3.5" aria-hidden />
                {common.fillSample}
              </Btn>
              <Btn variant="ghost" onClick={() => { setImgErr(false); setS(emptyOg); }}>
                {common.reset}
              </Btn>
            </>
          }
        >
          <div className="space-y-3">
            <Field label={`${ui.titleLabel} (${s.title.length} ${ui.chars})`} required>
              <input className={inputCls} value={s.title} onChange={(e) => set("title", e.target.value)} />
            </Field>
            <Field label={`${ui.descLabel} (${s.description.length} ${ui.chars})`}>
              <textarea className={inputCls} rows={3} value={s.description} onChange={(e) => set("description", e.target.value)} />
            </Field>
            <Field label={ui.urlLabel}>
              <input className={inputCls} inputMode="url" value={s.url} onChange={(e) => set("url", e.target.value)} placeholder="https://example.com/page" />
            </Field>
            <Field label={ui.imageLabel}>
              <input className={inputCls} inputMode="url" value={s.image} onChange={(e) => set("image", e.target.value)} placeholder="https://example.com/og-image.png" />
            </Field>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label={ui.siteNameLabel}>
                <input className={inputCls} value={s.siteName} onChange={(e) => set("siteName", e.target.value)} />
              </Field>
              <Field label={ui.typeLabel}>
                <select className={inputCls} value={s.type} onChange={(e) => set("type", e.target.value)}>
                  {["website", "article", "product", "profile"].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </Field>
              <Field label={ui.twitterCardLabel}>
                <select className={inputCls} value={s.twitterCard} onChange={(e) => set("twitterCard", e.target.value as OgState["twitterCard"])}>
                  <option value="summary_large_image">summary_large_image</option>
                  <option value="summary">summary</option>
                </select>
              </Field>
              <Field label={ui.twitterSiteLabel}>
                <input className={inputCls} value={s.twitterSite} onChange={(e) => set("twitterSite", e.target.value)} placeholder="@username" />
              </Field>
            </div>
          </div>
        </Card>

        <HistoryPanel items={history.items} labels={common} onLoad={(it) => { setImgErr(false); setS(it.data); }} onDelete={history.remove} onClear={history.clear} />
      </div>

      <div className="space-y-4">
        <Card title={ui.previewTitle}>
          <div className="mb-4 overflow-x-auto">
            <Segmented
              value={platform}
              onChange={setPlatform}
              options={(Object.keys(ui.platforms) as Platform[]).map((p) => ({ value: p, label: ui.platforms[p] }))}
            />
          </div>

          <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950">
            {platform === "x" && (
              <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
                <div className="relative">
                  <OgThumb {...thumbProps} />
                  <span className="absolute bottom-2 left-2 rounded bg-black/75 px-2 py-0.5 text-xs font-medium text-white line-clamp-1">
                    {title}
                  </span>
                </div>
                <p className="px-3 py-2 text-xs text-slate-500">From {host}</p>
              </div>
            )}

            {platform === "linkedin" && (
              <div className="mx-auto max-w-md overflow-hidden rounded-lg border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900">
                <OgThumb {...thumbProps} />
                <div className="bg-[#f3f2ef] px-3 py-2.5 dark:bg-slate-800">
                  <p className="line-clamp-2 text-sm font-semibold text-slate-900 dark:text-white">{title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{host}</p>
                </div>
              </div>
            )}

            {platform === "facebook" && (
              <div className="mx-auto max-w-md overflow-hidden border border-slate-300 bg-[#f0f2f5] dark:border-slate-700 dark:bg-slate-900">
                <OgThumb {...thumbProps} />
                <div className="px-3 py-2.5">
                  <p className="text-[11px] uppercase tracking-wide text-slate-500">{host}</p>
                  <p className="mt-0.5 line-clamp-1 text-sm font-bold text-slate-900 dark:text-white">{title}</p>
                  <p className="mt-0.5 line-clamp-1 text-xs text-slate-600 dark:text-slate-400">{desc}</p>
                </div>
              </div>
            )}

            {platform === "slack" && (
              <div className="mx-auto max-w-md border-l-4 border-slate-300 bg-white pl-3 py-1 dark:border-slate-600 dark:bg-slate-900">
                <p className="text-xs font-bold text-slate-700 dark:text-slate-200">{s.siteName || host}</p>
                <p className="mt-0.5 text-sm font-bold text-[#1264a3] dark:text-sky-400">{title}</p>
                <p className="mt-0.5 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">{desc}</p>
                <div className="mt-2 max-w-xs overflow-hidden rounded-md border border-slate-200 dark:border-slate-700">
                  <OgThumb {...thumbProps} />
                </div>
              </div>
            )}

            {platform === "kakao" && (
              <div className="mx-auto w-72 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
                <OgThumb {...thumbProps} ratio="aspect-[2/1]" />
                <div className="space-y-1 p-3">
                  <p className="line-clamp-2 text-sm font-semibold text-slate-900 dark:text-white">{title}</p>
                  <p className="line-clamp-2 text-xs text-slate-500">{desc}</p>
                  <p className="pt-1 text-[11px] text-slate-400">{s.siteName || host}</p>
                </div>
              </div>
            )}
          </div>
        </Card>

        <Card
          title={ui.codeTitle}
          actions={
            <>
              <CopyButton text={code} label={common.copy} copiedLabel={common.copied} />
              <DownloadButton filename="og-meta-tags.html" content={code + "\n"} mime="text/html" label={ui.downloadHtml} />
            </>
          }
        >
          <CodeBlock value={code} label={ui.codeTitle} />
        </Card>

        {banner}
      </div>
    </div>
  );
}
