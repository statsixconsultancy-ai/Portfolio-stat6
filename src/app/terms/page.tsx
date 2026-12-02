import { PageHero } from "@/components/PageHero";
import { buildMetadata } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Terms of Service",
  description: "Terms governing use of the STAT6 website.",
  path: "/terms",
});

export default function Terms() {
  const sections: [string, string][] = [
    ["Use of this website", "This website is provided for general information about STAT6 services. By using it you agree to use it lawfully and not to interfere with its operation."],
    ["No guarantee of results", "Examples, projections and calculators on this site are illustrative. They are not predictions or guarantees of business results. Search rankings, AI citations, leads and revenue depend on many factors outside our control."],
    ["Project engagements", "Services are provided under a separate written agreement that defines scope, fees, timelines and ownership. Nothing on this website forms a contract."],
    ["Third-party sites", "Portfolio pages link to third-party websites that belong to their respective owners. We are not responsible for their content."],
    ["Intellectual property", "The design and content of this website belong to STAT6 or its licensors. Project names and sites shown belong to their owners."],
    ["Changes", "We may update these terms from time to time. Continued use means you accept the updated terms."],
  ];
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of service" crumbs={[{ name: "Terms of Service", href: "/terms" }]} />
      <section className="section-light py-20 md:py-28">
        <div className="wrap max-w-3xl">
          <p className="mb-10 rounded border border-dashed border-ink/30 p-4 text-sm text-ink/65">
            Draft template. Have these terms reviewed by qualified counsel before relying on them.
          </p>
          {sections.map(([t, b]) => (
            <div key={t} className="mb-10">
              <h2 className="text-2xl font-semibold">{t}</h2>
              <p className="mt-3 leading-relaxed text-ink/75">{b}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
