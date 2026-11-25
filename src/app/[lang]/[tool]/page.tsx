import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getToolUi } from "@/i18n/ui";
import { getToolGuide } from "@/i18n/guides";
import { buildMetadata } from "@/lib/seo";
import { getTool, tools, type ToolSlug } from "@/lib/tools";
import ToolPageShell from "@/components/ToolPageShell";
import ToolGuide from "@/components/ToolGuide";
import AffiliateBanner from "@/components/AffiliateBanner";
import SchemaTool from "@/components/tools/SchemaTool";
import SerpTool from "@/components/tools/SerpTool";
import UtmTool from "@/components/tools/UtmTool";
import LlmsTool from "@/components/tools/LlmsTool";
import RobotsTool from "@/components/tools/RobotsTool";
import OgTool from "@/components/tools/OgTool";
import KeywordTool from "@/components/tools/KeywordTool";
import RoasTool from "@/components/tools/RoasTool";

export function generateStaticParams() {
  return locales.flatMap((lang) => tools.map((t) => ({ lang, tool: t.slug })));
}

type P = { params: Promise<{ lang: string; tool: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, tool } = await params;
  const def = getTool(tool);
  if (!hasLocale(lang) || !def) return {};
  const text = (await getDictionary(lang)).tools[def.slug];
  return buildMetadata({ lang, path: `/${def.slug}`, title: text.title, description: text.desc });
}

export default async function ToolPage({ params }: P) {
  const { lang, tool } = await params;
  const def = getTool(tool);
  if (!hasLocale(lang) || !def) notFound();

  const [dict, ui, guide] = await Promise.all([
    getDictionary(lang),
    getToolUi(lang),
    getToolGuide(lang, def.slug),
  ]);
  const banner = <AffiliateBanner kind={def.affiliate} dict={dict} />;
  const base = { common: dict.common, lang: lang as Locale, banner };

  return (
    <ToolPageShell lang={lang} dict={dict} slug={def.slug} guide={<ToolGuide guide={guide} />}>
      {renderTool(def.slug, ui, base)}
    </ToolPageShell>
  );
}

function renderTool(
  slug: ToolSlug,
  ui: Awaited<ReturnType<typeof getToolUi>>,
  base: { common: Awaited<ReturnType<typeof getDictionary>>["common"]; lang: Locale; banner: React.ReactNode },
) {
  switch (slug) {
    case "schema-generator":
      return <SchemaTool ui={ui.schema} {...base} />;
    case "faq-schema-generator":
      return <SchemaTool ui={ui.schema} {...base} fixedType="faq" />;
    case "product-schema-generator":
      return <SchemaTool ui={ui.schema} {...base} fixedType="product" />;
    case "article-schema-generator":
      return <SchemaTool ui={ui.schema} {...base} fixedType="article" />;
    case "local-business-schema-generator":
      return <SchemaTool ui={ui.schema} {...base} fixedType="localbusiness" />;
    case "serp-preview":
      return <SerpTool ui={ui.serp} {...base} />;
    case "utm-builder":
      return <UtmTool ui={ui.utm} {...base} preset="generic" />;
    case "google-ads-utm-builder":
      return <UtmTool ui={ui.utm} {...base} preset="google-ads" />;
    case "meta-ads-utm-builder":
      return <UtmTool ui={ui.utm} {...base} preset="meta-ads" />;
    case "email-campaign-utm-builder":
      return <UtmTool ui={ui.utm} {...base} preset="email" />;
    case "llms-txt-generator":
      return <LlmsTool ui={ui.llms} {...base} />;
    case "robots-txt-generator":
      return <RobotsTool ui={ui.robots} {...base} />;
    case "og-preview":
      return <OgTool ui={ui.og} {...base} />;
    case "keyword-mixer":
      return <KeywordTool ui={ui.keyword} {...base} />;
    case "roas-calculator":
      return <RoasTool ui={ui.roas} {...base} />;
  }
}
