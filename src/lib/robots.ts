export interface BotRule {
  id: string;
  name: string;
  group: "search" | "ai";
  desc: string;
  defaultAllow: boolean;
}

export const BOTS: BotRule[] = [
  { id: "Googlebot", name: "Googlebot", group: "search", desc: "Google Search", defaultAllow: true },
  { id: "Bingbot", name: "Bingbot", group: "search", desc: "Microsoft Bing", defaultAllow: true },
  { id: "Yeti", name: "Yeti", group: "search", desc: "Naver Search", defaultAllow: true },
  { id: "YandexBot", name: "YandexBot", group: "search", desc: "Yandex", defaultAllow: true },
  { id: "GPTBot", name: "GPTBot", group: "ai", desc: "OpenAI Training", defaultAllow: true },
  { id: "OAI-SearchBot", name: "OAI-SearchBot", group: "ai", desc: "ChatGPT Search", defaultAllow: true },
  { id: "ClaudeBot", name: "ClaudeBot", group: "ai", desc: "Anthropic Claude", defaultAllow: true },
  { id: "PerplexityBot", name: "PerplexityBot", group: "ai", desc: "Perplexity AI", defaultAllow: true },
  { id: "Google-Extended", name: "Google-Extended", group: "ai", desc: "Gemini Training", defaultAllow: true },
  { id: "CCBot", name: "CCBot", group: "ai", desc: "Common Crawl", defaultAllow: false },
];

export interface RobotsState {
  defaultAllow: boolean;
  bots: Record<string, boolean>;
  disallow: string;
  allow: string;
  sitemapUrl: string;
  crawlDelay: string;
  sitemapUrls: string;
  changefreq: string;
  priority: string;
  lastmod: string;
}

export const emptyRobots = (): RobotsState => ({
  defaultAllow: true,
  bots: Object.fromEntries(BOTS.map((b) => [b.id, b.defaultAllow])),
  disallow: "/admin/\n/private/",
  allow: "/",
  sitemapUrl: "",
  crawlDelay: "",
  sitemapUrls: "",
  changefreq: "weekly",
  priority: "0.8",
  lastmod: "2026-01-01",
});

export const sampleRobots: RobotsState = {
  defaultAllow: true,
  bots: {
    Googlebot: true,
    Bingbot: true,
    Yeti: true,
    YandexBot: true,
    GPTBot: false,
    "OAI-SearchBot": true,
    ClaudeBot: false,
    PerplexityBot: true,
    "Google-Extended": false,
    CCBot: false,
  },
  disallow: "/admin/\n/api/private/\n/checkout/",
  allow: "/",
  sitemapUrl: "https://seo.beesvia.com/sitemap.xml",
  crawlDelay: "",
  sitemapUrls: [
    "https://seo.beesvia.com/en",
    "https://seo.beesvia.com/en/schema-generator",
    "https://seo.beesvia.com/en/serp-preview",
    "https://seo.beesvia.com/en/utm-builder",
  ].join("\n"),
  changefreq: "weekly",
  priority: "0.8",
  lastmod: "2026-01-15",
};

export function generateRobotsTxt(s: RobotsState): string {
  const lines: string[] = [];
  lines.push("User-agent: *");
  const allows = s.allow.split("\n").map((l) => l.trim()).filter(Boolean);
  const disallows = s.disallow.split("\n").map((l) => l.trim()).filter(Boolean);

  if (!s.defaultAllow) {
    lines.push("Disallow: /");
  } else {
    if (allows.length) allows.forEach((p) => lines.push(`Allow: ${p}`));
    else lines.push("Allow: /");
    disallows.forEach((p) => lines.push(`Disallow: ${p}`));
  }
  const delay = Number(s.crawlDelay);
  if (s.crawlDelay.trim() && !Number.isNaN(delay) && delay > 0) {
    lines.push(`Crawl-delay: ${delay}`);
  }

  // Emit explicit blocks for bots whose setting differs from the wildcard default
  for (const bot of BOTS) {
    const allowed = s.bots[bot.id] ?? bot.defaultAllow;
    if (allowed !== s.defaultAllow) {
      lines.push("");
      lines.push(`User-agent: ${bot.id}`);
      lines.push(allowed ? "Allow: /" : "Disallow: /");
    }
  }

  if (s.sitemapUrl.trim()) {
    lines.push("");
    lines.push(`Sitemap: ${s.sitemapUrl.trim()}`);
  }
  return lines.join("\n") + "\n";
}

function xmlEsc(v: string) {
  return v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

export function generateXmlSitemap(s: RobotsState): string {
  const urls = s.sitemapUrls
    .split("\n")
    .map((u) => u.trim())
    .filter((u) => /^https?:\/\//i.test(u));
  const list = urls.length ? urls : ["https://example.com/"];
  const entries = list.map((u) => {
    const parts = [`    <loc>${xmlEsc(u)}</loc>`];
    if (s.lastmod.trim()) parts.push(`    <lastmod>${xmlEsc(s.lastmod.trim())}</lastmod>`);
    if (s.changefreq) parts.push(`    <changefreq>${xmlEsc(s.changefreq)}</changefreq>`);
    if (s.priority) parts.push(`    <priority>${xmlEsc(s.priority)}</priority>`);
    return `  <url>\n${parts.join("\n")}\n  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>\n`;
}
