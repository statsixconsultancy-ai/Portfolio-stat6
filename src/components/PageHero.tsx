import type { ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";
import { Reveal } from "./Reveal";

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  crumbs: { name: string; href: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="section-dark relative overflow-hidden pb-20 pt-36 md:pb-28 md:pt-44">
      <div className="grid-bg" aria-hidden="true" />
      <div className="wrap relative text-center">
        <Breadcrumbs items={crumbs} center />
        <Reveal>
          <p className="eyebrow mt-14 text-ember">{eyebrow}</p>
          <h1 className="display-lg mx-auto mt-5 max-w-[20ch]">{title}</h1>
          {intro && <p className="lead mx-auto mt-8 text-paper/70">{intro}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
