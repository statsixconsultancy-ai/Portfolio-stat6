import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/projects";
import { Reveal } from "./Reveal";

/** Large editorial project preview. `flip` alternates the layout. */
export function ProjectRow({ p, flip = false, dark = false }: { p: Project; flip?: boolean; dark?: boolean }) {
  const mute = dark ? "text-paper/60" : "text-ink/60";
  const rule = dark ? "border-line" : "border-ink/15";
  return (
    <article className={`group grid items-end gap-6 md:grid-cols-12 md:gap-10 ${flip ? "" : ""}`}>
      <Reveal image className={`md:col-span-8 ${flip ? "md:order-2 md:col-start-5" : ""}`}>
        <Link href={`/work/${p.slug}`} aria-label={`View ${p.name} case study`} className="block">
          <div className="frame">
            <div className="frame-bar" aria-hidden="true">
              <span className="frame-dot" />
              <span className="frame-dot" />
              <span className="frame-dot" />
              <span className="frame-url">{p.host}</span>
            </div>
            <div className="zoom-img relative aspect-[1440/900] overflow-hidden bg-graphite">
              <Image src={p.desktop} alt={p.alt} fill sizes="(min-width:768px) 62vw, 100vw" className="object-cover object-top" />
            </div>
          </div>
        </Link>
      </Reveal>
      <Reveal delay={120} className={`md:col-span-4 ${flip ? "md:order-1 md:col-start-1" : ""}`}>
        <div className={`border-t pt-5 ${rule}`}>
          <p className={`eyebrow ${mute}`}>
            {p.index} / {p.industry}
          </p>
          <h3 className="display-md mt-4">{p.name}</h3>
          <p className={`mt-4 max-w-sm leading-relaxed ${mute}`}>{p.oneLine}</p>
          <Link href={`/work/${p.slug}`} className="ulink mt-6 inline-block text-sm font-semibold uppercase tracking-[0.08em] hover:text-ember">
            View Case Study →
          </Link>
        </div>
      </Reveal>
    </article>
  );
}
