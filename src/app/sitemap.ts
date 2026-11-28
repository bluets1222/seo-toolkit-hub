import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { localizedUrl } from "@/lib/seo";
import { tools } from "@/lib/tools";

/** Fixed ISO date string keeps sitemap prerendering deterministic under cacheComponents. */
const LAST_MODIFIED = process.env.NEXT_PUBLIC_BUILD_DATE ?? "2026-11-28";

/**
 * Every locale × every path, with hreflang alternates and <lastmod>.
 * Tool pages are included as soon as `ready: true` in src/lib/tools.ts.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" as const },
    ...tools.filter((t) => t.ready).map((t) => ({
      path: `/${t.slug}`,
      priority: t.slug === t.parent ? 0.9 : 0.8,
      changeFrequency: "monthly" as const,
    })),
    ...["about", "contact", "privacy", "terms"].map((p) => ({
      path: `/${p}`,
      priority: 0.3,
      changeFrequency: "yearly" as const,
    })),
  ];

  return paths.flatMap(({ path, priority, changeFrequency }) =>
    locales.map((lang) => ({
      url: localizedUrl(lang, path),
      lastModified: LAST_MODIFIED,
      changeFrequency,
      priority,
      alternates: {
        languages: Object.fromEntries([
          ...locales.map((l) => [l, localizedUrl(l, path)]),
          ["x-default", localizedUrl("en", path)],
        ]),
      },
    })),
  );
}
