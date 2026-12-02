import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { FinalCta } from "@/components/FinalCta";
import { pillars } from "@/lib/services";
import { buildMetadata, PARENT_URL } from "@/lib/site";

export const metadata = buildMetadata({
  title: "About STAT6 | Technology, Marketing and Strategy",
  description:
    "STAT6 is a digital technology and growth agency combining website and application development, digital marketing and personal branding for real business objectives.",
  path: "/about",
});

const beliefs: [string, string][] = [
  ["Business first", "We start with what the business needs to achieve, then choose the technology and channels that serve it."],
  ["Honest about results", "We do not promise rankings, citations or revenue. We promise careful work and transparent reporting."],
  ["Integrated by default", "Design, development, search, advertising and automation are planned together so they reinforce each other."],
  ["Plain language", "No jargon for its own sake. You should always understand what we are doing and why."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About STAT6"
        title="We bring technology, marketing and strategy together."
        crumbs={[{ name: "About", href: "/about" }]}
      />

      <section className="section-light py-24 md:py-36" aria-labelledby="who-h">
        <div className="wrap grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="eyebrow text-ember">Who we are</p>
            <h2 id="who-h" className="display-md mt-4">
              A digital technology and growth agency.
            </h2>
          </Reveal>
          <Reveal delay={100} className="md:col-span-7">
            <p className="text-2xl leading-snug md:text-3xl">
              STAT6 is a digital technology and growth agency helping businesses build stronger online foundations. We combine website and application
              development, digital marketing and personal branding to create digital experiences that serve real business objectives.
            </p>
            <p className="mt-8 max-w-2xl leading-relaxed text-ink/70">
              Most businesses end up with a website from one vendor, ads from another and no one responsible for how it all fits together. We work as one
              team across the whole system, so your site, your visibility and your follow-up are designed to support each other.
            </p>
            <p className="mt-6 text-sm text-ink/60">
              STAT6 is also at{" "}
              <a href={PARENT_URL} target="_blank" rel="noopener noreferrer" className="ulink text-ink hover:text-ember">
                stat6.si
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-dark py-24 md:py-36" aria-labelledby="cap-h">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow text-ember">Capabilities</p>
            <h2 id="cap-h" className="display-lg mt-4">
              Build. Grow. Lead.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-px bg-line md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.name} delay={i * 80} className="bg-ink p-8 md:p-10">
                <h3 className="text-5xl font-semibold tracking-[-0.04em]">{p.name}</h3>
                <p className="mt-5 text-paper/70">{p.text}</p>
                <Link href="/services" className="ulink mt-6 inline-block text-sm font-semibold uppercase tracking-[0.06em] text-ember">
                  Explore services →
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-bone py-24 md:py-36" aria-labelledby="phil-h">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow text-ember">Philosophy</p>
            <h2 id="phil-h" className="display-lg mt-4 max-w-[16ch]">
              What we believe.
            </h2>
          </Reveal>
          <dl className="mt-14 grid gap-x-12 md:grid-cols-2">
            {beliefs.map(([t, d], i) => (
              <Reveal key={t} delay={(i % 2) * 70} className="border-t border-ink/20 py-8">
                <dt className="text-2xl font-semibold">{t}</dt>
                <dd className="mt-3 text-ink/70">{d}</dd>
              </Reveal>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap gap-6 text-sm font-semibold uppercase tracking-[0.06em]">
            <Link href="/our-approach" className="ulink hover:text-ember">
              Our approach →
            </Link>
            <Link href="/work" className="ulink hover:text-ember">
              Our work →
            </Link>
          </div>
        </div>
      </section>

      <FinalCta headline="LET'S TALK ABOUT YOUR BUSINESS." copy="Tell us about your goals and where you want to go next." label="Talk to Our Team" />
    </>
  );
}
