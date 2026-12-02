import Link from "next/link";
import Image from "next/image";
import { Reveal } from "./Reveal";
import { stories, verifiedResults } from "@/lib/results";
import { getProject } from "@/lib/projects";
import { usd, num } from "@/lib/roi";

export function StoryList() {
  return (
    <div className="space-y-24 md:space-y-32">
      {stories.map((s, i) => {
        const p = getProject(s.slug)!;
        return (
          <article key={s.slug} className="group grid items-center gap-10 md:grid-cols-12 md:gap-14">
            <Reveal image className={`md:col-span-7 ${i % 2 ? "md:order-2 md:col-start-6" : ""}`}>
              <Link href={`/work/${p.slug}`} aria-label={`View ${p.name} case study`} className="block">
                <div className="frame">
                  <div className="zoom-img relative aspect-[1440/900] overflow-hidden bg-graphite">
                    <Image src={p.desktop} alt={p.alt} fill sizes="(min-width:768px) 56vw, 100vw" className="object-cover object-top" />
                  </div>
                </div>
              </Link>
            </Reveal>
            <Reveal delay={100} className={`md:col-span-5 ${i % 2 ? "md:order-1 md:col-start-1" : ""}`}>
              <p className="eyebrow text-ember">
                Story {String(i + 1).padStart(2, "0")} / {p.industry}
              </p>
              <h3 className="display-md mt-4">{s.headline}</h3>
              <dl className="mt-6 space-y-5 text-[0.95rem] leading-relaxed">
                <div>
                  <dt className="eyebrow text-stone">The challenge</dt>
                  <dd className="mt-1 text-ink/75">{s.challenge}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-stone">How we made it stand out</dt>
                  <dd className="mt-1 text-ink/75">{s.standout}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-stone">What we delivered</dt>
                  <dd className="mt-1 text-ink/75">{s.delivered}</dd>
                </div>
              </dl>
              <Link href={`/work/${p.slug}`} className="ulink mt-6 inline-block text-sm font-semibold uppercase tracking-[0.08em] hover:text-ember">
                Full case study →
              </Link>
            </Reveal>
          </article>
        );
      })}
    </div>
  );
}

const fmt = (v: number, u: "usd" | "count" | "percent") => (u === "usd" ? usd(v) : u === "percent" ? `${num(v, 1)}%` : num(v, 0));

