import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BrowserFrame, PhoneFrame } from "@/components/BrowserFrame";
import { LivePreview } from "@/components/LivePreview";
import { Reveal } from "@/components/Reveal";
import { FinalCta } from "@/components/FinalCta";
import { ButtonLink } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { getProject, projects } from "@/lib/projects";
import { getService } from "@/lib/services";
import { buildMetadata, PARENT_URL, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return buildMetadata({
    title: `${p.name} Case Study | ${p.industry}`,
    description: `${p.oneLine} A STAT6 project in ${p.industry.toLowerCase()}.`,
    path: `/work/${p.slug}`,
  });
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const i = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(i + 1) % projects.length];
  const prev = projects[(i - 1 + projects.length) % projects.length];

  return (
    <>
      <section className="section-dark pb-24 pt-32 md:pt-40">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { name: "Our Work", href: "/work" },
              { name: p.name, href: `/work/${p.slug}` },
            ]}
          />
          <div className="mt-14 grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
            {/* LEFT: anchored information */}
            <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
              <p className="eyebrow text-ember">
                Project {p.index} / {p.industry}
              </p>
              <h1 className="display-lg mt-5">{p.name}</h1>

              <div className="mt-10 space-y-9">
                <div>
                  <h2 className="eyebrow text-stone">Overview</h2>
                  <p className="mt-3 leading-relaxed text-paper/80">{p.overview}</p>
                </div>
                <div>
                  <h2 className="eyebrow text-stone">Business objective</h2>
                  <p className="mt-3 leading-relaxed text-paper/80">{p.objective}</p>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <ButtonLink href={p.url} external>
                  Visit Live Site
                </ButtonLink>
                <ButtonLink href={`/contact?service=${encodeURIComponent("Website Development")}`} variant="ghost-dark">
                  Discuss a Similar Project
                </ButtonLink>
              </div>
            </div>

            {/* RIGHT: visual experience */}
            <div className="space-y-12 lg:col-span-7">
              <Reveal image>
                <BrowserFrame src={p.desktop} video={p.video} alt={p.alt} host={p.host} priority sizes="(min-width:1024px) 58vw, 100vw" />
              </Reveal>
              <div className="grid items-start gap-8 sm:grid-cols-12">
                <Reveal className="mx-auto w-full max-w-[210px] sm:col-span-4 sm:max-w-none">
                  <PhoneFrame src={p.mobile} alt={`Mobile view of the ${p.name} website`} sizes="(min-width:640px) 22vw, 70vw" />
                  <p className="eyebrow mt-4 text-stone">Mobile view</p>
                </Reveal>
                <Reveal delay={100} className="sm:col-span-8">
                  <p className="eyebrow text-stone">Live preview</p>
                  <p className="mt-3 text-paper/70">
                    The captures above come from the live site at {p.host}. Load the interactive preview below to browse it here.
                  </p>
                  <div className="[&_.btn]:border-paper/35 [&_.btn]:text-paper [&_p]:text-paper/50">
                    <LivePreview url={p.url} name={p.name} />
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
          <div className="mt-20 grid gap-12 border-t border-line pt-12 md:grid-cols-3">
                <div>
                  <h2 className="eyebrow text-stone">What we delivered</h2>
                  <ul className="mt-3 divide-y divide-line border-y border-line">
                    {p.delivered.map((d) => (
                      <li key={d} className="py-2.5 text-paper/85">
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className="eyebrow text-stone">Technologies used</h2>
                  {p.verifiedTech.length ? (
                    <p className="mt-3 text-paper/80">{p.verifiedTech.join(", ")}</p>
                  ) : (
                    <p className="mt-3 border border-dashed border-line p-3 text-sm text-paper/50">
                      Stack details to be added once verified.
                    </p>
                  )}
                </div>
                <div>
                  <h2 className="eyebrow text-stone">Business impact and verified results</h2>
                  {p.verifiedResults.length ? (
                    <dl className="mt-3 divide-y divide-line border-y border-line">
                      {p.verifiedResults.map((r) => (
                        <div key={r.label} className="py-3">
                          <dt className="text-sm text-paper/60">{r.label}</dt>
                          <dd className="text-2xl font-semibold">{r.value}</dd>
                          <dd className="text-xs text-paper/40">Source: {r.source}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <p className="mt-3 border border-dashed border-line p-3 text-sm text-paper/50">
                      Verified results pending. We add outcomes only when the client has approved the data and its source.
                    </p>
                  )}
                </div>
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="section-light py-20 md:py-28" aria-labelledby="rs-h">
        <div className="wrap grid gap-10 md:grid-cols-12">
          <h2 id="rs-h" className="eyebrow text-ember md:col-span-3">
            Related services
          </h2>
          <ul className="md:col-span-9">
            {p.services.map((s) => {
              const sv = getService(s)!;
              return (
                <li key={s}>
                  <Link href={`/services/${s}`} className="group flex items-baseline justify-between gap-6 border-t border-ink/20 py-5 last:border-b">
                    <span className="text-2xl font-semibold tracking-tight transition-colors group-hover:text-ember">{sv.name}</span>
                    <span className="hidden max-w-md text-sm text-ink/60 sm:block">{sv.short}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Prev / next */}
      <section className="section-bone" aria-label="More projects">
        <div className="wrap grid divide-ink/15 md:grid-cols-2 md:divide-x">
          <Link href={`/work/${prev.slug}`} className="group block py-14 md:pr-10">
            <p className="eyebrow text-ink/50">Previous project</p>
            <p className="display-md mt-3 transition-colors group-hover:text-ember">&larr; {prev.name}</p>
          </Link>
          <Link href={`/work/${next.slug}`} className="group block border-t border-ink/15 py-14 text-left md:border-t-0 md:pl-10 md:text-right">
            <p className="eyebrow text-ink/50">Next project</p>
            <p className="display-md mt-3 transition-colors group-hover:text-ember">{next.name} &rarr;</p>
          </Link>
        </div>
      </section>

      <FinalCta
        headline="LET'S BUILD YOUR NEXT PROJECT."
        copy="Tell us about your business, your goals and where you want to go next."
        label="Start a Project"
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: p.name,
          description: p.overview,
          url: `${SITE_URL}/work/${p.slug}`,
          sameAs: p.url,
          creator: { "@type": "Organization", name: "STAT6", url: PARENT_URL },
          genre: p.industry,
        }}
      />
    </>
  );
}
