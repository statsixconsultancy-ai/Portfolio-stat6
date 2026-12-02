"use client";
import { useEffect, useRef, useState } from "react";
import { calculateRoi, num, usd, type RoiInputs } from "@/lib/roi";

/** Adds the `in` class once the element scrolls into view (drives CSS draw/grow animations). */
function useInViewClass<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("in");
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/** Smoothly tweens between numeric values. */
export function CountUp({ value, format }: { value: number; format: (n: number) => string }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(value);
      from.current = value;
      return;
    }
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - start) / 600);
      const e = 1 - Math.pow(1 - k, 3);
      const v = a + (value - a) * e;
      setShown(v);
      from.current = v;
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <>{format(shown)}</>;
}

/** Cumulative revenue vs. investment over 12 months, built from the model inputs. */
export function RoiChart({ inputs, className = "" }: { inputs: RoiInputs; className?: string }) {
  const ref = useInViewClass<HTMLDivElement>();
  const r = calculateRoi(inputs);
  const W = 600;
  const H = 280;
  const pad = { l: 70, r: 16, t: 16, b: 40 };
  const months = 12;
  const rev12 = r.monthlyRevenue * months;
  const inv = Math.max(0, inputs.investment);
  const yMax = Math.max(rev12, inv, 1) * 1.12;
  const x = (m: number) => pad.l + (m / months) * (W - pad.l - pad.r);
  const y = (v: number) => H - pad.b - (v / yMax) * (H - pad.t - pad.b);
  const line = `M ${x(0)} ${y(0)} L ${x(months)} ${y(rev12)}`;
  const area = `${line} L ${x(months)} ${y(0)} L ${x(0)} ${y(0)} Z`;
  const be = r.paybackMonths !== null && r.paybackMonths <= months ? r.paybackMonths : null;
  const ticks = [0, 0.5, 1].map((t) => t * yMax);

  return (
    <div ref={ref} className={className}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" className="h-auto w-full" aria-label={`Illustrative chart: cumulative revenue versus a ${usd(inv)} investment over 12 months`}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="var(--c-line)" strokeWidth="1" />
            <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" fontSize="15" fill="var(--c-stone)" fontFamily="var(--font-geist-mono)">
              {t >= 1000 ? `$${num(t / 1000, 1)}k` : `$${Math.round(t)}`}
            </text>
          </g>
        ))}
        {[0, 3, 6, 9, 12].map((m) => (
          <text key={m} x={x(m)} y={H - 10} textAnchor="middle" fontSize="15" fill="var(--c-stone)" fontFamily="var(--font-geist-mono)">
            {m === 0 ? "Start" : `M${m}`}
          </text>
        ))}
        <path d={area} fill="var(--c-accent)" fillOpacity="0.14" className="fade-in-chart" />
        {/* investment line */}
        <line x1={x(0)} x2={x(months)} y1={y(inv)} y2={y(inv)} stroke="var(--c-paper)" strokeWidth="1.5" strokeDasharray="5 5" opacity="0.7" />
        <text x={W - pad.r} y={y(inv) - 7} textAnchor="end" fontSize="15" fill="var(--c-paper)" opacity="0.8" fontFamily="var(--font-geist-mono)">
          INVESTMENT {usd(inv)}
        </text>
        {/* revenue line */}
        <path d={line} pathLength={1} className="draw" style={{ ["--len" as string]: 1 }} fill="none" stroke="var(--c-accent)" strokeWidth="3" strokeLinecap="round" />
        <circle cx={x(months)} cy={y(rev12)} r="5" fill="var(--c-accent)" className="fade-in-chart" />
        {be !== null && inv > 0 && (
          <g className="fade-in-chart">
            <line x1={x(be)} x2={x(be)} y1={y(inv)} y2={H - pad.b} stroke="var(--c-accent)" strokeWidth="1" strokeDasharray="3 4" />
            <circle cx={x(be)} cy={y(inv)} r="6" fill="var(--c-ink)" stroke="var(--c-accent)" strokeWidth="2.5" />
            <text x={Math.min(x(be) + 10, W - 110)} y={y(inv) + 22} fontSize="15" fill="var(--c-accent)" fontFamily="var(--font-geist-mono)">
              PAYBACK ~M{num(be, 1)}
            </text>
          </g>
        )}
      </svg>
      <p className="mt-2 text-[0.7rem] leading-relaxed opacity-60">Illustrative projection from the assumptions shown. Not client data and not a guarantee.</p>
    </div>
  );
}

/** Visitors to customers, as animated bars. Uses a square-root scale so small stages stay visible. */
export function FunnelBars({ inputs, className = "" }: { inputs: RoiInputs; className?: string }) {
  const ref = useInViewClass<HTMLDivElement>();
  const r = calculateRoi(inputs);
  const rows: [string, number, string][] = [
    ["Visitors", inputs.visitors, num(inputs.visitors, 0)],
    ["Leads", r.leads, num(r.leads)],
    ["Qualified", r.qualifiedLeads, num(r.qualifiedLeads)],
    ["Customers", r.customers, num(r.customers, 1)],
  ];
  const max = Math.max(...rows.map((x) => Math.sqrt(Math.max(x[1], 0))), 1);
  return (
    <div ref={ref} className={className}>
      <ul className="space-y-3">
        {rows.map(([label, v, text], i) => (
          <li key={label} className="grid grid-cols-[5.5rem_1fr_3.5rem] items-center gap-3 text-sm">
            <span className="eyebrow opacity-70">{label}</span>
            <span className="h-3 overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--c-paper)_10%,transparent)]">
              <span
                className="grow-x block h-full rounded-full"
                style={{
                  width: `${Math.max(3, (Math.sqrt(Math.max(v, 0)) / max) * 100)}%`,
                  background: i === 3 ? "var(--c-accent)" : "color-mix(in srgb, var(--c-paper) 70%, transparent)",
                  ["--d" as string]: `${i * 140}ms`,
                }}
              />
            </span>
            <span className="text-right font-semibold tabular-nums">{text}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[0.7rem] leading-relaxed opacity-60">Bar lengths use a square-root scale so every stage is visible. Illustrative only.</p>
    </div>
  );
}
