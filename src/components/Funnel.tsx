import { Reveal } from "./Reveal";

const stages: { name: string; tag: string; text: string; tools: string }[] = [
  {
    name: "Attract",
    tag: "01",
    text: "Bring qualified visitors to the site, not just any traffic.",
    tools: "SEO, GEO, Google Ads, Meta Ads, relevant content",
  },
  {
    name: "Engage",
    tag: "02",
    text: "Hold attention with a clear promise, honest positioning and useful information.",
    tools: "Compelling headlines, clear positioning, strong website content",
  },
  {
    name: "Convert",
    tag: "03",
    text: "Give ready visitors an obvious next step that fits where they are in the decision.",
    tools: "Landing pages, CTAs, enquiry forms, consultation booking, clear offers",
  },
  {
    name: "Capture",
    tag: "04",
    text: "Collect lead details cleanly and send them where your team will see them.",
    tools: "Forms and CRM integrations",
  },
  {
    name: "Follow up",
    tag: "05",
    text: "Respond while interest is high and qualify consistently.",
    tools: "Automated emails, lead notifications, qualification and follow-up workflows",
  },
  {
    name: "Optimize",
    tag: "06",
    text: "Learn from real behavior and improve the weakest stage first.",
    tools: "Traffic, engagement, lead quality, conversion rates, campaign performance",
  },
];

export function Funnel() {
  return (
    <ol className="space-y-2" aria-label="Lead generation funnel">
      {stages.map((s, i) => (
        <Reveal as="li" key={s.name} delay={i * 70}>
          <div
            className="relative grid items-center gap-x-8 gap-y-2 py-6 md:grid-cols-12"
            style={{ ["--w" as string]: `${100 - i * 9}%` }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 hidden bg-ink md:block"
              style={{ width: `calc(var(--w))`, opacity: 0.045 + (5 - i) * 0.012 }}
            />
            <div className="relative md:col-span-3">
              <p className="eyebrow text-ember">Stage {s.tag}</p>
              <h3 className="mt-2 text-3xl font-semibold uppercase tracking-tight md:pl-5">{s.name}</h3>
            </div>
            <p className="relative md:col-span-5">{s.text}</p>
            <p className="eyebrow relative leading-relaxed text-ink/60 md:col-span-4">{s.tools}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
