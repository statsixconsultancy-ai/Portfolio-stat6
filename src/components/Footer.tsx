import Link from "next/link";
import { Logo } from "./Logo";
import { CONTACT_EMAIL, PARENT_URL, whatsappLink, socialLinks } from "@/lib/site";

const serviceLinks = [
  ["Website Development", "/services/website-development"],
  ["Web Applications", "/services/web-application-development"],
  ["SEO & GEO", "/services/seo"],
  ["Google Ads", "/services/google-ads"],
  ["Meta Ads", "/services/meta-ads"],
  ["AI Marketing", "/services/ai-marketing"],
  ["Personal Branding", "/services/personal-branding"],
];
const companyLinks = [
  ["About", "/about"],
  ["Our Work", "/work"],
  ["Our Approach", "/our-approach"],
  ["Contact", "/contact"],
];

export function Footer() {
  return (
    <footer className="section-night">
      <div className="wrap grid gap-14 py-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo invert height={40} />
          <p className="mt-6 max-w-sm leading-relaxed text-paper/70">
            STAT6 is a digital technology and growth partner. We help businesses build stronger digital foundations through website
            development, application engineering, search visibility, digital advertising and AI-powered marketing.
          </p>
          <p className="mt-8 text-sm text-paper/70">
            <a className="ulink hover:text-ember" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </p>
          <p className="mt-2 text-sm text-paper/70">
            <a className="ulink hover:text-ember" href={whatsappLink("Hi STAT6, I would like to discuss a project.")} target="_blank" rel="noopener noreferrer">
              Chat with us on WhatsApp
            </a>
          </p>
          <p className="mt-2 text-sm text-paper/70">
            <a className="ulink hover:text-ember" href={PARENT_URL} target="_blank" rel="noopener noreferrer">
              Official STAT6 website: stat6.si
            </a>
          </p>
          {socialLinks.length > 0 && (
            <ul className="mt-5 flex gap-5 text-sm">
              {socialLinks.map((s) => (
                <li key={s.href}>
                  <a className="ulink" href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-label="Services" className="md:col-span-3">
          <h2 className="eyebrow text-stone">Services</h2>
          <ul className="mt-5 space-y-3">
            {serviceLinks.map(([l, h]) => (
              <li key={h}>
                <Link href={h} className="ulink text-paper/85 hover:text-ember">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company" className="md:col-span-2">
          <h2 className="eyebrow text-stone">Company</h2>
          <ul className="mt-5 space-y-3">
            {companyLinks.map(([l, h]) => (
              <li key={h}>
                <Link href={h} className="ulink text-paper/85 hover:text-ember">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Legal" className="md:col-span-2">
          <h2 className="eyebrow text-stone">Other</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <Link href="/results" className="ulink text-paper/85 hover:text-ember">
                Results &amp; ROI
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="ulink text-paper/85 hover:text-ember">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="ulink text-paper/85 hover:text-ember">
                Terms of Service
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="wrap border-t border-line py-6 pb-24 text-xs text-stone sm:pb-6">
        <p>&copy; {new Date().getFullYear()} STAT6. All rights reserved.</p>
        <p className="mt-2">
          Designed and built by{" "}
          <a href="https://www.linkedin.com/in/aarupadaiyarkj/" target="_blank" rel="noopener noreferrer author" className="underline underline-offset-4 transition-colors hover:text-ember">
            Aarupadaiyar
          </a>
        </p>
      </div>
    </footer>
  );
}
