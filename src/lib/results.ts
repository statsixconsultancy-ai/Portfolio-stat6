/**
 * VERIFIED CLIENT RESULTS
 * Add an entry here ONLY when the client has approved the figures and you can source them
 * (analytics export, invoices, CRM report). Entries render automatically as a before/after
 * chart on /results. Leave the array empty until real, approved data exists.
 */
export type VerifiedResult = {
  client: string; // or "Confidential client, industry" if the name cannot be shared
  industry: string;
  period: string; // e.g. "6 months"
  investment?: number; // USD, optional
  metricLabel: string; // e.g. "Annual revenue"
  before: number;
  after: number;
  unit: "usd" | "count" | "percent";
  source: string; // e.g. "Client-reported, approved 2026-01-15"
  summary: string;
};

export const verifiedResults: VerifiedResult[] = [];

/** Design-led stories built only from deliverables we can verify on each live project. */
export type Story = {
  slug: string; // project slug
  headline: string;
  challenge: string;
  standout: string;
  delivered: string;
};

export const stories: Story[] = [
  {
    slug: "northbeam-infra",
    headline: "Making heavy infrastructure feel precise",
    challenge:
      "Engineering and infrastructure work is hard to explain to people outside the field, and most sites in the category look interchangeable.",
    standout:
      "We turned the company's capability into an interactive 3D industrial visualization, so visitors see what the business does before they read about it, then supported it with structured, plain-language service pages.",
    delivered: "3D industrial visualization, technical service presentation, professional positioning, structured navigation.",
  },
  {
    slug: "arcvale-door-systems",
    headline: "Giving a manufacturer a catalog buyers can trust",
    challenge:
      "Steel door buyers compare specifications and credibility before they ever make an enquiry. A thin brochure site loses that comparison.",
    standout:
      "Product categories and technical information are organized so a buyer can find the right door quickly, and every path ends at a clear enquiry action.",
    delivered: "Product presentation, technical information architecture, business credibility, enquiry-oriented navigation.",
  },
  {
    slug: "indie",
    headline: "Showing an animation studio instead of describing it",
    challenge:
      "A creative production studio is judged on taste. Standard portfolio templates make every studio look the same.",
    standout:
      "The site is built as a cinematic 3D city that visitors explore, so the experience itself demonstrates the studio's craft.",
    delivered: "Interactive 3D visualization, creative storytelling, immersive navigation, visual experience design.",
  },
  {
    slug: "steven-bennett",
    headline: "A personal brand with an editorial voice",
    challenge:
      "Professionals are researched online before they are hired. A profile page alone rarely communicates point of view.",
    standout:
      "Editorial typography and a restrained layout let the writing and positioning carry the credibility, with blog functionality to keep publishing.",
    delivered: "Personal website development, editorial design, professional positioning, blog functionality.",
  },
  {
    slug: "keshav-home-interiors",
    headline: "Letting finished interiors do the selling",
    challenge:
      "Interior design is a visual purchase. Small images and heavy text undersell the work.",
    standout:
      "Image-led layouts put finished projects first, with simple discovery so prospective clients can browse by what they like.",
    delivered: "Visual portfolio presentation, image-led layouts, project discovery, professional service presentation.",
  },
];
