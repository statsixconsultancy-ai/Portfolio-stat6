import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { ButtonLink } from "@/components/Button";
import { ProjectRow } from "@/components/ProjectRow";
import { JsonLd } from "@/components/JsonLd";
import { getService, services } from "@/lib/services";
import { getProject } from "@/lib/projects";
import { buildMetadata, PARENT_URL, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return buildMetadata({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const related = s.projects.map((p) => getProject(p)!).filter(Boolean);
  const others = services.filter((x) => x.slug !== s.slug);

  return (
    <>
      <PageHero
        eyebrow={`${s.pillar} / ${s.name}`}
        title={s.headline}
        intro={s.intro}
        crumbs={[
          { name: "Services", href: "/services" },
          { name: s.name, href: `/services/${s.slug}` },
        ]}
      >
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink href={`/contact?service=${encodeURIComponent(s.ctaService)}`}>{s.ctaLabel}</ButtonLink>
          <ButtonLink href="/work" variant="ghost-dark">
            See Our Work
          </ButtonLink>
        </div>
      </PageHero>

      {/* Problems */}
      <section className="section-light py-24 md:py-36" aria-labelledby="problems-h">
        <div className="wrap grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="eyebrow text-ember">The problem</p>
            <h2 id="problems-h" className="display-md mt-4">
              What this solves
            </h2>
          </Reveal>
          <ul className="md:col-span-7">
            {s.problems.map((p, i) => (
              <Reveal as="li" key={p} delay={i * 60} className="flex gap-5 border-t border-ink/15 py-5 text-lg last:border-b">
                <span className="eyebrow mt-1.5 text-ember">{String(i + 1).padStart(2, "0")}</span>
                {p}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Deliverables */}
      <section className="section-dark py-24 md:py-36" aria-labelledby="deliv-h">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow text-ember">Deliverables</p>
            <h2 id="deliv-h" className="display-lg mt-4 max-w-[16ch]">
              What you get
            </h2>
          </Reveal>
          <ul className="mt-14 grid gap-x-14 md:grid-cols-2">
            {s.deliverables.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={(i % 2) * 70} className="border-t border-line py-6">
                <h3 className="text-xl font-semibold">{t}</h3>
                <p className="mt-2 text-paper/65">{d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="section-bone py-24 md:py-36" aria-labelledby="proc-h">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow text-ember">Process</p>
            <h2 id="proc-h" className="display-lg mt-4 max-w-[16ch]">
              How we execute
            </h2>
          </Reveal>
          <ol className="mt-14">
            {s.process.map(([t, d], i) => (
              <Reveal as="li" key={t} className="grid gap-3 border-t border-ink/20 py-7 last:border-b md:grid-cols-12 md:gap-6">
                <span className="eyebrow text-ember md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-2xl font-semibold tracking-tight md:col-span-4">{t}</h3>
                <p className="text-ink/70 md:col-span-7">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Related work */}
      <section className="section-light py-24 md:py-36" aria-labelledby="rel-h">
        <div className="wrap">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-ember">Related work</p>
              <h2 id="rel-h" className="display-lg mt-4">
                Projects in this area
              </h2>
            </div>
            <Link href="/work" className="ulink text-sm font-semibold uppercase tracking-[0.08em] hover:text-ember">
              All projects →
            </Link>
          </Reveal>
          <div className="mt-16 space-y-24">
            {related.map((p, i) => (
              <ProjectRow key={p.slug} p={p} flip={i % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-charcoal py-24 md:py-36" aria-labelledby="ben-h">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow text-ember">Business benefits</p>
            <h2 id="ben-h" className="display-lg mt-4 max-w-[16ch]">
              Why it matters
            </h2>
          </Reveal>
          <ul className="mt-14 grid gap-x-10 gap-y-2 md:grid-cols-4">
            {s.benefits.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 70} className="border-t border-ember pt-6">
                <h3 className="text-xl font-semibold">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/65">{d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-light py-24 md:py-36" aria-labelledby="faq-h">
        <div className="wrap grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="eyebrow text-ember">FAQ</p>
            <h2 id="faq-h" className="display-md mt-4">
              Common questions
            </h2>
          </Reveal>
          <div className="md:col-span-8">
            <Faq items={s.faqs} />
          </div>
        </div>
      </section>

      {/* More services */}
      <section className="section-bone py-16" aria-label="Other services">
        <div className="wrap">
          <p className="eyebrow text-ink/60">Other services</p>
          <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`} className="ulink text-sm font-semibold uppercase tracking-[0.06em] hover:text-ember">
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta
        headline={`READY TO TALK ABOUT ${s.name.toUpperCase()}?`}
        copy="Tell us about your business and goals. We will reply with a clear view of scope, approach and next steps."
        label={s.ctaLabel}
        href={`/contact?service=${encodeURIComponent(s.ctaService)}`}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          description: s.metaDescription,
          serviceType: s.keywordNote,
          provider: { "@type": "Organization", name: "STAT6", url: PARENT_URL },
          areaServed: { "@type": "Country", name: "United States" },
          url: `${SITE_URL}/services/${s.slug}`,
        }}
      />
    </>
  );
}
