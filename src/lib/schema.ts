export type SchemaType = "faq" | "product" | "article" | "localbusiness";

export interface FieldSpec {
  key: string;
  kind: "text" | "textarea" | "url" | "date" | "number" | "select";
  required?: boolean;
  recommended?: boolean;
  options?: string[];
  placeholder?: string;
}

export const fieldSpecs: Record<Exclude<SchemaType, "faq">, FieldSpec[]> = {
  product: [
    { key: "name", kind: "text", required: true, placeholder: "Acme Running Shoes" },
    { key: "description", kind: "textarea", recommended: true },
    { key: "image", kind: "url", recommended: true, placeholder: "https://example.com/shoes.jpg" },
    { key: "brand", kind: "text", recommended: true },
    { key: "sku", kind: "text" },
    { key: "url", kind: "url" },
    { key: "price", kind: "number", required: true },
    { key: "priceCurrency", kind: "select", required: true, options: ["USD", "EUR", "GBP", "KRW", "JPY", "CAD", "AUD"] },
    { key: "availability", kind: "select", options: ["InStock", "OutOfStock", "PreOrder", "Discontinued"] },
    { key: "ratingValue", kind: "number" },
    { key: "reviewCount", kind: "number" },
  ],
  article: [
    { key: "articleType", kind: "select", options: ["Article", "BlogPosting", "NewsArticle"] },
    { key: "headline", kind: "text", required: true },
    { key: "description", kind: "textarea", recommended: true },
    { key: "image", kind: "url", required: true },
    { key: "authorName", kind: "text", required: true },
    { key: "authorUrl", kind: "url" },
    { key: "publisherName", kind: "text", recommended: true },
    { key: "publisherLogo", kind: "url" },
    { key: "datePublished", kind: "date", required: true },
    { key: "dateModified", kind: "date", recommended: true },
    { key: "url", kind: "url" },
  ],
  localbusiness: [
    { key: "businessType", kind: "select", options: ["LocalBusiness", "Restaurant", "Store", "Dentist", "Hotel", "AutoRepair", "BeautySalon", "ProfessionalService"] },
    { key: "name", kind: "text", required: true },
    { key: "image", kind: "url", recommended: true },
    { key: "url", kind: "url" },
    { key: "telephone", kind: "text", recommended: true },
    { key: "priceRange", kind: "text", placeholder: "$$" },
    { key: "streetAddress", kind: "text", required: true },
    { key: "addressLocality", kind: "text", required: true },
    { key: "addressRegion", kind: "text" },
    { key: "postalCode", kind: "text" },
    { key: "addressCountry", kind: "text", recommended: true, placeholder: "US" },
    { key: "latitude", kind: "number" },
    { key: "longitude", kind: "number" },
    { key: "openingHours", kind: "text" },
  ],
};

export interface FaqItem {
  q: string;
  a: string;
}
export type Values = Record<string, string>;

export interface SchemaState {
  faq: FaqItem[];
  product: Values;
  article: Values;
  localbusiness: Values;
}

export const emptyState = (): SchemaState => ({
  faq: [{ q: "", a: "" }],
  product: { priceCurrency: "USD", availability: "InStock" },
  article: { articleType: "Article" },
  localbusiness: { businessType: "LocalBusiness" },
});

