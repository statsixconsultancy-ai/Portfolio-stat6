import { Breadcrumbs } from "@/components/Breadcrumbs";
import { WhatsAppCta } from "@/components/WhatsAppCta";
import { ContactShowcase } from "@/components/ContactShowcase";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, whatsappLink, buildMetadata } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Contact | Start a Project with STAT6",
  description:
    "Tell STAT6 what you are building. Request a consultation for website development, SEO, advertising, AI marketing or personal branding.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="section-dark min-h-screen pb-28 pt-32 md:pt-40">
      <div className="wrap">
        <Breadcrumbs items={[{ name: "Contact", href: "/contact" }]} />
        <div className="mt-14 grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-ember">Contact</p>
            <h1 className="display-lg mt-5">Tell us what you&apos;re building.</h1>
            <p className="lead mt-8 text-paper/70">
              Send us a WhatsApp message about your business and goals. We reply with a clear view of scope, approach and next steps.
            </p>
            <ul className="mt-10 space-y-4 border-t border-line pt-8 text-paper/75">
              <li>
                <span className="eyebrow block text-stone">WhatsApp</span>
                <a href={whatsappLink("Hi STAT6, I would like to discuss a project.")} target="_blank" rel="noopener noreferrer" className="ulink hover:text-ember">
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <span className="eyebrow block text-stone">Email</span>
                <a href={`mailto:${CONTACT_EMAIL}`} className="ulink hover:text-ember">
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <span className="eyebrow block text-stone">What happens next</span>
                We read your message and reply on WhatsApp to schedule a conversation if we are a good fit.
              </li>
            </ul>
            <ContactShowcase />
          </div>
          <div className="lg:col-span-7">
            <WhatsAppCta />
          </div>
        </div>
      </div>
    </section>
  );
}
