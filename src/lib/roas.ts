export interface RoasState {
  currency: "USD" | "EUR" | "KRW" | "JPY";
  adSpend: string;
  cpc: string;
  ctr: string;
  cvr: string;
  aov: string;
  margin: string; // Gross profit margin %
}

export const emptyRoas = (): RoasState => ({
  currency: "USD",
  adSpend: "5000",
  cpc: "1.25",
  ctr: "2.5",
  cvr: "3.2",
  aov: "120",
  margin: "45",
});

export const sampleRoas: RoasState = {
  currency: "USD",
  adSpend: "10000",
  cpc: "1.50",
  ctr: "3.0",
  cvr: "3.5",
  aov: "150",
  margin: "50",
};

export interface RoasMetrics {
  adSpend: number;
  clicks: number;
  impressions: number;
  conversions: number;
  revenue: number;
  grossProfit: number;
  netProfit: number;
  roas: number;
  bepRoas: number;
  roi: number;
  cpa: number;
  profitable: boolean;
}

const n = (v: string) => {
  const x = Number(v);
  return Number.isFinite(x) && x > 0 ? x : 0;
};

export function calcRoas(s: RoasState): RoasMetrics {
  const adSpend = n(s.adSpend);
  const cpc = n(s.cpc);
  const ctr = n(s.ctr);
  const cvr = n(s.cvr);
  const aov = n(s.aov);
  const margin = Math.min(100, n(s.margin));

  const clicks = cpc > 0 ? adSpend / cpc : 0;
  const impressions = ctr > 0 ? clicks / (ctr / 100) : 0;
  const conversions = clicks * (cvr / 100);
  const revenue = conversions * aov;
  const grossProfit = revenue * (margin / 100);
  const netProfit = grossProfit - adSpend;
  const roas = adSpend > 0 ? revenue / adSpend : 0;
  const bepRoas = margin > 0 ? 100 / margin : 0;
  const roi = adSpend > 0 ? (netProfit / adSpend) * 100 : 0;
  const cpa = conversions > 0 ? adSpend / conversions : 0;

  return {
    adSpend,
    clicks,
    impressions,
    conversions,
    revenue,
    grossProfit,
    netProfit,
    roas,
    bepRoas,
    roi,
    cpa,
    profitable: netProfit >= 0 && revenue > 0,
  };
}
