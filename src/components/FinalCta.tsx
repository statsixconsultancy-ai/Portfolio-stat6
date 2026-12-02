import { ButtonLink } from "./Button";
import { Reveal } from "./Reveal";

export function FinalCta({
  headline = "READY TO BUILD SOMETHING THAT WORKS?",
  copy = "Tell us about your business, your goals and where you want to go next.",
  label = "Start a Project",
  href = "/contact",
  secondary,
}: {
  headline?: string;
  copy?: string;
  label?: string;
  href?: string;
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="section-night relative overflow-hidden py-28 md:py-44" aria-labelledby="final-cta">
      <div className="wrap text-center">
        <Reveal>
          <p className="eyebrow text-ember">Next step</p>
          <h2 id="final-cta" className="display mx-auto mt-6 max-w-[16ch]">
            {headline}
          </h2>
          <p className="lead mx-auto mt-8 text-paper/70">{copy}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <ButtonLink href={href}>{label}</ButtonLink>
            {secondary && (
              <ButtonLink href={secondary.href} variant="ghost-dark">
                {secondary.label}
              </ButtonLink>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
