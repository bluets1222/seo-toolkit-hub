"use client";

import { useEffect, useRef } from "react";

export type AdVariant = "leaderboard" | "in-article" | "sidebar";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

const CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
const IS_PROD = process.env.NODE_ENV === "production";

// NEXT_PUBLIC_* variables must be referenced statically to be inlined at build time.
const SLOT_IDS: Record<AdVariant, string | undefined> = {
  leaderboard: process.env.NEXT_PUBLIC_ADSENSE_SLOT_LEADERBOARD,
  "in-article": process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_ARTICLE,
  sidebar: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR,
};

/** Fixed min-height containers reserve space to prevent layout shift (CLS). */
const BOX: Record<AdVariant, string> = {
  leaderboard: "min-h-[100px] w-full",
  "in-article": "min-h-[280px] w-full",
  sidebar: "min-h-[600px] w-[300px]",
};

const SIZE_LABEL: Record<AdVariant, string> = {
  leaderboard: "728×90 / 320×100",
  "in-article": "Responsive in-article",
  sidebar: "300×600",
};

export default function AdSlot({ variant, label }: { variant: AdVariant; label: string }) {
  const slot = SLOT_IDS[variant];
  const live = IS_PROD && !!CLIENT_ID && !!slot;
  const pushed = useRef(false);

  useEffect(() => {
    if (!live || pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* ad blocker or script not ready */
    }
  }, [live]);

  // In production without configured slot IDs (e.g. during AdSense review),
  // render nothing so no empty placeholder boxes appear.
  if (!live && IS_PROD) return null;

  return (
    <aside
      aria-label={label}
      className={`${BOX[variant]} mx-auto flex shrink-0 flex-col items-center justify-center overflow-hidden`}
    >
      {live ? (
        <>
          <span className="mb-1 text-[10px] uppercase tracking-wider text-slate-400">{label}</span>
          <ins
            className="adsbygoogle block w-full"
            style={{ display: "block" }}
            data-ad-client={CLIENT_ID}
            data-ad-slot={slot}
            data-ad-format={variant === "sidebar" ? "vertical" : "auto"}
            data-full-width-responsive="true"
          />
        </>
      ) : !IS_PROD ? (
        <div className="flex h-full min-h-[inherit] w-full flex-1 flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 text-xs text-slate-400 dark:border-slate-700 dark:bg-slate-900/50">
          <span className="font-medium">{label}</span>
          <span>
            {variant} · {SIZE_LABEL[variant]}
          </span>
        </div>
      ) : null}
    </aside>
  );
}
