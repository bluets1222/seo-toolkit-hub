import type { AffiliateKind } from "./tools";

export interface AffiliatePartner {
  name: string;
  url: string;
}

/**
 * Affiliate partners. Replace the URLs with your tracked referral links
 * (or override through NEXT_PUBLIC_AFFILIATE_* environment variables).
 */
export const affiliatePartners: Record<AffiliateKind, AffiliatePartner[]> = {
  seo: [
    {
      name: "Semrush",
      url: process.env.NEXT_PUBLIC_AFFILIATE_SEMRUSH_URL ?? "https://www.semrush.com/",
    },
    {
      name: "Ahrefs",
      url: process.env.NEXT_PUBLIC_AFFILIATE_AHREFS_URL ?? "https://ahrefs.com/",
    },
  ],
  hosting: [
    {
      name: "Cloudways",
      url: process.env.NEXT_PUBLIC_AFFILIATE_HOSTING_URL ?? "https://www.cloudways.com/",
    },
  ],
  marketing: [
    {
      name: "Semrush",
      url: process.env.NEXT_PUBLIC_AFFILIATE_SEMRUSH_URL ?? "https://www.semrush.com/",
    },
  ],
};
