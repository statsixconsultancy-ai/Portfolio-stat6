import { PageHero } from "@/components/PageHero";
import { ProjectRow } from "@/components/ProjectRow";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { projects } from "@/lib/projects";
import { buildMetadata, SITE_URL } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Our Work | Website and Web Application Portfolio",
  description:
    "Seven live STAT6 projects across crypto, AI animation, engineering, agency, interior design, manufacturing and personal branding. View each case study.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Real projects. Real websites. Live today."
        intro="Seven digital experiences we have designed and built. Every preview comes from the live site. Open a case study to see the objective, what we delivered and the full interface."
        crumbs={[{ name: "Our Work", href: "/work" }]}
      />
      <section className="section-bone py-24 md:py-36" aria-label="Project portfolio">
        <div className="wrap space-y-28 md:space-y-44">
          {projects.map((p, i) => (
            <ProjectRow key={p.slug} p={p} flip={i % 2 === 1} />
          ))}
        </div>
        <div className="wrap mt-28">
          <p className="max-w-2xl border-t border-ink/20 pt-6 text-sm leading-relaxed text-ink/60">
            We publish verified outcomes only with client approval. Where results data is not yet available, each case study says so and focuses on the
            work itself: the objective, design approach and technical execution.
          </p>
        </div>
      </section>
      <FinalCta
        headline="WANT YOUR PROJECT HERE NEXT?"
        copy="Tell us what you are building and what it needs to achieve."
        label="Discuss Your Project"
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: projects.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.name,
            url: `${SITE_URL}/work/${p.slug}`,
          })),
        }}
      />
    </>
  );
}