export const sampleState: SchemaState = {
  faq: [
    { q: "What is JSON-LD?", a: "JSON-LD is a JSON-based format that lets search engines understand the structured data on your page." },
    { q: "Does FAQ schema improve rankings?", a: "It does not directly boost rankings, but it can make your result eligible for richer, more informative snippets." },
  ],
  product: {
    name: "Acme Trail Running Shoes",
    description: "Lightweight, breathable trail running shoes with a grippy outsole.",
    image: "https://example.com/images/trail-shoes.jpg",
    brand: "Acme",
    sku: "ACM-TR-001",
    url: "https://example.com/products/trail-shoes",
    price: "89.99",
    priceCurrency: "USD",
    availability: "InStock",
    ratingValue: "4.7",
    reviewCount: "238",
  },
  article: {
    articleType: "BlogPosting",
    headline: "How to Add Structured Data to Your Website",
    description: "A practical guide to JSON-LD for beginners.",
    image: "https://example.com/images/structured-data.jpg",
    authorName: "Jane Doe",
    authorUrl: "https://example.com/authors/jane",
    publisherName: "Example Media",
    publisherLogo: "https://example.com/logo.png",
    datePublished: "2025-01-15",
    dateModified: "2025-02-01",
    url: "https://example.com/blog/structured-data",
  },
  localbusiness: {
    businessType: "Restaurant",
    name: "Bee's Bistro",
    image: "https://example.com/images/bistro.jpg",
    url: "https://example.com",
    telephone: "+1-212-555-0100",
    priceRange: "$$",
    streetAddress: "123 Main Street",
    addressLocality: "New York",
    addressRegion: "NY",
    postalCode: "10001",
    addressCountry: "US",
    latitude: "40.7484",
    longitude: "-73.9857",
    openingHours: "Mo-Fr 09:00-18:00",
  },
};

const has = (v?: string) => !!v && v.trim() !== "";
const num = (v?: string) => (has(v) ? Number(v) : undefined);

type Obj = Record<string, unknown>;

/** Removes empty strings, undefined and empty objects recursively. */
function prune(value: unknown): unknown {
  if (Array.isArray(value)) {
    const arr = value.map(prune).filter((v) => v !== undefined);
    return arr.length ? arr : undefined;
  }
  if (value && typeof value === "object") {
    const out: Obj = {};
    for (const [k, v] of Object.entries(value as Obj)) {
      const p = prune(v);
      if (p !== undefined) out[k] = p;
    }
    return Object.keys(out).length ? out : undefined;
  }
  if (value === "" || value === undefined || value === null || (typeof value === "number" && Number.isNaN(value))) return undefined;
  return value;
}

export function buildSchema(type: SchemaType, s: SchemaState): Obj {
  const ctx = { "@context": "https://schema.org" };
  let body: Obj;
  if (type === "faq") {
    body = {
      "@type": "FAQPage",
      mainEntity: s.faq
        .filter((i) => has(i.q) && has(i.a))
        .map((i) => ({ "@type": "Question", name: i.q.trim(), acceptedAnswer: { "@type": "Answer", text: i.a.trim() } })),
    };
  } else if (type === "product") {
    const v = s.product;
    body = {
      "@type": "Product",
      name: v.name,
      description: v.description,
      image: v.image,
      sku: v.sku,
      url: v.url,
      brand: has(v.brand) ? { "@type": "Brand", name: v.brand } : undefined,
      offers: has(v.price)
        ? {
            "@type": "Offer",
            price: num(v.price),
            priceCurrency: v.priceCurrency,
            availability: has(v.availability) ? `https://schema.org/${v.availability}` : undefined,
            url: v.url,
          }
        : undefined,
      aggregateRating: has(v.ratingValue)
        ? { "@type": "AggregateRating", ratingValue: num(v.ratingValue), reviewCount: num(v.reviewCount) ?? 1 }
        : undefined,
    };
  } else if (type === "article") {
    const v = s.article;
    body = {
      "@type": v.articleType || "Article",
      headline: v.headline,
      description: v.description,
      image: v.image,
      author: has(v.authorName) ? { "@type": "Person", name: v.authorName, url: v.authorUrl } : undefined,
      publisher: has(v.publisherName)
        ? {
            "@type": "Organization",
            name: v.publisherName,
            logo: has(v.publisherLogo) ? { "@type": "ImageObject", url: v.publisherLogo } : undefined,
          }
        : undefined,
      datePublished: v.datePublished,
      dateModified: v.dateModified,
      mainEntityOfPage: has(v.url) ? { "@type": "WebPage", "@id": v.url } : undefined,
    };
  } else {
    const v = s.localbusiness;
    body = {
      "@type": v.businessType || "LocalBusiness",
      name: v.name,
      image: v.image,
      url: v.url,
      telephone: v.telephone,
      priceRange: v.priceRange,
      address: {
        "@type": "PostalAddress",
        streetAddress: v.streetAddress,
        addressLocality: v.addressLocality,
        addressRegion: v.addressRegion,
        postalCode: v.postalCode,
        addressCountry: v.addressCountry,
      },
      geo: has(v.latitude) && has(v.longitude) ? { "@type": "GeoCoordinates", latitude: num(v.latitude), longitude: num(v.longitude) } : undefined,
      openingHours: v.openingHours,
    };
  }
  return { ...ctx, ...(prune(body) as Obj | undefined) };
}

