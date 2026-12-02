export type Project = {
  slug: string;
  index: string;
  name: string;
  industry: string;
  url: string;
  host: string;
  oneLine: string;
  overview: string;
  objective: string;
  delivered: string[];
  highlights: string[];
  /** Only list technologies that have been verified. Empty means "to be confirmed". */
  verifiedTech: string[];
  /** Add client-approved, verified outcomes here. Leave empty until data exists. */
  verifiedResults: { label: string; value: string; source: string }[];
  desktop: string;
  /** Scroll-through video of the live site, if recorded. */
  video?: string;
  mobile: string;
  alt: string;
  services: string[];
};

export const projects: Project[] = [
  {
    slug: "x6",
    index: "01",
    name: "X6",
    industry: "Cryptocurrency and blockchain ecosystem",
    url: "https://x6-seven.vercel.app/",
    host: "x6-seven.vercel.app",
    oneLine: "An ecosystem website that explains a blockchain project's identity, technology and community.",
    overview:
      "An ecosystem-focused digital experience designed to communicate the project's identity, vision, technology and ecosystem through a structured website.",
    objective:
      "Give a new blockchain ecosystem a clear, credible home that explains what it is, how it works and where visitors can get involved.",
    delivered: [
      "Visual identity presentation across the site",
      "Ecosystem storytelling and content structure",
      "Structured information architecture",
      "Product and community communication",
    ],
    highlights: ["Visual identity presentation", "Ecosystem storytelling", "Structured information architecture", "Product and community communication"],
    verifiedTech: ["Hosted on Vercel"],
    verifiedResults: [],
    desktop: "/work/x6-desktop.png",
    video: "/work/video/x6.mp4",
    mobile: "/work/x6-mobile.png",
    alt: "Desktop view of the X6 cryptocurrency ecosystem website",
    services: ["web-application-development", "website-development"],
  },
  {
    slug: "indie",
    index: "02",
    name: "indie",
    industry: "AI animation and creative production",
    url: "https://projectindie.online/",
    host: "projectindie.online",
    oneLine: "A cinematic, immersive site built around an interactive 3D environment.",
    overview:
      "An immersive digital experience featuring a 3D environment and cinematic presentation.",
    objective:
      "Present an AI animation and creative production brand through an experience that shows the work's quality instead of describing it.",
    delivered: [
      "Interactive 3D visualization",
      "Creative storytelling structure",
      "Immersive navigation",
      "Visual experience design",
    ],
    highlights: ["Interactive 3D visualization", "Creative storytelling", "Immersive navigation", "Visual experience design"],
    verifiedTech: [],
    verifiedResults: [],
    desktop: "/work/indie-desktop.png",
    video: "/work/video/indie.mp4",
    mobile: "/work/indie-mobile.png",
    alt: "Desktop view of the indie AI animation studio website with a 3D environment",
    services: ["web-application-development", "website-development"],
  },
  {
    slug: "northbeam-infra",
    index: "03",
    name: "Northbeam Infra",
    industry: "Engineering and infrastructure",
    url: "https://north-beam-chi.vercel.app/",
    host: "north-beam-chi.vercel.app",
    oneLine: "An industrial website that presents technical capability through structure and 3D visualization.",
    overview:
      "An industrial digital experience designed to communicate technical capabilities through structured content and interactive visualization.",
    objective:
      "Help an engineering and infrastructure business explain complex capabilities clearly and look as capable online as it is in the field.",
    delivered: [
      "3D industrial visualization",
      "Technical service presentation",
      "Professional business positioning",
      "Structured navigation",
    ],
    highlights: ["3D industrial visualization", "Technical service presentation", "Professional business positioning", "Structured navigation"],
    verifiedTech: ["Hosted on Vercel"],
    verifiedResults: [],
    desktop: "/work/northbeam-desktop.png",
    video: "/work/video/northbeam.mp4",
    mobile: "/work/northbeam-mobile.png",
    alt: "Desktop view of the Northbeam Infra engineering website",
    services: ["website-development", "web-application-development"],
  },
  {
    slug: "stat6-gulf",
    index: "04",
    name: "STAT6 Gulf",
    industry: "Digital technology and marketing",
    url: "https://ae.stat6.si/",
    host: "ae.stat6.si",
    oneLine: "An editorial agency website with market-specific positioning and structured service pages.",
    overview:
      "An editorial-style agency website with structured service communication and market-specific positioning.",
    objective:
      "Present STAT6's services to a regional market with positioning and information architecture designed to turn visits into inquiries.",
    delivered: [
      "Editorial website design",
      "Service presentation",
      "Brand positioning",
      "Conversion-oriented information architecture",
    ],
    highlights: ["Editorial website design", "Service presentation", "Brand positioning", "Conversion-oriented information architecture"],
    verifiedTech: [],
    verifiedResults: [],
    desktop: "/work/stat6-gulf-desktop.png",
    video: "/work/video/stat6-gulf.mp4",
    mobile: "/work/stat6-gulf-mobile.png",
    alt: "Desktop view of the STAT6 Gulf agency website",
    services: ["website-development", "seo", "geo", "ai-marketing"],
  },
  {
    slug: "keshav-home-interiors",
    index: "05",
    name: "Keshav Home Interiors",
    industry: "Interior design",
    url: "https://keshavhome.in/",
    host: "keshavhome.in",
    oneLine: "An image-led website that lets interior projects speak for the studio's design capability.",
    overview:
      "A visually focused digital experience designed to showcase interior projects and communicate design capabilities.",
    objective:
      "Let prospective clients explore finished interiors and understand the studio's design range before they get in touch.",
    delivered: [
      "Visual portfolio presentation",
      "Image-led layouts",
      "Project discovery",
      "Professional service presentation",
    ],
    highlights: ["Visual portfolio presentation", "Image-led layouts", "Project discovery", "Professional service presentation"],
    verifiedTech: [],
    verifiedResults: [],
    desktop: "/work/keshav-desktop.png",
    video: "/work/video/keshav.mp4",
    mobile: "/work/keshav-mobile.png",
    alt: "Desktop view of the Keshav Home Interiors website",
    services: ["website-development", "meta-ads", "google-ads"],
  },
  {
    slug: "arcvale-door-systems",
    index: "06",
    name: "Arcvale Door Systems",
    industry: "Steel door manufacturing",
    url: "https://arcvale.vercel.app/",
    host: "arcvale.vercel.app",
    oneLine: "A product-led manufacturer website with clear categories, technical detail and enquiry pathways.",
    overview:
      "A product-led business website designed to communicate product categories, technical information and enquiry pathways.",
    objective:
      "Give a steel door manufacturer a credible, structured catalog presence that helps buyers find the right product and make an enquiry.",
    delivered: [
      "Product presentation",
      "Technical information architecture",
      "Business credibility",
      "Enquiry-oriented navigation",
    ],
    highlights: ["Product presentation", "Technical information architecture", "Business credibility", "Enquiry-oriented navigation"],
    verifiedTech: ["Hosted on Vercel"],
    verifiedResults: [],
    desktop: "/work/arcvale-desktop.png",
    video: "/work/video/arcvale.mp4",
    mobile: "/work/arcvale-mobile.png",
    alt: "Desktop view of the Arcvale Door Systems steel door manufacturer website",
    services: ["website-development", "seo", "google-ads"],
  },
  {
    slug: "steven-bennett",
    index: "07",
    name: "Steven Bennett",
    industry: "Personal branding and professional identity",
    url: "https://stevenbennett.in/",
    host: "stevenbennett.in",
    oneLine: "A personal website with editorial typography, clear positioning and private blog functionality.",
    overview:
      "A personal website with editorial typography, professional positioning and private blog functionality.",
    objective:
      "Create a single, owned home for a professional identity, with writing and positioning presented in a distinctive editorial style.",
    delivered: [
      "Personal website development",
      "Editorial design",
      "Professional positioning",
      "Blog functionality",
    ],
    highlights: ["Personal website development", "Editorial design", "Professional positioning", "Blog functionality"],
    verifiedTech: [],
    verifiedResults: [],
    desktop: "/work/steven-desktop.png",
    video: "/work/video/steven.mp4",
    mobile: "/work/steven-mobile.png",
    alt: "Desktop view of the Steven Bennett personal website",
    services: ["personal-branding", "website-development"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
