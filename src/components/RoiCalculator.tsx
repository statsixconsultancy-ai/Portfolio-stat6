"use client";
import { useMemo, useState } from "react";
import { calculateRoi, exampleScenario, num, usd, type RoiInputs } from "@/lib/roi";
import { ButtonLink } from "./Button";
import { CountUp, FunnelBars, RoiChart } from "./Charts";

type Field = {
  key: keyof RoiInputs;
  label: string;
  min: number;
  max: number;
  step: number;
  suffix?: string;
  prefix?: string;
};

const fields: Field[] = [
  { key: "investment", label: "Website investment", min: 500, max: 50000, step: 100, prefix: "$" },
  { key: "visitors", label: "Monthly website visitors", min: 50, max: 50000, step: 50 },
  { key: "conversionRate", label: "Visitor-to-lead conversion rate", min: 0.1, max: 15, step: 0.1, suffix: "%" },
  { key: "qualifiedPct", label: "Qualified lead percentage", min: 5, max: 100, step: 1, suffix: "%" },
  { key: "salesConversion", label: "Sales conversion rate", min: 1, max: 100, step: 1, suffix: "%" },
  { key: "customerValue", label: "Average customer value", min: 50, max: 50000, step: 50, prefix: "$" },
];

export function RoiCalculator() {
  const [v, setV] = useState<RoiInputs>({ ...exampleScenario });
  const r = useMemo(() => calculateRoi(v), [v]);

  const set = (key: keyof RoiInputs, raw: string) => {
    const n = raw === "" ? 0 : Number(raw);
    setV((p) => ({ ...p, [key]: Number.isFinite(n) ? n : 0 }));
  };

  const cu = (n: number, f: (x: number) => string) => <CountUp value={n} format={f} />;
  const outputs: [string, React.ReactNode][] = [
    ["Estimated monthly leads", cu(r.leads, (x) => num(x))],
    ["Estimated qualified leads", cu(r.qualifiedLeads, (x) => num(x))],
    ["Estimated customers per month", cu(r.customers, (x) => num(x, 2))],
    [`Estimated revenue (${v.months} ${v.months === 1 ? "month" : "months"})`, cu(r.revenue, usd)],
    ["Estimated ROI", r.roi === null ? "Enter an investment" : cu(r.roi, (x) => `${num(x, 0)}%`)],
    [
      "Estimated payback period",
      r.paybackMonths === null ? "Not reached" : r.paybackMonths < 1 ? "Under 1 month" : cu(r.paybackMonths, (x) => `${num(x, 1)} months`),
    ],
  ];

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16" id="calculator">
      <form className="min-w-0 space-y-8 lg:col-span-6" onSubmit={(e) => e.preventDefault()} aria-label="ROI calculator inputs">
        {fields.map((f) => {
          const id = `roi-${f.key}`;
          return (
            <div key={f.key}>
              <div className="flex items-end justify-between gap-4">
                <label htmlFor={id} className="text-sm font-medium">
                  {f.label}
                </label>
                <div className="flex items-center border-b border-ink/40 focus-within:border-ember">
                  {f.prefix && <span className="text-ink/50">{f.prefix}</span>}
                  <input
                    type="number"
                    inputMode="decimal"
                    id={`${id}-n`}
                    aria-label={`${f.label} value`}
                    min={0}
                    step={f.step}
                    value={Number.isFinite(v[f.key]) ? v[f.key] : 0}
                    onChange={(e) => set(f.key, e.target.value)}
                    className="w-24 min-w-0 bg-transparent py-1 text-right text-lg font-semibold tabular-nums focus:outline-none"
                  />
                  {f.suffix && <span className="ml-0.5 text-ink/50">{f.suffix}</span>}
                </div>
              </div>
              <input
                id={id}
                type="range"
                min={f.min}
                max={f.max}
                step={f.step}
                value={Math.min(Math.max(v[f.key], f.min), f.max)}
                onChange={(e) => set(f.key, e.target.value)}
                className="mt-4"
              />
            </div>
          );
        })}
        <fieldset>
          <legend className="text-sm font-medium">Measurement period</legend>
          <div className="mt-3 flex gap-2">
            {[1, 6, 12].map((m) => (
              <button
                type="button"
                key={m}
                aria-pressed={v.months === m}
                onClick={() => setV((p) => ({ ...p, months: m }))}
                className={`rounded-full border px-5 py-2 text-sm transition-colors ${
                  v.months === m ? "border-ink bg-ink text-paper" : "border-ink/30 hover:border-ink"
                }`}
              >
                {m} {m === 1 ? "month" : "months"}
              </button>
            ))}
          </div>
        </fieldset>
        <button
          type="button"
          onClick={() => setV({ ...exampleScenario })}
          className="ulink text-sm uppercase tracking-[0.08em] text-ink/60 hover:text-ember"
        >
          Reset to example scenario
        </button>
      </form>

      <div className="min-w-0 lg:col-span-6">
        <div className="section-night rounded-md p-8 md:p-10 lg:sticky lg:top-28" aria-live="polite">
          <p className="eyebrow text-ember">Projection based on your assumptions</p>
          <dl className="mt-8 divide-y divide-line">
            {outputs.map(([k, val], i) => (
              <div key={k} className="flex items-baseline justify-between gap-6 py-4">
                <dt className="text-sm text-paper/65">{k}</dt>
                <dd className={`tabular-nums font-semibold ${i >= 3 ? "text-3xl text-paper md:text-4xl" : "text-xl"} ${i === 4 ? "text-ember" : ""}`}>
                  {val}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 space-y-8 border-t border-line pt-8">
            <div>
              <p className="eyebrow mb-4 text-stone">Cumulative revenue vs. investment, 12 months</p>
              <RoiChart inputs={v} />
            </div>
            <div>
              <p className="eyebrow mb-4 text-stone">Monthly funnel</p>
              <FunnelBars inputs={v} />
            </div>
          </div>
          <p className="mt-6 text-xs leading-relaxed text-paper/50">
            This is a projection based only on the figures you entered. It is not a forecast or a guarantee. Real results depend on traffic quality,
            offer, pricing, sales process and market conditions, and revenue attribution requires proper tracking.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact" className="!whitespace-normal text-left">Let&apos;s build a website that supports your business goals</ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}
