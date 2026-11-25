export type UtmPreset = "generic" | "google-ads" | "meta-ads" | "email";

export interface PlatformOption {
  id: string;
  label: string;
  source: string;
  medium: string;
  term?: string;
  content?: string;
  campaign?: string;
  id_?: string;
}

export const PLATFORMS: Record<Exclude<UtmPreset, "generic">, PlatformOption[]> = {
  "google-ads": [
    { id: "g-search", label: "Google Search", source: "google", medium: "cpc", term: "{keyword}", content: "{creative}", id_: "{campaignid}" },
    { id: "g-display", label: "Google Display", source: "google", medium: "display", content: "{creative}", id_: "{campaignid}" },
    { id: "g-youtube", label: "YouTube", source: "youtube", medium: "video", content: "{creative}", id_: "{campaignid}" },
    { id: "g-shopping", label: "Google Shopping", source: "google", medium: "shopping", id_: "{campaignid}" },
  ],
  "meta-ads": [
    { id: "m-fb", label: "Facebook Ads", source: "facebook", medium: "paid_social", campaign: "{{campaign.name}}", content: "{{ad.name}}", id_: "{{campaign.id}}" },
    { id: "m-ig", label: "Instagram Ads", source: "instagram", medium: "paid_social", campaign: "{{campaign.name}}", content: "{{ad.name}}", id_: "{{campaign.id}}" },
    { id: "m-msg", label: "Messenger", source: "messenger", medium: "paid_social", campaign: "{{campaign.name}}", content: "{{ad.name}}", id_: "{{campaign.id}}" },
  ],
  email: [
    { id: "e-news", label: "Newsletter", source: "newsletter", medium: "email" },
    { id: "e-mailchimp", label: "Mailchimp", source: "mailchimp", medium: "email" },
    { id: "e-klaviyo", label: "Klaviyo", source: "klaviyo", medium: "email" },
    { id: "e-hubspot", label: "HubSpot", source: "hubspot", medium: "email" },
    { id: "e-auto", label: "Automation / Drip", source: "automation", medium: "email" },
  ],
};

export const ALL_PLATFORMS: PlatformOption[] = [
  { id: "custom", label: "Custom", source: "", medium: "" },
  ...Object.values(PLATFORMS).flat(),
];

export interface UtmValues {
  source: string;
  medium: string;
  campaign: string;
  term: string;
  content: string;
  id: string;
}

export function normalizeValue(v: string, on: boolean) {
  const t = v.trim();
  return on ? t.toLowerCase().replace(/\s+/g, "_") : t;
}

/** Encode but keep ValueTrack / dynamic-parameter braces readable ({keyword}, {{ad.name}}). */
function enc(v: string) {
  return encodeURIComponent(v).replace(/%7B/gi, "{").replace(/%7D/gi, "}");
}

export function isHttpUrl(v: string) {
  try {
    const u = new URL(v.trim());
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

export function buildTaggedUrl(base: string, v: UtmValues, normalize: boolean): string {
  const u = new URL(base.trim());
  const hash = u.hash;
  u.hash = "";
  const keep: string[] = [];
  u.searchParams.forEach((val, key) => {
    if (!key.startsWith("utm_")) keep.push(`${enc(key)}=${enc(val)}`);
  });
  const pairs: [string, string][] = [
    ["utm_source", v.source],
    ["utm_medium", v.medium],
    ["utm_campaign", v.campaign],
    ["utm_id", v.id],
    ["utm_term", v.term],
    ["utm_content", v.content],
  ];
  for (const [k, val] of pairs) {
    const n = normalizeValue(val, normalize);
    if (n) keep.push(`${k}=${enc(n)}`);
  }
  const path = u.origin + u.pathname;
  return `${path}${keep.length ? `?${keep.join("&")}` : ""}${hash}`;
}

export function csvEscape(v: string) {
  return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
}
