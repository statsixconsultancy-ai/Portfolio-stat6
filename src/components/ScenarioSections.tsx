"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { calculateRoi, num, usd, type RoiInputs, type RoiResult } from "@/lib/roi";
import { CountUp } from "./Charts";

type Side = Omit<RoiInputs, "investment" | "months">;
type Scenario = {
  id: string;
  tab: string;
  title: string;
  situation: string;
  moves: [string, string][];
  investment: number;
  unitLabel: string;
  before: Side;
  after: Side;
};

const months = 6;

const scenarios: Scenario[] = [
  {
    id: "local",
    tab: "Local service business",
    title: "An outdated site that hides a good business",
    situation: "A home-services company gets most work by referral. Its old site loads slowly, says little and gives visitors no clear way to request a quote.",
    moves: [["Website Development", "website-development"], ["SEO", "seo"], ["Google Ads", "google-ads"]],
    investment: 4500,
    unitLabel: "quote requests",
    before: { visitors: 900, conversionRate: 0.8, qualifiedPct: 50, salesConversion: 30, customerValue: 2400 },
    after: { visitors: 1100, conversionRate: 1.6, qualifiedPct: 55, salesConversion: 25, customerValue: 2400 },
  },
  {
    id: "ecom",
    tab: "E-commerce store",
    title: "Good traffic, too few checkouts",
    situation: "An online store has steady visitors but a clunky product and checkout experience. Many shoppers leave before they buy.",
    moves: [["Website Development", "website-development"], ["Meta Ads", "meta-ads"], ["AI Marketing", "ai-marketing"]],
    investment: 8000,
    unitLabel: "orders",
    before: { visitors: 12000, conversionRate: 1.1, qualifiedPct: 100, salesConversion: 100, customerValue: 68 },
    after: { visitors: 12000, conversionRate: 1.7, qualifiedPct: 100, salesConversion: 100, customerValue: 68 },
  },
  {
    id: "b2b",
    tab: "B2B consultancy",
    title: "Expertise nobody can find",
    situation: "A consultancy wins work through its network. Prospects who search for its specialty find competitors, and its site does not explain the offer.",
    moves: [["SEO", "seo"], ["GEO and AI Search", "geo"], ["Website Development", "website-development"]],
    investment: 6000,
    unitLabel: "discovery calls",
    before: { visitors: 600, conversionRate: 1.0, qualifiedPct: 40, salesConversion: 20, customerValue: 9000 },
    after: { visitors: 1000, conversionRate: 1.2, qualifiedPct: 45, salesConversion: 18, customerValue: 9000 },
  },
  {
    id: "mfg",
    tab: "Manufacturer",
    title: "A catalog buyers cannot compare",
    situation: "A manufacturer's products are strong, but specifications are buried in PDFs and there is no obvious enquiry path for buyers.",
    moves: [["Website Development", "website-development"], ["Google Ads", "google-ads"], ["AI Marketing", "ai-marketing"]],
    investment: 7500,
    unitLabel: "enquiries",
    before: { visitors: 700, conversionRate: 0.6, qualifiedPct: 40, salesConversion: 15, customerValue: 14000 },
    after: { visitors: 900, conversionRate: 1.0, qualifiedPct: 50, salesConversion: 15, customerValue: 14000 },
  },
  {
    id: "brand",
    tab: "Founder brand",
    title: "Real expertise, no digital presence",
    situation: "A founder is respected in their field but search results show little. Opportunities depend entirely on personal referrals.",
    moves: [["Personal Branding", "personal-branding"], ["Website Development", "website-development"], ["GEO and AI Search", "geo"]],
    investment: 3500,
    unitLabel: "inbound inquiries",
    before: { visitors: 300, conversionRate: 1.0, qualifiedPct: 30, salesConversion: 25, customerValue: 4000 },
    after: { visitors: 600, conversionRate: 1.5, qualifiedPct: 40, salesConversion: 25, customerValue: 4000 },
  },
];

/** Dark brand green alternating with white. Dark sections use light green as the complementary accent. */
const sectionClass = ["section-night", "section-dark", "section-night", "section-dark", "section-night"];

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const go = () => {
      el.classList.add("in");
      setSeen(true);
    };
    if (!("IntersectionObserver" in window)) return go();
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          go();
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    const t = window.setTimeout(() => {
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight * 0.8 && r.bottom > 0) go();
    }, 1500);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, []);
  return [ref, seen] as const;
}

