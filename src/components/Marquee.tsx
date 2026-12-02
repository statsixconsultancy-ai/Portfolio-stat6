const items = [
  "Website Development",
  "Web Applications",
  "SEO",
  "GEO",
  "Google Ads",
  "Meta Ads",
  "AI Marketing",
  "Personal Branding",
];

export function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="marquee overflow-hidden border-y border-line py-5" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <ul key={k} className="flex shrink-0 items-center">
            {row.map((t, i) => (
              <li key={`${k}-${i}`} className="flex items-center whitespace-nowrap font-[family-name:var(--font-display)] text-2xl font-semibold uppercase tracking-tight md:text-4xl">
                <span className="px-6 md:px-10">{t}</span>
                <span className="inline-block h-2 w-2 rounded-full bg-ember" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
