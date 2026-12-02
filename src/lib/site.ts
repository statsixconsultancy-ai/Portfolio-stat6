import type { Metadata } from "next";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://us.stat6.si").replace(/\/$/, "");
export const PARENT_URL = "https://stat6.si/";
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@stat6.si";
export const SITE_NAME = "STAT6";

/** Configurable budget options, expressed in USD. */
export const BUDGETS = [
  "Under $2,500",
  "$2,500 to $5,000",
  "$5,000 to $10,000",
  "$10,000 to $25,000",
  "$25,000 and above",
  "Not sure yet",
];

export const TIMELINES = ["As soon as possible", "Within 1 to 2 months", "Within 3 to 6 months", "Just exploring"];

export const SERVICE_OPTIONS = [
  "Website Development",
  "Web Application Development",
  "SEO",
  "GEO",
  "Google Ads",
  "Meta Ads",
  "AI Marketing",
  "Personal Branding",
  "Multiple Services",
  "Other",
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services", dropdown: true },
  { href: "/work", label: "Our Work" },
  { href: "/results", label: "Results & ROI" },
  { href: "/our-approach", label: "Our Approach" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** Social links: add only verified profiles here. */
export const socialLinks: { label: string; href: string }[] = [];

export function buildMetadata(opts: { title: string; description: string; path: string; noindex?: boolean }): Metadata {
  const url = `${SITE_URL}${opts.path === "/" ? "" : opts.path}`;
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    robots: opts.noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description },
  };
}

/** WhatsApp contact (international format, digits only). */
export const WHATSAPP_NUMBER = "917305015593";
export const WHATSAPP_DISPLAY = "+91 73050 15593";
export const whatsappLink = (message: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