const mono = "var(--font-geist-mono)";
const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

/* ---------- 01 Line: lead growth ---------- */
function LineVisual({ b, a, unit, seen }: { b: RoiResult; a: RoiResult; unit: string; seen: boolean }) {
  const W = 560;
  const H = 300;
  const p = { l: 52, r: 28, t: 28, b: 38 };
  const max = a.leads * 1.25;
  const x = (m: number) => p.l + (m / months) * (W - p.l - p.r);
  const y = (v: number) => H - p.b - (v / max) * (H - p.t - p.b);
  const val = (m: number) => b.leads + (a.leads - b.leads) * Math.min(1, m / 3);
  const pts = Array.from({ length: months + 1 }, (_, m) => [x(m), y(val(m))] as const);
  const line = pts.map(([px, py], i) => `${i ? "L" : "M"} ${px} ${py}`).join(" ");
  const area = `${line} L ${x(months)} ${y(0)} L ${x(0)} ${y(0)} Z`;
  const [ex, ey] = pts[months];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`Modeled monthly ${unit} rising from ${num(b.leads)} to ${num(a.leads)} over six months`}>
      <defs>
        <linearGradient id="lg-local" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--c-accent)" stopOpacity="0.5" />
          <stop offset="1" stopColor="var(--c-accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {Array.from({ length: months + 1 }, (_, m) => (
        <g key={m}>
          <line x1={x(m)} x2={x(m)} y1={p.t} y2={H - p.b} stroke="var(--c-line)" strokeDasharray="2 6" />
          <text x={x(m)} y={H - 10} textAnchor="middle" fontSize="14" fill="var(--c-stone)" fontFamily={mono}>
            {m === 0 ? "Start" : `M${m}`}
          </text>
        </g>
      ))}
      <line x1={p.l} x2={W - p.r} y1={H - p.b} y2={H - p.b} stroke="var(--c-line)" />
      <line x1={x(0)} x2={x(months)} y1={y(b.leads)} y2={y(b.leads)} stroke="var(--c-stone)" strokeDasharray="5 6" strokeWidth="2" />
      <text x={p.l + 6} y={y(b.leads) + 18} fontSize="14" fill="var(--c-stone)" fontFamily={mono}>
        BEFORE {num(b.leads)}
      </text>
      <path d={area} fill="url(#lg-local)" className="v-fade" style={d(700)} />
      <path d={line} pathLength={1} className="draw" style={{ ["--len" as string]: 1 }} fill="none" stroke="var(--c-accent)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map(([px, py], i) => (
        <circle key={i} cx={px} cy={py} r="5" fill="var(--c-ink)" stroke="var(--c-accent)" strokeWidth="3" className="v-dot" style={d(400 + i * 200)} />
      ))}
      <circle cx={ex} cy={ey} r="6" fill="var(--c-accent)" className="ring-pulse" style={{ ["--d" as string]: "1.6s" }} />
      <g className="v-pop" style={d(1500)}>
        <rect x={ex - 96} y={ey - 44} width="104" height="26" rx="13" fill="var(--c-accent)" />
        <text x={ex - 44} y={ey - 26} textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--c-ink)" fontFamily={mono}>
          <CountUp value={seen ? a.leads : 0} format={(v) => `${num(v)} / MO`} />
        </text>
      </g>
    </svg>
  );
}

