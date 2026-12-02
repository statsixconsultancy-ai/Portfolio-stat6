import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { pillars, getService, services } from "@/lib/services";
import { buildMetadata, SITE_URL } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Services | Website Development, SEO, Ads and AI Marketing",
  description:
    "Explore STAT6 services: website development, web applications, SEO, GEO, Google Ads, Meta Ads, AI marketing and personal branding for US businesses.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="One team for the whole growth system."
        intro="Eight focused services across three pillars. Use them on their own, or combine them so your website, search visibility, advertising and follow-up work together."
        crumbs={[{ name: "Services", href: "/services" }]}
      />
      {pillars.map((p, pi) => (
        <section key={p.name} className={`${pi % 2 === 0 ? "section-light" : "section-bone"} py-20 md:py-32`} aria-labelledby={`pillar-${p.name}`}>
          <div className="wrap grid gap-12 md:grid-cols-12">
            <Reveal className="md:col-span-4">
              <p className="eyebrow text-ember">{p.line}</p>
              <h2 id={`pillar-${p.name}`} className="display-lg mt-4">
                {p.name}
              </h2>
              <p className="mt-6 max-w-xs leading-relaxed text-ink/70">{p.text}</p>
            </Reveal>
            <div className="md:col-span-8">
              {p.slugs.map((slug, i) => {
                const s = getService(slug)!;
                return (
                  <Reveal key={slug} delay={i * 60}>
                    <Link href={`/services/${slug}`} className="group grid gap-3 border-t border-ink/20 py-8 last:border-b md:grid-cols-12 md:gap-6">
                      <h3 className="text-2xl font-semibold tracking-tight transition-colors group-hover:text-ember md:col-span-5">{s.name}</h3>
                      <p className="text-ink/70 md:col-span-6">{s.short}</p>
                      <span aria-hidden="true" className="text-xl transition-transform group-hover:translate-x-1 md:col-span-1 md:text-right">
                        →
                      </span>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      ))}
      <FinalCta
        headline="NOT SURE WHICH SERVICE YOU NEED?"
        copy="Describe your goals and we will recommend the smallest set of services that can reach them."
        label="Request a Consultation"
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: services.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: s.name,
            url: `${SITE_URL}/services/${s.slug}`,
          })),
        }}
      />
    </>
  );
}
