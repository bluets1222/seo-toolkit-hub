export type AffiliateKind = "seo" | "hosting" | "marketing";

export type ToolIcon =
  | "braces"
  | "search"
  | "link"
  | "bot"
  | "file-cog"
  | "share"
  | "shuffle"
  | "calculator";

export type ToolSlug =
  | "schema-generator"
  | "faq-schema-generator"
  | "product-schema-generator"
  | "article-schema-generator"
  | "local-business-schema-generator"
  | "serp-preview"
  | "utm-builder"
  | "google-ads-utm-builder"
  | "meta-ads-utm-builder"
  | "email-campaign-utm-builder"
  | "llms-txt-generator"
  | "robots-txt-generator"
  | "og-preview"
  | "keyword-mixer"
  | "roas-calculator";

export interface ToolDef {
  slug: ToolSlug;
  /** slug of the parent (main) tool. A main tool points to itself. */
  parent: ToolSlug;
  icon: ToolIcon;
  affiliate: AffiliateKind;
  /** Set true once the tool page is implemented (controls sitemap inclusion). */
  ready: boolean;
}

export const tools: ToolDef[] = [
  { slug: "serp-preview", parent: "serp-preview", icon: "search", affiliate: "seo", ready: true },
  { slug: "og-preview", parent: "og-preview", icon: "share", affiliate: "seo", ready: true },
  { slug: "utm-builder", parent: "utm-builder", icon: "link", affiliate: "marketing", ready: true },
  { slug: "google-ads-utm-builder", parent: "utm-builder", icon: "link", affiliate: "marketing", ready: true },
  { slug: "meta-ads-utm-builder", parent: "utm-builder", icon: "link", affiliate: "marketing", ready: true },
  { slug: "email-campaign-utm-builder", parent: "utm-builder", icon: "link", affiliate: "marketing", ready: true },
  { slug: "roas-calculator", parent: "roas-calculator", icon: "calculator", affiliate: "marketing", ready: true },
  { slug: "llms-txt-generator", parent: "llms-txt-generator", icon: "bot", affiliate: "hosting", ready: true },
  { slug: "keyword-mixer", parent: "keyword-mixer", icon: "shuffle", affiliate: "seo", ready: true },
  { slug: "schema-generator", parent: "schema-generator", icon: "braces", affiliate: "hosting", ready: true },
  { slug: "faq-schema-generator", parent: "schema-generator", icon: "braces", affiliate: "hosting", ready: true },
  { slug: "product-schema-generator", parent: "schema-generator", icon: "braces", affiliate: "hosting", ready: true },
  { slug: "article-schema-generator", parent: "schema-generator", icon: "braces", affiliate: "hosting", ready: true },
  { slug: "local-business-schema-generator", parent: "schema-generator", icon: "braces", affiliate: "hosting", ready: true },
  { slug: "robots-txt-generator", parent: "robots-txt-generator", icon: "file-cog", affiliate: "hosting", ready: true },
];

export const mainTools = tools.filter((t) => t.slug === t.parent);

export function getTool(slug: string): ToolDef | undefined {
  return tools.find((t) => t.slug === slug);
}

export function getVariants(parent: ToolSlug): ToolDef[] {
  return tools.filter((t) => t.parent === parent && t.slug !== parent);
}