/** Renders only when verified, client-approved results exist in src/lib/results.ts. */
export function VerifiedResults() {
  if (!verifiedResults.length) return null;
  return (
    <section className="section-night py-24 md:py-36" aria-labelledby="vr-h">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow text-ember">Client results</p>
          <h2 id="vr-h" className="display-lg mt-4 max-w-[16ch]">
            Measured outcomes.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {verifiedResults.map((r) => {
            const pct = r.before > 0 ? ((r.after - r.before) / r.before) * 100 : null;
            return (
              <Reveal key={r.client + r.metricLabel} className="border border-line p-8">
                <p className="eyebrow text-stone">
                  {r.client} / {r.industry}
                </p>
                <p className="mt-4 text-lg">{r.summary}</p>
                <p className="eyebrow mt-8 text-stone">
                  {r.metricLabel}, {r.period}
                </p>
                <div className="mt-3 space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="w-14 text-xs text-stone">Before</span>
                    <span className="h-3 rounded-full bg-paper/40" style={{ width: `${(r.before / Math.max(r.after, r.before)) * 100}%` }} />
                    <span className="text-sm font-semibold tabular-nums">{fmt(r.before, r.unit)}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-14 text-xs text-stone">After</span>
                    <span className="h-3 rounded-full bg-ember" style={{ width: `${(r.after / Math.max(r.after, r.before)) * 100}%` }} />
                    <span className="text-sm font-semibold tabular-nums">{fmt(r.after, r.unit)}</span>
                  </div>
                </div>
                {pct !== null && <p className="mt-5 text-3xl font-semibold text-ember">{num(pct, 0)}% change</p>}
                {r.investment ? <p className="mt-1 text-sm text-stone">Investment: {usd(r.investment)}</p> : null}
                <p className="mt-4 text-xs text-stone">Source: {r.source}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const steps: [string, string][] = [
  ["Your website", "Clear pages, plain-language answers and expert content that says exactly what you do and for whom."],
  ["Structure", "Headings, schema markup and clean markup that let machines parse your pages without guessing."],
  ["Entity signals", "Consistent name, services and facts across your site and credible places on the web, so you are recognized as one clear entity."],
  ["Retrieval", "AI search tools look for sources that match a question, then favor ones that are clear, consistent and trustworthy."],
  ["The answer", "Your business may be understood, summarized or cited. Nobody can guarantee it, but you can earn eligibility."],
];

export function AiDiscovery() {
  return (
    <section className="section-night relative overflow-hidden py-24 md:py-36" aria-labelledby="ai-h">
      <div className="grid-bg grid-bg-night" aria-hidden="true" />
      <div className="wrap relative">
        <Reveal>
          <p className="eyebrow text-ember">AI discovery</p>
          <h2 id="ai-h" className="display-lg mt-4 max-w-[18ch]">
            How AI discovers your business.
          </h2>
          <p className="lead mt-6 text-paper/70">
            More buyers now ask AI assistants and answer engines who to trust. These systems do not browse like people. They look for clear, structured,
            consistent sources. Here is the path from your website to an AI-generated answer, and where we work on it.
          </p>
        </Reveal>

        <Reveal className="mt-16">
          <svg viewBox="0 0 1000 90" className="hidden h-auto w-full md:block" aria-hidden="true">
            <line x1="40" y1="45" x2="960" y2="45" stroke="var(--c-line)" strokeWidth="2" />
            <line x1="40" y1="45" x2="960" y2="45" stroke="var(--c-accent)" strokeWidth="2" className="flow" />
            {steps.map((_, i) => (
              <g key={i}>
                <circle cx={40 + i * 230} cy="45" r="14" fill="var(--c-ink)" stroke="var(--c-accent)" strokeWidth="2.5" />
                <circle cx={40 + i * 230} cy="45" r="22" fill="var(--c-accent)" fillOpacity="0.28" className="node-on" style={{ ["--d" as string]: `${i * 1.1}s` }} />
                <text x={40 + i * 230} y="50" textAnchor="middle" fontSize="13" fill="var(--c-accent)" fontFamily="var(--font-geist-mono)">
                  {i + 1}
                </text>
              </g>
            ))}
            <circle r="5" cy="45" fill="var(--c-accent)">
              <animateMotion dur="5.5s" repeatCount="indefinite" path="M40,0 L960,0" calcMode="spline" keySplines="0.4 0 0.2 1" keyTimes="0;1" />
            </circle>
          </svg>
        </Reveal>

        <ol className="mt-6 grid gap-8 md:grid-cols-5 md:gap-6">
          {steps.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 80}>
              <h3 className="text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-paper/65">{d}</p>
            </Reveal>
          ))}
        </ol>

        <div className="mt-20 grid gap-px bg-line md:grid-cols-3">
          {[
            ["What we do", "Structured, answer-first content, schema markup, entity consistency and periodic monitoring of how AI tools describe your brand."],
            ["What we never promise", "We do not guarantee citations, rankings or placement in any AI product. These systems change often and are not ours to control."],
            ["Why it also helps SEO", "Clarity, structure and trust signals improve traditional search too, so the work compounds across both channels."],
          ].map(([t, d]) => (
            <div key={t} className="bg-ink p-7">
              <h3 className="eyebrow text-ember">{t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-paper/75">{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-10">
          <Link href="/services/geo" className="ulink text-sm font-semibold uppercase tracking-[0.08em] text-ember">
            Explore GEO and AI search →
          </Link>
        </p>
      </div>
    </section>
  );
}
