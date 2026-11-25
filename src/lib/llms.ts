export interface LlmsSection {
  name: string;
  links: string;
  optional: boolean;
}

export interface LlmsState {
  name: string;
  summary: string;
  details: string;
  sections: LlmsSection[];
  full: string;
}

export const emptyLlms = (): LlmsState => ({
  name: "",
  summary: "",
  details: "",
  sections: [{ name: "Docs", links: "", optional: false }],
  full: "",
});

export const sampleLlms: LlmsState = {
  name: "SEO Toolkit Hub",
  summary: "Free browser-based SEO tools: schema generator, SERP preview, UTM builder, llms.txt and robots.txt generators.",
  details: "All tools run 100% client-side. Pages are available in English, Korean, Japanese and Spanish.",
  sections: [
    {
      name: "Tools",
      optional: false,
      links: [
        "Schema Generator | https://seo.beesvia.com/en/schema-generator | Generate and validate JSON-LD structured data",
        "SERP Preview | https://seo.beesvia.com/en/serp-preview | Preview Google titles and descriptions by pixel width",
        "UTM Builder | https://seo.beesvia.com/en/utm-builder | Build campaign links in bulk and export CSV",
      ].join("\n"),
    },
    {
      name: "Optional",
      optional: true,
      links: "About | https://seo.beesvia.com/en/about | About the project",
    },
  ],
  full: "",
};

export interface ParsedLink {
  title: string;
  url: string;
  desc: string;
}

export function parseLinks(text: string): ParsedLink[] {
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const [title = "", url = "", ...rest] = l.split("|").map((p) => p.trim());
      return { title, url, desc: rest.join(" | ") };
    })
    .filter((l) => l.title && l.url);
}

export function generateLlms(s: LlmsState, kind: "llms" | "full"): string {
  const out: string[] = [];
  out.push(`# ${s.name.trim() || "Project Name"}`);
  if (s.summary.trim()) out.push(`\n> ${s.summary.trim().replace(/\n+/g, " ")}`);
  if (s.details.trim()) out.push(`\n${s.details.trim()}`);

  for (const sec of s.sections) {
    const links = parseLinks(sec.links);
    const name = sec.optional ? "Optional" : sec.name.trim();
    if (!name && links.length === 0) continue;
    out.push(`\n## ${name || "Section"}\n`);
    if (kind === "llms") {
      for (const l of links) out.push(`- [${l.title}](${l.url})${l.desc ? `: ${l.desc}` : ""}`);
    } else {
      for (const l of links) {
        out.push(`### ${l.title}\n\nSource: ${l.url}\n${l.desc ? `\n${l.desc}\n` : ""}`);
      }
    }
  }
  if (kind === "full" && s.full.trim()) out.push(`\n---\n\n${s.full.trim()}`);
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

export interface LlmsIssue {
  level: "error" | "warning";
  code: "empty" | "noH1" | "multiH1" | "noSummary" | "badHeading" | "badLink" | "badUrl" | "emptySection" | "noSections";
  n?: number;
  url?: string;
  name?: string;
}

export function validateLlms(text: string): { issues: LlmsIssue[]; lines: number; links: number; sections: number } {
  const issues: LlmsIssue[] = [];
  const lines = text.split(/\r?\n/);
  if (!text.trim()) return { issues: [{ level: "error", code: "empty" }], lines: 0, links: 0, sections: 0 };

  const firstIdx = lines.findIndex((l) => l.trim() !== "");
  if (!/^# \S/.test(lines[firstIdx])) issues.push({ level: "error", code: "noH1", n: firstIdx + 1 });

  let inCode = false;
  let h1 = 0;
  let sections = 0;
  let links = 0;
  let current: { name: string; count: number } | null = null;
  const closeSection = () => {
    if (current && current.count === 0) issues.push({ level: "warning", code: "emptySection", name: current.name });
  };

  lines.forEach((raw, i) => {
    const l = raw.trimEnd();
    if (l.startsWith("```")) {
      inCode = !inCode;
      return;
    }
    if (inCode) return;
    if (/^# /.test(l)) {
      h1++;
      if (h1 > 1) issues.push({ level: "error", code: "multiH1", n: i + 1 });
    } else if (/^## /.test(l)) {
      closeSection();
      sections++;
      current = { name: l.replace(/^##\s+/, ""), count: 0 };
    } else if (/^#{3,} /.test(l)) {
      issues.push({ level: "warning", code: "badHeading", n: i + 1 });
    } else if (/^\s*[-*] /.test(l)) {
      const m = l.match(/^\s*[-*] \[([^\]]+)\]\(([^)\s]+)\)(?::\s*.*)?$/);
      if (!m) {
        issues.push({ level: "warning", code: "badLink", n: i + 1 });
      } else {
        links++;
        if (current) current.count++;
        try {
          const u = new URL(m[2]);
          if (u.protocol !== "http:" && u.protocol !== "https:") throw new Error();
        } catch {
          issues.push({ level: "error", code: "badUrl", n: i + 1, url: m[2] });
        }
      }
    }
  });
  closeSection();

  const next = lines.slice(firstIdx + 1).find((l) => l.trim() !== "");
  if (!next || !next.trim().startsWith(">")) issues.push({ level: "warning", code: "noSummary" });
  if (sections === 0) issues.push({ level: "error", code: "noSections" });

  return { issues, lines: lines.length, links, sections };
}
