import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { RoiCalculator } from "@/components/RoiCalculator";
import { Funnel } from "@/components/Funnel";
import { FinalCta } from "@/components/FinalCta";
import { StoryList, VerifiedResults, AiDiscovery } from "@/components/ResultsSections";
import { ScenarioSections } from "@/components/ScenarioSections";
import { buildMetadata } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Website ROI Calculator and Lead Generation Strategy",
  description:
    "See how a business website supports lead generation and revenue. Use the STAT6 ROI calculator and learn our six-stage acquisition process.",
  path: "/results",
});

const supports = [
  "Customer acquisition",
  "Lead generation",
  "Brand credibility",
  "Sales enquiries",
  "Product discovery",
  "Customer education",
  "Automated lead capture",
  "Search visibility",
  "Marketing campaign performance",
];

export default function ResultsPage() {
  return (
    <>
      <PageHero
        eyebrow="Results and ROI"
        title="Your website is a business investment. Treat it like one."
        intro="Website development is not just paying for design and code. A well-built site works every day to bring in, convince and capture customers. Here is how to think about the return, and how to estimate it for your own business."
        crumbs={[{ name: "Results & ROI", href: "/results" }]}
      />

      <VerifiedResults />

      <section className="section-dark py-20 md:py-28" aria-labelledby="scen-h">
        <div className="wrap">
          <Reveal className="max-w-4xl">
            <p className="eyebrow text-ember">Five situations</p>
            <h2 id="scen-h" className="display-lg mt-4">
              What a better digital foundation can change.
            </h2>
            <p className="lead mt-6 text-paper/70">
              Five common starting points, each with its own numbers. See where the business starts, what we would build, and how the results move.
            </p>
          </Reveal>
        </div>
      </section>
      <ScenarioSections />

      <section className="section-light py-24 md:py-36" aria-labelledby="supports-h">
        <div className="wrap grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="eyebrow text-ember">What a website supports</p>
            <h2 id="supports-h" className="display-md mt-4">
              More than a brochure.
            </h2>
          </Reveal>
          <ul className="grid gap-x-10 md:col-span-7 md:grid-cols-2">
            {supports.map((s, i) => (
              <Reveal as="li" key={s} delay={(i % 2) * 60} className="border-t border-ink/15 py-4 text-lg">
                {s}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Design-led stories from real projects */}
      <section className="section-bone py-24 md:py-36" aria-labelledby="stories-h">
        <div className="wrap">
          <Reveal className="mb-20 max-w-4xl">
            <p className="eyebrow text-ember">Proof of work</p>
            <h2 id="stories-h" className="display-lg mt-4">
              How we make a business stand out.
            </h2>
            <p className="lead mt-6 text-ink/70">
              Projects from our portfolio, and the thinking behind how each one earns attention, builds trust and points visitors to the next step.
            </p>
          </Reveal>
          <StoryList />
        </div>
      </section>


      <AiDiscovery />

      {/* Calculator */}
      <section className="section-light py-24 md:py-36" aria-labelledby="calc-h">
        <div className="wrap">
          <Reveal className="mb-16">
            <p className="eyebrow text-ember">Interactive calculator</p>
            <h2 id="calc-h" className="display-lg mt-4 max-w-[16ch]">
              Model your own numbers.
            </h2>
            <p className="lead mt-6 text-ink/70">
              Adjust the assumptions to match your business. Everything updates as you type. Use conservative numbers and test the ones you are least sure
              about.
            </p>
          </Reveal>
          <RoiCalculator />
        </div>
      </section>

      {/* Lead generation strategy */}
      <section className="section-light border-t border-ink/10 py-24 md:py-36" aria-labelledby="funnel-h">
        <div className="wrap">
          <Reveal className="mb-16 max-w-4xl">
            <p className="eyebrow text-ember">Lead generation strategy</p>
            <h2 id="funnel-h" className="display-lg mt-4">
              A website is the beginning of your sales process.
            </h2>
            <p className="lead mt-6 text-ink/70">
              The goal is not to maximize meaningless traffic. It is to attract the right audience and move them, stage by stage, toward a conversation
              with your business.
            </p>
          </Reveal>
          <Funnel />
        </div>
      </section>

      <FinalCta
        headline="LET'S BUILD A WEBSITE THAT SUPPORTS YOUR BUSINESS GOALS."
        copy="Share your goals and numbers. We will tell you honestly what a website and marketing system can and cannot do for you."
        label="Request a Consultation"
        secondary={{ label: "Get a Website Audit", href: "/contact?service=SEO" }}
      />
    </>
  );
}
