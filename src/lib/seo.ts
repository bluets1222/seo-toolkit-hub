import type { Metadata } from "next";
import { locales, ogLocales, type Locale } from "@/i18n/config";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://seo.beesvia.com").replace(/\/$/, "");
export const SITE_NAME = "SEO Toolkit Hub";

/** Build an absolute localized URL. `path` is like "" or "/serp-preview". */
export function localizedUrl(lang: Locale, path = ""): string {
  return `${SITE_URL}/${lang}${path}`;
}

export function buildMetadata(opts: {
  lang: Locale;
  path?: string;
  title: string;
  description: string;
  /** use the exact title without the site-name suffix */
  absoluteTitle?: boolean;
}): Metadata {
  const { lang, path = "", title, description, absoluteTitle } = opts;
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = localizedUrl(l, path);
  languages["x-default"] = localizedUrl("en", path);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: localizedUrl(lang, path), languages },
    openGraph: {
      type: "website",
      title,
      description,
      url: localizedUrl(lang, path),
      siteName: SITE_NAME,
      locale: ogLocales[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocales[l]),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function websiteJsonLd(lang: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: localizedUrl(lang),
    description,
    inLanguage: lang,
    publisher: { "@type": "Organization", name: "Beesvia", url: "https://beesvia.com" },
  };
}

export function softwareApplicationJsonLd(opts: {
  lang: Locale;
  path: string;
  name: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: opts.name,
    description: opts.description,
    url: localizedUrl(opts.lang, opts.path),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any (Web browser)",
    inLanguage: opts.lang,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}