/* ---------- 02 Gauges: conversion rate ---------- */
function GaugeVisual({ before, after, seen, ob, oa }: { before: number; after: number; seen: boolean; ob: number; oa: number }) {
  const R = 74;
  const C = 2 * Math.PI * R;
  const max = Math.max(after * 1.35, 1);
  const ring = (rate: number, orders: number, accent: boolean, delay: number, label: string) => (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 200 200" className="h-auto w-full max-w-[230px]" role="img" aria-label={`${label} conversion rate ${rate}%`}>
        <defs>
          <linearGradient id={`gg-${label}`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="var(--c-accent)" />
            <stop offset="1" stopColor="color-mix(in srgb, var(--c-accent) 55%, var(--c-paper))" />
          </linearGradient>
        </defs>
        {Array.from({ length: 48 }, (_, i) => {
          const ang = (i / 48) * Math.PI * 2;
          return (
            <line key={i} x1={100 + Math.cos(ang) * 92} y1={100 + Math.sin(ang) * 92} x2={100 + Math.cos(ang) * 97} y2={100 + Math.sin(ang) * 97} stroke="var(--c-line)" strokeWidth="1.5" />
          );
        })}
        <circle cx="100" cy="100" r={R} fill="none" stroke="var(--c-line)" strokeWidth="16" />
        <circle
          cx="100"
          cy="100"
          r={R}
          fill="none"
          stroke={accent ? `url(#gg-${label})` : "var(--c-stone)"}
          strokeWidth="16"
          strokeLinecap="round"
          strokeDasharray={C}
          className="v-gauge"
          transform="rotate(-90 100 100)"
          style={{ ["--c0" as string]: C, ["--off" as string]: C * (1 - rate / max), ["--d" as string]: `${delay}ms` }}
        />
        <text x="100" y="104" textAnchor="middle" fontSize="32" fontWeight="700" fill="currentColor" style={{ fontFamily: "var(--font-display)" }}>
          <CountUp value={seen ? rate : 0} format={(v) => `${num(v, 1)}%`} />
        </text>
        <text x="100" y="126" textAnchor="middle" fontSize="14" fill="var(--c-stone)" fontFamily={mono}>
          <CountUp value={seen ? orders : 0} format={(v) => `${num(v, 0)} ORDERS`} />
        </text>
      </svg>
      <p className="eyebrow mt-2" style={{ color: accent ? "var(--c-accent)" : "var(--c-stone)" }}>
        {label}
      </p>
    </div>
  );
  return (
    <div className="relative grid grid-cols-2 items-center gap-6">
      {ring(before, ob, false, 0, "Before")}
      {ring(after, oa, true, 500, "After")}
      <span
        aria-hidden="true"
        className="v-pop absolute left-1/2 top-[38%] -translate-x-1/2 rounded-full px-3 py-1 text-xs font-bold"
        style={{ ...d(1700), background: "var(--c-accent)", color: "var(--c-ink)", fontFamily: mono }}
      >
        +{num(((after - before) / before) * 100, 0)}%
      </span>
    </div>
  );
}

/* ---------- 03 Columns + trend: revenue ---------- */
function ColumnsVisual({ b, a, seen }: { b: RoiResult; a: RoiResult; seen: boolean }) {
  const W = 560;
  const H = 300;
  const p = { l: 8, r: 8, t: 40, b: 30 };
  const n = 12;
  const max = a.monthlyRevenue * 1.12;
  const slot = (W - p.l - p.r) / n;
  const bw = slot * 0.62;
  const val = (m: number) => b.monthlyRevenue + (a.monthlyRevenue - b.monthlyRevenue) * Math.min(1, (m + 1) / 5);
  const yy = (v: number) => H - p.b - (v / max) * (H - p.t - p.b);
  const cx = (m: number) => p.l + m * slot + slot / 2;
  const trend = Array.from({ length: n }, (_, m) => `${m ? "L" : "M"} ${cx(m)} ${yy(val(m))}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`Modeled monthly revenue rising from ${usd(b.monthlyRevenue)} to ${usd(a.monthlyRevenue)} over twelve months`}>
      <defs>
        <linearGradient id="cg-b2b" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--c-accent)" stopOpacity="0.95" />
          <stop offset="1" stopColor="var(--c-accent)" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <line x1={p.l} x2={W - p.r} y1={H - p.b} y2={H - p.b} stroke="var(--c-line)" />
      {Array.from({ length: n }, (_, m) => (
        <g key={m}>
          <rect x={cx(m) - bw / 2} y={yy(val(m))} width={bw} height={H - p.b - yy(val(m))} rx="5" fill="url(#cg-b2b)" className="v-col" style={d(m * 90)} />
          {(m === 0 || m === 5 || m === 11) && (
            <text x={cx(m)} y={H - 10} textAnchor="middle" fontSize="14" fill="var(--c-stone)" fontFamily={mono}>
              M{m + 1}
            </text>
          )}
        </g>
      ))}
      <line x1={p.l} x2={W - p.r} y1={yy(b.monthlyRevenue)} y2={yy(b.monthlyRevenue)} stroke="var(--c-paper)" strokeOpacity="0.7" strokeDasharray="5 6" strokeWidth="2" className="v-fade" style={d(600)} />
      <text x={p.l + 2} y={yy(b.monthlyRevenue) - 8} fontSize="14" fill="var(--c-paper)" fillOpacity="0.8" fontFamily={mono} className="v-fade" style={d(600)}>
        BEFORE {usd(b.monthlyRevenue)} / MO
      </text>
      <path d={trend} pathLength={1} className="draw" style={{ ["--len" as string]: 1, transitionDelay: "0.9s" }} fill="none" stroke="var(--c-paper)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={cx(n - 1)} cy={yy(val(n - 1))} r="6" fill="var(--c-paper)" className="v-dot" style={d(2100)} />
      <circle cx={cx(n - 1)} cy={yy(val(n - 1))} r="6" fill="var(--c-paper)" className="ring-pulse" style={{ ["--d" as string]: "2.4s" }} />
      <text x={W - p.r} y={20} textAnchor="end" fontSize="17" fontWeight="700" fill="var(--c-accent)" fontFamily={mono} className="v-fade" style={d(1800)}>
        <CountUp value={seen ? a.monthlyRevenue : 0} format={(v) => `AFTER ${usd(v)} / MO`} />
      </text>
    </svg>
  );
}

/* ---------- 04 Funnel: tapered pipeline with flowing particles (HTML labels, responsive) ---------- */
function FunnelVisual({ b, a, vb, va }: { b: RoiResult; a: RoiResult; vb: number; va: number }) {
  const rows: [string, number, number, number, string][] = [
    ["Visitors", vb, va, 0, ""],
    ["Enquiries", b.leads, a.leads, 1, `${num((a.leads / va) * 100, 1)}% of visitors`],
    ["Qualified", b.qualifiedLeads, a.qualifiedLeads, 1, `${num((a.qualifiedLeads / a.leads) * 100, 0)}% of enquiries`],
    ["Orders", b.customers, a.customers, 2, `${num((a.customers / a.qualifiedLeads) * 100, 0)}% of qualified`],
  ];
  const W = 300;
  const rowH = 72;
  const body = 64;
  const H = rows.length * rowH;
  const cx = W / 2;
  const maxW = 292;
  const minW = 78;
  // Log scale keeps every stage visible while still tapering smoothly.
  const all = rows.flatMap((r) => [r[1], r[2]]).filter((v) => v > 0);
  const lo = Math.log(Math.min(...all));
  const hi = Math.log(Math.max(...all));
  const wOf = (v: number) => minW + (maxW - minW) * ((Math.log(Math.max(v, 1e-6)) - lo) / (hi - lo || 1));
  const poly = (i: number, key: 1 | 2) => {
    const w0 = wOf(rows[i][key]);
    const w1 = i < rows.length - 1 ? wOf(rows[i + 1][key]) : w0 * 0.82;
    const y = i * rowH + 2;
    return `M ${cx - w0 / 2} ${y} L ${cx + w0 / 2} ${y} L ${cx + w1 / 2} ${y + body} L ${cx - w1 / 2} ${y + body} Z`;
  };
  return (
    <div className="grid grid-cols-[minmax(0,42%)_1fr] items-start gap-x-3 sm:grid-cols-[minmax(0,34%)_1fr] sm:gap-x-6">
      <ul>
        {rows.map(([label, vB, vA, dec, note], i) => (
          <li key={label} className="flex h-[72px] flex-col justify-center">
            <span className="eyebrow text-[0.65rem]" style={{ color: "var(--c-stone)" }}>
              {label}
            </span>
            <span className="text-sm font-bold tabular-nums sm:text-base" style={{ fontFamily: mono }}>
              {num(vB, dec)} → {num(vA, dec)}
            </span>
            {note && (
              <span className="v-fade text-[0.7rem] leading-tight" style={{ color: "var(--c-stone)", ...d(900 + i * 200) }}>
                {note}
              </span>
            )}
          </li>
        ))}
      </ul>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="w-full" style={{ height: H }} role="img" aria-label="Modeled pipeline from visitors to orders, before and after">
        <defs>
          <linearGradient id="fg-mfg" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="var(--c-accent)" stopOpacity="0.95" />
            <stop offset="1" stopColor="var(--c-accent)" stopOpacity="0.55" />
          </linearGradient>
          <clipPath id="fc-mfg">
            {rows.map((_, i) => (
              <path key={i} d={poly(i, 2)} />
            ))}
          </clipPath>
        </defs>
        {rows.map(([label], i) => (
          <g key={label}>
            <path d={poly(i, 2)} fill="url(#fg-mfg)" stroke="var(--c-accent)" strokeWidth="4" strokeLinejoin="round" vectorEffect="non-scaling-stroke" className="v-seg" style={d(i * 260)} />
            <path d={poly(i, 1)} fill="none" stroke="var(--c-paper)" strokeOpacity="0.95" strokeWidth="2" strokeDasharray="5 5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" className="v-fade" style={d(1300 + i * 150)} />
          </g>
        ))}
        <g clipPath="url(#fc-mfg)">
          {[0, 1, 2, 3, 4].map((k) => (
            <circle key={k} r="3.5" cx={cx + ((k % 3) - 1) * 16} fill="var(--c-paper)" opacity="0.9">
              <animate attributeName="cy" from="-6" to={H + 6} dur="3.6s" begin={`${1.4 + k * 0.72}s`} repeatCount="indefinite" />
            </circle>
          ))}
        </g>
      </svg>
    </div>
  );
}

/* ---------- 05 Dots: inquiries ---------- */
function DotsVisual({ b, a, seen }: { b: RoiResult; a: RoiResult; seen: boolean }) {
  const nb = Math.round(b.leads);
  const na = Math.round(a.leads);
  const total = Math.max(na, nb, 1);
  const row = (n: number, accent: boolean, base: number, label: string) => (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="eyebrow" style={{ color: accent ? "var(--c-accent)" : "var(--c-stone)" }}>
          {label}
        </span>
        <span className="text-3xl font-semibold tabular-nums" style={{ fontFamily: "var(--font-display)" }}>
          {n}
        </span>
      </div>
      <svg viewBox={`0 0 ${total * 38} 38`} className="mt-3 h-auto w-full overflow-visible" role="img" aria-label={`${n} inbound inquiries per month, ${label.toLowerCase()}`}>
        {Array.from({ length: total }, (_, i) => (
          <g key={i} className={accent && i < n ? "loop-pulse" : undefined} style={{ ["--d" as string]: `${i * 0.22}s` }}>
            <circle
              cx={19 + i * 38}
              cy="19"
              r="14"
              fill={i < n ? (accent ? "var(--c-accent)" : "var(--c-stone)") : "none"}
              stroke={i < n ? "none" : "var(--c-line)"}
              strokeWidth="2"
              strokeDasharray={i < n ? undefined : "3 4"}
              className="v-dot"
              style={d(base + i * 110)}
            />
          </g>
        ))}
      </svg>
    </div>
  );
  return (
    <div className="space-y-9">
      {row(nb, false, 0, "Before, per month")}
      {row(na, true, 600, "After, per month")}
      <p className="v-pop flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t pt-6 text-sm" style={{ ...d(1900), borderColor: "var(--c-line)" }}>
        <span className="eyebrow" style={{ color: "var(--c-stone)" }}>
          Added revenue
        </span>{" "}
        <strong className="whitespace-nowrap text-2xl tabular-nums" style={{ color: "var(--c-accent)", fontFamily: "var(--font-display)" }}>
          <CountUp value={seen ? a.monthlyRevenue - b.monthlyRevenue : 0} format={(v) => `+${usd(v)} / mo`} />
        </strong>
      </p>
    </div>
  );
}

/* ---------- Shell ---------- */
function ScenarioSection({ i, s }: { i: number; s: Scenario }) {
  const [ref, seen] = useInView<HTMLElement>();
  const b = calculateRoi({ ...s.before, investment: s.investment, months });
  const a = calculateRoi({ ...s.after, investment: s.investment, months });
  const delta = Math.max(0, a.monthlyRevenue - b.monthlyRevenue);
  const roi = ((delta * months - s.investment) / s.investment) * 100;
  const payback = delta > 0 ? s.investment / delta : null;
  const lift = b.leads > 0 ? ((a.leads - b.leads) / b.leads) * 100 : 0;

  let visual: ReactNode;
  let visualTitle = "";
  if (s.id === "local") {
    visual = <LineVisual b={b} a={a} unit={s.unitLabel} seen={seen} />;
    visualTitle = `Monthly ${s.unitLabel}, first six months`;
  } else if (s.id === "ecom") {
    visual = <GaugeVisual before={s.before.conversionRate} after={s.after.conversionRate} seen={seen} ob={b.leads} oa={a.leads} />;
    visualTitle = "Visitor-to-order conversion rate";
  } else if (s.id === "b2b") {
    visual = <ColumnsVisual b={b} a={a} seen={seen} />;
    visualTitle = "Monthly revenue, first twelve months";
  } else if (s.id === "mfg") {
    visual = <FunnelVisual b={b} a={a} vb={s.before.visitors} va={s.after.visitors} />;
    visualTitle = "Monthly pipeline: solid is after, dashed is before";
  } else {
    visual = <DotsVisual b={b} a={a} seen={seen} />;
    visualTitle = "Inbound inquiries per month";
  }

  const flip = i % 2 === 1;
  return (
    <section ref={ref} className={`${sectionClass[i]} relative overflow-hidden py-24 md:py-32`} aria-labelledby={`sc-${s.id}`}>
      {sectionClass[i] === "section-night" && <div className="grid-bg grid-bg-night" aria-hidden="true" />}
      <span aria-hidden="true" className="pointer-events-none absolute -top-6 right-4 select-none text-[11rem] font-bold leading-none tracking-tighter opacity-[0.06] md:text-[20rem]" style={{ fontFamily: "var(--font-display)" }}>
        {String(i + 1).padStart(2, "0")}
      </span>
      <div className="wrap relative grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className={`lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
          <p className="eyebrow" style={{ color: "var(--c-accent)" }}>
            Situation {String(i + 1).padStart(2, "0")} / {s.tab}
          </p>
          <h3 id={`sc-${s.id}`} className="display-md mt-4">
            {s.title}
          </h3>
          <p className="mt-5 max-w-md leading-relaxed opacity-80">{s.situation}</p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Services applied">
            {s.moves.map(([l, slug]) => (
              <li key={slug}>
                <Link
                  href={`/services/${slug}`}
                  className="inline-block rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] transition-colors hover:bg-[var(--c-accent)] hover:text-[var(--c-ink)]"
                  style={{ borderColor: "var(--c-accent)" }}
                >
                  {l}
                </Link>
              </li>
            ))}
          </ul>
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t pt-6" style={{ borderColor: "var(--c-line)" }}>
            <div>
              <dt className="eyebrow opacity-70">Investment</dt>
              <dd className="mt-1 text-xl font-semibold tabular-nums">{usd(s.investment)}</dd>
            </div>
            <div>
              <dt className="eyebrow opacity-70">{months}-month ROI</dt>
              <dd className="mt-1 text-xl font-semibold tabular-nums" style={{ color: "var(--c-accent)" }}>
                <CountUp value={seen ? roi : 0} format={(x) => `${num(x, 0)}%`} />
              </dd>
            </div>
            <div>
              <dt className="eyebrow opacity-70">Payback</dt>
              <dd className="mt-1 text-xl font-semibold tabular-nums">{payback ? `${num(payback, 1)} mo` : "n/a"}</dd>
            </div>
          </dl>
        </div>

        <div className={`lg:col-span-7 ${flip ? "lg:order-1" : ""}`}>
          <div
            className="rounded-lg border p-6 md:p-8"
            style={{
              borderColor: "color-mix(in srgb, var(--c-accent) 35%, transparent)",
              background: "linear-gradient(160deg, color-mix(in srgb, var(--c-accent) 14%, transparent), color-mix(in srgb, var(--c-accent) 3%, transparent))",
            }}
          >
            <div className="mb-5 flex items-center justify-between gap-4">
              <p className="eyebrow opacity-70">{visualTitle}</p>
              {s.id !== "ecom" && (
                <span className="v-pop shrink-0 rounded-full px-3 py-1 text-xs font-bold" style={{ ...d(1300), background: "var(--c-accent)", color: "var(--c-ink)", fontFamily: mono }}>
                  +{num(lift, 0)}% {s.unitLabel.split(" ")[0]}
                </span>
              )}
            </div>
            {visual}
            <p className="mt-6 text-[0.7rem] leading-relaxed opacity-60">
              Modeled scenario from stated assumptions (visitors, conversion, qualification and close rates, customer value). Not a client result or a guarantee.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ScenarioSections() {
  return (
    <>
      {scenarios.map((s, i) => (
        <ScenarioSection key={s.id} i={i} s={s} />
      ))}
    </>
  );
}
