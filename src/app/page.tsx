import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { BrowserFrame, PhoneFrame } from "@/components/BrowserFrame";
import { ProjectRow } from "@/components/ProjectRow";
import { Journey } from "@/components/Journey";
import { FinalCta } from "@/components/FinalCta";
import { Marquee } from "@/components/Marquee";
import { RoiChart, FunnelBars } from "@/components/Charts";
import { exampleScenario } from "@/lib/roi";
import { pillars, getService } from "@/lib/services";
import { projects, getProject } from "@/lib/projects";
import { buildMetadata } from "@/lib/site";

export const metadata = buildMetadata({
  title: "STAT6 | Website Development, SEO and AI Marketing Agency",
  description:
    "STAT6 builds business growth engines: custom website development, web applications, SEO, GEO, Google Ads, Meta Ads and AI marketing for US businesses.",
  path: "/",
});

const problems = [
  "Websites that look attractive but generate no inquiries.",
  "Poor search engine visibility.",
  "Visitors who leave without taking action.",
  "Weak positioning and unclear messaging.",
  "Advertising campaigns that generate clicks without qualified leads.",
  "No proper lead capture or follow-up system.",
];

const why: [string, string][] = [
  ["Strategy-led execution", "Every decision starts from your business goals, not a template."],
  ["Custom digital experiences", "Original design and engineering built for your audience."],
  ["Performance-focused development", "Fast pages that hold attention and rank better."],
  ["Search visibility built in", "Structure, metadata and speed are part of the foundation."],
  ["Conversion-oriented design", "Clear paths from first visit to qualified inquiry."],
  ["Integrated marketing and automation", "Ads, search and follow-up working as one system."],
  ["Clear communication", "Plain language, defined milestones, no surprises."],
  ["Continuous optimization", "We keep improving based on real behavior."],
];

