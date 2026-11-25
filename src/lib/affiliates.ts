import type { AffiliateKind } from "./tools";

export interface AffiliatePartner {
  name: string;
  url: string;
}

/**
 * Affiliate partners configured via NEXT_PUBLIC_AFFILIATE_* environment variables.
 * Unconfigured entries are omitted so banners stay hidden until real referral URLs are set.
 */
function configured(list: { name: string; url: string | undefined }[]): AffiliatePartner[] {
  return list.filter((p): p is AffiliatePartner => !!p.url && p.url.trim() !== "");
}

export const affiliatePartners: Record<AffiliateKind, AffiliatePartner[]> = {
  seo: configured([
    { name: "Semrush", url: process.env.NEXT_PUBLIC_AFFILIATE_SEMRUSH_URL },
    { name: "Ahrefs", url: process.env.NEXT_PUBLIC_AFFILIATE_AHREFS_URL },
  ]),
  hosting: configured([
    { name: "Cloudways", url: process.env.NEXT_PUBLIC_AFFILIATE_HOSTING_URL },
  ]),
  marketing: configured([
    { name: "Semrush", url: process.env.NEXT_PUBLIC_AFFILIATE_SEMRUSH_URL },
  ]),
};
