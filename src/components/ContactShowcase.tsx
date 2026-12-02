import Link from "next/link";
import { BrowserFrame } from "./BrowserFrame";
import { projects } from "@/lib/projects";

const picks = ["northbeam-infra", "stat6-gulf", "arcvale-door-systems"];

/** Real previews of live projects, shown beside the inquiry form. */
export function ContactShowcase() {
  const list = picks.map((s) => projects.find((p) => p.slug === s)!);
  return (
    <div className="mt-14">
      <p className="eyebrow text-stone">Recent work, live today</p>
      <ul className="mt-5 space-y-8">
        {list.map((p) => (
          <li key={p.slug}>
            <Link href={`/work/${p.slug}`} className="group block" aria-label={`View ${p.name} case study`}>
              <BrowserFrame src={p.desktop} alt={p.alt} host={p.host} sizes="(min-width:1024px) 36vw, 100vw" />
              <p className="mt-3 flex items-baseline justify-between gap-4 text-sm">
                <span className="font-semibold">{p.name}</span>
                <span className="eyebrow text-stone transition-colors group-hover:text-ember">View case study →</span>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
