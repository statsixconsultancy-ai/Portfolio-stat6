import { PageHero } from "@/components/PageHero";
import { CONTACT_EMAIL, buildMetadata } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How STAT6 collects, uses and protects information submitted through this website.",
  path: "/privacy",
});

export default function Privacy() {
  const sections: [string, string][] = [
    ["Information we collect", "When you message us on WhatsApp or email we receive the details you choose to share, such as your name, phone number, company and project description. WhatsApp processes messages under its own terms and privacy policy."],
    ["How we use it", "We use your information to respond to your inquiry, assess whether we can help and communicate about a potential project. We do not sell your personal information."],
    ["Service providers", "We may use service providers (for example messaging, email or hosting) who process data on our behalf."],
    ["Retention", "We keep inquiry information for as long as needed to respond and manage any resulting relationship, then delete or anonymize it."],
    ["Your choices", `You can ask us to access, correct or delete your information at any time by writing to ${CONTACT_EMAIL}.`],
    ["Changes", "We may update this policy. The current version is always published on this page."],
  ];
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy policy" crumbs={[{ name: "Privacy Policy", href: "/privacy" }]} />
      <section className="section-light py-20 md:py-28">
        <div className="wrap max-w-3xl">
          <p className="mb-10 rounded border border-dashed border-ink/30 p-4 text-sm text-ink/65">
            Draft template. Have this policy reviewed by qualified counsel for your jurisdiction and actual data practices before relying on it.
          </p>
          {sections.map(([t, b]) => (
            <div key={t} className="mb-10">
              <h2 className="text-2xl font-semibold">{t}</h2>
              <p className="mt-3 leading-relaxed text-ink/75">{b}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
