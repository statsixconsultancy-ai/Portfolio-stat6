import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { FinalCta } from "@/components/FinalCta";
import { buildMetadata } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Our Approach | Strategy-Led Web Development Process",
  description:
    "Our six-stage process: discovery, strategy, design, development, testing and launch, and optimization. Clear milestones, feedback and delivery expectations.",
  path: "/our-approach",
});

const stages: { name: string; goal: string; body: string; you: string }[] = [
  {
    name: "Discovery",
    goal: "Understand the business, audience and objectives.",
    body: "We start with conversations, not templates. We learn how you win customers today, who you want more of, what competitors are doing and how success will be measured.",
    you: "You provide: goals, customer insight, existing assets and access.",
  },
  {
    name: "Strategy",
    goal: "Define the scope, positioning and execution plan.",
    body: "We turn what we learned into a written plan: positioning, sitemap, key messages, features, integrations, timeline and milestones. Nothing is built until the plan is agreed.",
    you: "You approve: scope, priorities and the delivery schedule.",
  },
  {
    name: "Design",
    goal: "Create the visual identity and user experience.",
    body: "We design the experience around how visitors decide. Key pages are designed first, reviewed with you, and refined before development begins.",
    you: "You review: design directions and key page layouts.",
  },
  {
    name: "Development",
    goal: "Build and integrate the solution.",
    body: "Engineers build the approved design with clean, accessible, search-ready code and connect forms, analytics, CRMs and any other systems in scope.",
    you: "You see: working builds on a staging link throughout.",
  },
  {
    name: "Testing and Launch",
    goal: "Validate functionality, performance and quality.",
    body: "We test across devices and browsers, check speed, accessibility and tracking, then launch with a checklist and a rollback plan.",
    you: "You confirm: content accuracy and final sign-off.",
  },
  {
    name: "Optimization",
    goal: "Improve the digital experience based on real data.",
    body: "After launch we review real visitor behavior and lead quality, then improve the pages and campaigns that matter most.",
    you: "You get: regular reviews and a prioritized list of improvements.",
  },
];

const expectations: [string, string][] = [
  ["Communication", "One named point of contact, a shared project channel and a regular update rhythm. Questions get answered in plain language."],
  ["Milestones", "Every project is divided into milestones with defined deliverables, so progress is visible and payment follows progress."],
  ["Feedback", "We ask for consolidated feedback at defined review points. Clear rounds keep timelines predictable and quality high."],
  ["Delivery", "You receive the finished work, the documentation and the access you need. Ownership terms are agreed in writing before work starts."],
];

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Our approach"
        title="Strategy first. Execution with purpose."
        intro="A clear process removes guesswork. Six stages, defined deliverables and honest communication from first call to long-term improvement."
        crumbs={[{ name: "Our Approach", href: "/our-approach" }]}
      />

      <section className="section-light py-24 md:py-36" aria-label="Process stages">
        <div className="wrap">
          <ol>
            {stages.map((s, i) => (
              <Reveal as="li" key={s.name} className="grid gap-6 border-t border-ink/20 py-12 last:border-b md:grid-cols-12 md:gap-10 md:py-16">
                <div className="md:col-span-4">
                  <span className="eyebrow text-ember">Stage {String(i + 1).padStart(2, "0")}</span>
                  <h2 className="display-md mt-3">{s.name}</h2>
                </div>
                <div className="md:col-span-8">
                  <p className="text-xl font-medium md:text-2xl">{s.goal}</p>
                  <p className="mt-5 max-w-2xl leading-relaxed text-ink/70">{s.body}</p>
                  <p className="eyebrow mt-6 text-ink/55">{s.you}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-dark py-24 md:py-36" aria-labelledby="exp-h">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow text-ember">Working together</p>
            <h2 id="exp-h" className="display-lg mt-4 max-w-[16ch]">
              What to expect from us.
            </h2>
          </Reveal>
          <dl className="mt-14 grid gap-x-12 md:grid-cols-2">
            {expectations.map(([t, d], i) => (
              <Reveal key={t} delay={(i % 2) * 70} className="border-t border-line py-8">
                <dt className="text-2xl font-semibold">{t}</dt>
                <dd className="mt-3 text-paper/70">{d}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <FinalCta
        headline="START WITH A CONVERSATION."
        copy="Tell us what you want to achieve and we will map the stages that get you there."
        label="Build Your Digital Strategy"
      />
    </>
  );
}
