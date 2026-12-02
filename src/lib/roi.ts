export type RoiInputs = {
  investment: number;
  visitors: number;
  /** percent, e.g. 2 means 2% */
  conversionRate: number;
  qualifiedPct: number;
  salesConversion: number;
  customerValue: number;
  months: number;
};

export type RoiResult = {
  leads: number;
  qualifiedLeads: number;
  customers: number;
  monthlyRevenue: number;
  revenue: number;
  roi: number | null;
  paybackMonths: number | null;
};

export const exampleScenario: RoiInputs = {
  investment: 2500,
  visitors: 800,
  conversionRate: 1.5,
  qualifiedPct: 50,
  salesConversion: 25,
  customerValue: 1200,
  months: 6,
};

const pos = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);

export function calculateRoi(i: RoiInputs): RoiResult {
  const leads = pos(i.visitors) * (pos(i.conversionRate) / 100);
  const qualifiedLeads = leads * (pos(i.qualifiedPct) / 100);
  const customers = qualifiedLeads * (pos(i.salesConversion) / 100);
  const monthlyRevenue = customers * pos(i.customerValue);
  const revenue = monthlyRevenue * Math.max(1, pos(i.months));
  const investment = pos(i.investment);
  const roi = investment > 0 ? ((revenue - investment) / investment) * 100 : null;
  const paybackMonths = monthlyRevenue > 0 && investment > 0 ? investment / monthlyRevenue : null;
  return { leads, qualifiedLeads, customers, monthlyRevenue, revenue, roi, paybackMonths };
}

export const usd = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export const num = (n: number, d = 1) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: d }).format(n);
