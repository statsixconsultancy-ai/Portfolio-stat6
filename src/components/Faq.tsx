import { JsonLd } from "./JsonLd";

export function Faq({ items, dark = false }: { items: [string, string][]; dark?: boolean }) {
  const rule = dark ? "rule-dark" : "rule-light";
  return (
    <>
      <div className={`border-t ${rule}`}>
        {items.map(([q, a]) => (
          <details key={q} className={`group border-b ${rule} py-6`}>
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-medium md:text-xl [&::-webkit-details-marker]:hidden">
              <span>{q}</span>
              <span aria-hidden="true" className="mt-1 text-2xl leading-none transition-transform duration-300 group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-4 max-w-3xl leading-relaxed opacity-75">{a}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map(([q, a]) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />
    </>
  );
}
