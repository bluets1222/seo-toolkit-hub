#!/usr/bin/env node
/**
 * Auto-indexing pipeline for seo.beesvia.com
 * 1) Fetches URLs from sitemap.xml
 * 2) Submits URL list to IndexNow (Bing/shared endpoint + Naver Search Advisor endpoint)
 * 3) Submits URLs to Google Indexing API when GOOGLE_INDEXING_SA_JSON is provided
 */

import crypto from "node:crypto";

const SITE_URL = (process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || "https://seo.beesvia.com").replace(/\/$/, "");
const INDEXNOW_KEY = (process.env.INDEXNOW_KEY || "").trim();
const GOOGLE_SA_RAW = (process.env.GOOGLE_INDEXING_SA_JSON || "").trim();
const MAX_GOOGLE_URLS = Number(process.env.GOOGLE_INDEXING_LIMIT || 200);

async function fetchSitemapUrls(sitemapUrl) {
  const res = await fetch(sitemapUrl, { headers: { "User-Agent": "BeesviaAutoIndexer/1.0" } });
  if (!res.ok) throw new Error(`Failed to fetch sitemap (${res.status}): ${sitemapUrl}`);
  const xml = await res.text();
  const urls = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), (m) => m[1].trim()).filter(Boolean);
  return Array.from(new Set(urls));
}

async function submitIndexNow(urls) {
  if (!INDEXNOW_KEY) {
    console.log("[IndexNow] Skipped: INDEXNOW_KEY is not set.");
    return;
  }

  const host = new URL(SITE_URL).hostname;
  const keyLocation = `${SITE_URL}/${INDEXNOW_KEY}.txt`;
  const payload = { host, key: INDEXNOW_KEY, keyLocation, urlList: urls };

  const endpoints = [
    { name: "IndexNow (Bing/Global)", url: "https://api.indexnow.org/indexnow" },
    { name: "Naver IndexNow", url: "https://searchadvisor.naver.com/indexnow" },
  ];

  for (const ep of endpoints) {
    try {
      const res = await fetch(ep.url, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload),
      });
      const body = await res.text().catch(() => "");
      console.log(`[${ep.name}] HTTP ${res.status} — submitted ${urls.length} URLs${body ? ` (${body.slice(0, 120)})` : ""}`);
    } catch (err) {
      console.error(`[${ep.name}] Error:`, err instanceof Error ? err.message : String(err));
    }
  }
}

function base64Url(input) {
  return Buffer.from(input).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

async function getGoogleAccessToken(sa) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64Url(
    JSON.stringify({
      iss: sa.client_email,
      scope: "https://www.googleapis.com/auth/indexing",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    }),
  );
  const signingInput = `${header}.${claim}`;
  const signature = crypto
    .createSign("RSA-SHA256")
    .update(signingInput)
    .sign(sa.private_key, "base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  const jwt = `${signingInput}.${signature}`;
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Google OAuth token failed (${res.status}): ${errText}`);
  }
  const data = await res.json();
  return data.access_token;
}

async function submitGoogleIndexing(urls) {
  if (!GOOGLE_SA_RAW) {
    console.log("[Google Indexing API] Skipped: GOOGLE_INDEXING_SA_JSON is not set.");
    return;
  }

  let sa;
  try {
    sa = JSON.parse(GOOGLE_SA_RAW);
  } catch (err) {
    console.error("[Google Indexing API] Invalid JSON in GOOGLE_INDEXING_SA_JSON:", err instanceof Error ? err.message : String(err));
    return;
  }

  if (!sa.client_email || !sa.private_key) {
    console.error("[Google Indexing API] Service account JSON missing client_email or private_key.");
    return;
  }

  const token = await getGoogleAccessToken(sa);
  const batch = urls.slice(0, MAX_GOOGLE_URLS);
  let ok = 0;
  let fail = 0;

  for (const url of batch) {
    try {
      const res = await fetch("https://indexing.googleapis.com/v3/urlNotifications:publish", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ url, type: "URL_UPDATED" }),
      });
      if (res.ok) {
        ok++;
      } else {
        fail++;
        if (fail <= 3) {
          const msg = await res.text().catch(() => "");
          console.error(`[Google Indexing API] ${res.status} for ${url}: ${msg.slice(0, 160)}`);
        }
      }
    } catch (err) {
      fail++;
      if (fail <= 3) console.error(`[Google Indexing API] Error for ${url}:`, err instanceof Error ? err.message : String(err));
    }
  }

  console.log(`[Google Indexing API] Completed: ${ok} succeeded, ${fail} failed (out of ${batch.length}).`);
}

async function main() {
  const sitemapUrl = `${SITE_URL}/sitemap.xml`;
  console.log(`[Auto-Indexing] Fetching ${sitemapUrl}...`);
  const urls = await fetchSitemapUrls(sitemapUrl);
  console.log(`[Auto-Indexing] Found ${urls.length} URLs in sitemap.`);
  if (urls.length === 0) return;

  await submitIndexNow(urls);
  await submitGoogleIndexing(urls);
}

main().catch((err) => {
  console.error("[Auto-Indexing] Fatal error:", err);
  process.exit(1);
});
