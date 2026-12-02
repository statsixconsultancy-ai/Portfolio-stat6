import { Reveal } from "./Reveal";

const steps: [string, string][] = [
  ["Attract", "Bring in relevant visitors through search, ads and useful content."],
  ["Establish credibility", "Show real work, clear positioning and proof that you are serious."],
  ["Communicate value", "Explain the problem you solve and the outcome you deliver."],
  ["Encourage action", "Make the next step obvious, specific and low friction."],
  ["Capture inquiries", "Collect qualified details through forms and booking."],
  ["Support follow-up", "Respond quickly with notifications and automated workflows."],
  ["Measure performance", "Track what produces leads and customers, then improve it."],
];

export function Journey() {
  return (
    <ol className="relative grid gap-0 md:grid-cols-7">
      <li aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 hidden md:block"><Reveal><div className="grow-x h-px bg-ember" style={{ transitionDuration: "2.2s" }} /></Reveal></li>
      {steps.map(([t, d], i) => (
        <Reveal as="li" key={t} delay={i * 80} className="relative border-l border-line pb-10 pl-6 md:border-l-0 md:border-t md:pb-0 md:pl-0 md:pr-5 md:pt-8">
          <span
            aria-hidden="true"
            className="absolute -left-[5px] top-0 h-[9px] w-[9px] rounded-full bg-ember md:-top-[5px] md:left-0"
          />
          <span className="eyebrow text-ember">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-3 text-lg font-semibold leading-tight">{t}</h3>
          <p className="mt-3 text-sm leading-relaxed text-paper/60">{d}</p>
        </Reveal>
      ))}
    </ol>
  );
}
