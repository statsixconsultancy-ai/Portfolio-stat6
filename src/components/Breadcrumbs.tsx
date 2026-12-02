import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { SITE_URL } from "@/lib/site";

export function Breadcrumbs({ items, center = false }: { items: { name: string; href: string }[]; center?: boolean }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="eyebrow text-stone">
        <ol className={`flex flex-wrap items-center gap-x-2 gap-y-1 ${center ? "justify-center" : ""}`}>
          {all.map((it, i) => (
            <li key={it.href} className="flex items-center gap-2">
              {i < all.length - 1 ? (
                <>
                  <Link href={it.href} className="ulink hover:text-paper">
                    {it.name}
                  </Link>
                  <span aria-hidden="true">/</span>
                </>
              ) : (
                <span aria-current="page" className="text-paper">
                  {it.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((it, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: it.name,
            item: `${SITE_URL}${it.href === "/" ? "" : it.href}`,
          })),
        }}
      />
    </>
  );
}