export default function Home() {
  const hero = getProject("x6")!;
  return (
    <>
      {/* 1. HERO */}
      <section className="section-dark relative overflow-hidden pb-24 pt-32 md:pt-44" aria-labelledby="hero-h">
        <div className="grid-bg" aria-hidden="true" />
        <div className="wrap relative text-center">
          <p className="eyebrow mx-auto flex max-w-xs items-center justify-center gap-2 text-center text-paper/60 sm:max-w-none">
            <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-ember" />
            Digital technology and growth partner
          </p>
          <h1 id="hero-h" className="display mx-auto mt-8 max-w-[16ch]">
            <span className="rise" style={{ ["--d" as string]: "0ms" }}>
              Your website should
            </span>{" "}
            <span className="rise" style={{ ["--d" as string]: "120ms" }}>
              generate business.
            </span>{" "}
            <span className="rise serif-accent text-ember" style={{ ["--d" as string]: "260ms" }}>
              Not just compliments.
            </span>
          </h1>
          <p className="lead mx-auto mt-8 text-paper/70">
            We build digital experiences that attract the right audience, establish trust and turn website visitors into qualified business
            opportunities.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <ButtonLink href="/contact">Discuss Your Project</ButtonLink>
            <ButtonLink href="/work" variant="ghost-dark">
              Explore Our Work
            </ButtonLink>
          </div>
        </div>
        <div className="wrap relative mt-20 md:mt-28">
          <Reveal image>
            <div className="relative mx-auto max-w-6xl">
              <BrowserFrame src={hero.desktop} alt={hero.alt} host={hero.host} priority sizes="(min-width:1280px) 1150px, 96vw" />
              <div className="absolute -bottom-10 right-3 hidden w-[17%] min-w-[120px] sm:block md:-right-6">
                <PhoneFrame src={hero.mobile} alt="Mobile view of the X6 website" sizes="200px" />
              </div>
              {/* Floating labels: descriptive only, no invented numbers */}
              <div className="floaty absolute -left-3 top-[22%] hidden items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-xs font-semibold shadow-lg md:flex lg:-left-8" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-ember" /> Search-ready structure
              </div>
              <div className="floaty absolute -left-2 bottom-[18%] hidden items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-xs font-semibold shadow-lg md:flex lg:-left-6" style={{ ["--d" as string]: "-2s" }} aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-lime" /> Clear path to inquiry
              </div>
            </div>
          </Reveal>
          <p className="eyebrow mt-14 text-center text-stone">Real project: {hero.name}. Live at {hero.host}</p>
        </div>
      </section>

      <Marquee />

      {/* 2. BUSINESS PROBLEM */}
      <section className="section-light py-24 md:py-40" aria-labelledby="problem-h">
        <div className="wrap grid gap-14 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <p className="eyebrow text-ember">The problem</p>
            <h2 id="problem-h" className="display-lg mt-5">
              A good-looking website is not enough.
            </h2>
          </Reveal>
          <ul className="md:col-span-5 md:col-start-8 md:pt-8">
            {problems.map((p, i) => (
              <Reveal as="li" key={p} delay={i * 60} className="flex gap-4 border-t border-ink/15 py-4 text-lg">
                <span className="eyebrow mt-1.5 text-ember">{String(i + 1).padStart(2, "0")}</span>
                <span>{p}</span>
              </Reveal>
            ))}
          </ul>
        </div>
        <div className="wrap mt-24 md:mt-36">
          <Reveal>
            <p className="display-md mx-auto max-w-[28ch] text-center !normal-case !tracking-[-0.03em]">
              &ldquo;Your digital presence should work as part of your business, <span className="serif-accent text-ember">not simply exist as an online brochure.</span>&rdquo;
            </p>
          </Reveal>
        </div>
      </section>

      {/* 3. WHAT WE BUILD */}
      <section className="section-dark py-24 md:py-40" aria-labelledby="build-h">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow text-ember">What we do</p>
            <h2 id="build-h" className="display-lg mt-5 max-w-[16ch]">
              Build. Grow. Lead.
            </h2>
          </Reveal>
          <div className="mt-16 border-t border-line">
            {pillars.map((p, i) => (
              <Reveal key={p.name} delay={i * 80}>
                <div className="group grid gap-6 border-b border-line py-10 md:grid-cols-12 md:py-14">
                  <h3 className="text-5xl font-semibold tracking-[-0.04em] transition-colors group-hover:text-ember md:col-span-4 md:text-7xl">{p.name}</h3>
                  <div className="md:col-span-4">
                    <p className="eyebrow text-stone">{p.line}</p>
                    <p className="mt-3 max-w-sm leading-relaxed text-paper/75">{p.text}</p>
                  </div>
                  <ul className="flex flex-wrap content-start gap-x-6 gap-y-2 md:col-span-4 md:justify-end">
                    {p.slugs.map((s) => (
                      <li key={s}>
                        <Link href={`/services/${s}`} className="ulink text-sm font-semibold uppercase tracking-[0.06em] hover:text-ember">
                          {getService(s)!.name} →
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SELECTED WORK */}
      <section className="section-bone py-24 md:py-40" aria-labelledby="work-h">
        <div className="wrap">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-ember">Selected work</p>
              <h2 id="work-h" className="display-lg mt-5">
                Seven projects. All live.
              </h2>
            </div>
            <ButtonLink href="/work" variant="ghost-light">
              All Projects
            </ButtonLink>
          </Reveal>
          <div className="mt-20 space-y-24 md:space-y-36">
            {projects.map((p, i) => (
              <ProjectRow key={p.slug} p={p} flip={i % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. PHILOSOPHY */}
      <section className="section-night relative overflow-hidden py-24 md:py-40" aria-labelledby="phil-h">
        <div className="grid-bg grid-bg-night" aria-hidden="true" />
        <div className="wrap">
          <Reveal>
            <p className="eyebrow text-ember">Our philosophy</p>
            <h2 id="phil-h" className="display-lg mt-5 max-w-[18ch]">
              We build for what happens after the visit.
            </h2>
            <p className="lead mt-8 text-paper/70">
              A digital platform is a connected journey, not a set of pages. Each step has to work for the next one to matter.
            </p>
          </Reveal>
          <div className="mt-20 md:mt-28">
            <Journey />
          </div>
        </div>
      </section>

      {/* 6. RESULTS & ROI */}
      <section className="section-light py-24 md:py-40" aria-labelledby="roi-h">
        <div className="wrap grid gap-14 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <p className="eyebrow text-ember">Results and ROI</p>
            <h2 id="roi-h" className="display-lg mt-5">
              Every digital investment should have a purpose.
            </h2>
            <p className="lead mt-8 text-ink/70">
              A website is not a cost to minimize. It is one part of how your business attracts, convinces and wins customers. Development builds the
              foundation. SEO and advertising bring in qualified visitors. Automation makes sure no inquiry goes cold.
            </p>
            <div className="mt-10">
              <ButtonLink href="/results" variant="ink">
                See How the Numbers Work
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={150} className="md:col-span-5 md:col-start-8">
            <div className="rounded-md border border-ink/15 bg-white p-6 md:p-8">
              <p className="eyebrow text-ember">Modeled scenario, not client data</p>
              <p className="mt-2 text-sm text-ink/60">A $2,500 website, modeled with the transparent formula on the Results page.</p>
              <RoiChart inputs={exampleScenario} className="mt-6 text-ink [--c-ink:#fff] [--c-paper:#0b1a10] [--c-line:#d9dfd0] [--c-stone:#5f6b5c]" />
              <FunnelBars inputs={exampleScenario} className="mt-8 [--c-paper:#0b1a10]" />
            </div>
            <ul className="mt-8 border-t border-ink/20">
              {[
                ["Website development", "Converts attention into inquiries"],
                ["SEO and GEO", "Earns qualified, durable visibility"],
                ["Paid advertising", "Adds demand on a timeline you control"],
                ["Automation", "Speeds up response and follow-up"],
              ].map(([a, b]) => (
                <li key={a} className="border-b border-ink/20 py-5">
                  <p className="font-semibold">{a}</p>
                  <p className="mt-1 text-sm text-ink/60">{b}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 7. WHY STAT6 */}
      <section className="section-charcoal py-24 md:py-40" aria-labelledby="why-h">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow text-ember">Why STAT6</p>
            <h2 id="why-h" className="display-lg mt-5 max-w-[16ch]">
              Technology, marketing and strategy in one team.
            </h2>
          </Reveal>
          <ul className="mt-16 grid gap-x-12 md:grid-cols-2">
            {why.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={(i % 2) * 80} className="grid grid-cols-[3rem_1fr] border-t border-line py-7">
                <span className="eyebrow text-ember">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-xl font-semibold">{t}</h3>
                  <p className="mt-2 text-paper/65">{d}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <FinalCta />
    </>
  );
}
