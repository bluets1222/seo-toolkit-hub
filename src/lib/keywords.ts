export interface KeywordState {
  groups: [string, string, string, string];
  separator: string;
  lowercase: boolean;
  dedupe: boolean;
  broad: boolean;
  phrase: boolean;
  exact: boolean;
}

export const emptyKeywords = (): KeywordState => ({
  groups: ["", "", "", ""],
  separator: " ",
  lowercase: true,
  dedupe: true,
  broad: true,
  phrase: false,
  exact: false,
});

export const sampleKeywords: KeywordState = {
  groups: [
    "best\nfree\nonline",
    "seo\nschema\nutm",
    "generator\ntool\nbuilder",
    "for marketers\n2026",
  ],
  separator: " ",
  lowercase: true,
  dedupe: true,
  broad: true,
  phrase: true,
  exact: true,
};

export const MAX_KEYWORDS = 5000;

export function mixKeywords(s: KeywordState): { list: string[]; truncated: boolean } {
  const lists = s.groups
    .map((g) => g.split("\n").map((x) => x.trim()).filter(Boolean))
    .filter((arr) => arr.length > 0);
  if (lists.length === 0) return { list: [], truncated: false };

  let acc: string[] = [""];
  let truncated = false;

  for (const group of lists) {
    const next: string[] = [];
    for (const prefix of acc) {
      for (const word of group) {
        if (next.length >= MAX_KEYWORDS) {
          truncated = true;
          break;
        }
        next.push(prefix ? `${prefix}${s.separator}${word}` : word);
      }
      if (truncated) break;
    }
    acc = next;
  }

  let base = acc.map((k) => (s.lowercase ? k.toLowerCase() : k));
  if (s.dedupe) base = Array.from(new Set(base));

  const out: string[] = [];
  const types: ("broad" | "phrase" | "exact")[] = [];
  if (s.broad) types.push("broad");
  if (s.phrase) types.push("phrase");
  if (s.exact) types.push("exact");
  if (types.length === 0) types.push("broad");

  for (const kw of base) {
    for (const t of types) {
      if (out.length >= MAX_KEYWORDS) {
        truncated = true;
        break;
      }
      if (t === "broad") out.push(kw);
      else if (t === "phrase") out.push(`"${kw}"`);
      else out.push(`[${kw}]`);
    }
    if (truncated) break;
  }

  return { list: out, truncated };
}