export interface RawIssue {
  level: "error" | "warning";
  code: "required" | "invalidUrl" | "invalidDate" | "invalidNumber" | "recommended" | "faqMin";
  field?: string;
}

const isUrl = (v: string) => {
  try {
    const u = new URL(v);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
};
const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}([T ]\d{2}:\d{2}(:\d{2})?(Z|[+-]\d{2}:?\d{2})?)?$/.test(v) && !Number.isNaN(Date.parse(v));

export function validateForm(type: SchemaType, s: SchemaState): RawIssue[] {
  const issues: RawIssue[] = [];
  if (type === "faq") {
    if (!s.faq.some((i) => has(i.q) && has(i.a))) issues.push({ level: "error", code: "faqMin" });
    return issues;
  }
  const values = s[type];
  for (const f of fieldSpecs[type]) {
    const v = values[f.key]?.trim() ?? "";
    if (!v) {
      if (f.required) issues.push({ level: "error", code: "required", field: f.key });
      else if (f.recommended) issues.push({ level: "warning", code: "recommended", field: f.key });
      continue;
    }
    if (f.kind === "url" && !isUrl(v)) issues.push({ level: "error", code: "invalidUrl", field: f.key });
    if (f.kind === "date" && !isDate(v)) issues.push({ level: "error", code: "invalidDate", field: f.key });
    if (f.kind === "number" && Number.isNaN(Number(v))) issues.push({ level: "error", code: "invalidNumber", field: f.key });
  }
  return issues;
}

const requiredProps: Record<string, string[]> = {
  FAQPage: ["mainEntity"],
  Product: ["name"],
  Article: ["headline"],
  BlogPosting: ["headline"],
  NewsArticle: ["headline"],
  LocalBusiness: ["name", "address"],
  Restaurant: ["name", "address"],
  Store: ["name", "address"],
  Organization: ["name"],
};

export interface PasteIssue {
  level: "error" | "warning";
  code: "jsonSyntax" | "noContext" | "noType" | "missingProp" | "pasteOk";
  detail?: string;
  type?: string;
  prop?: string;
}

export function validatePasted(text: string): PasteIssue[] {
  const cleaned = text
    .trim()
    .replace(/^<script[^>]*>/i, "")
    .replace(/<\/script>\s*$/i, "")
    .trim();
  if (!cleaned) return [];
  let data: unknown;
  try {
    data = JSON.parse(cleaned);
  } catch (e) {
    return [{ level: "error", code: "jsonSyntax", detail: e instanceof Error ? e.message : String(e) }];
  }
  const issues: PasteIssue[] = [];
  const nodes = Array.isArray(data) ? data : [data];
  nodes.forEach((n) => {
    if (!n || typeof n !== "object") return;
    const o = n as Obj;
    const ctx = o["@context"];
    if (!(typeof ctx === "string" ? ctx.includes("schema.org") : Array.isArray(ctx) && ctx.some((c) => String(c).includes("schema.org"))) && !o["@graph"])
      issues.push({ level: "error", code: "noContext" });
    const t = o["@type"];
    if (!t && !o["@graph"]) {
      issues.push({ level: "error", code: "noType" });
      return;
    }
    const type = Array.isArray(t) ? String(t[0]) : String(t);
    for (const p of requiredProps[type] ?? []) {
      if (o[p] === undefined || o[p] === "") issues.push({ level: "error", code: "missingProp", type, prop: p });
    }
  });
  if (issues.length === 0) issues.push({ level: "warning", code: "pasteOk" });
  return issues;
}
