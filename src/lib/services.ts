export type Pillar = "BUILD" | "GROW" | "LEAD";

export type Service = {
  slug: string;
  name: string;
  short: string;
  pillar: Pillar;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string;
  problems: string[];
  deliverables: [string, string][];
  process: [string, string][];
  benefits: [string, string][];
  faqs: [string, string][];
  projects: string[];
  ctaLabel: string;
  ctaService: string;
  keywordNote: string;
};

export const services: Service[] = [
  {
    slug: "website-development",
    name: "Website Development",
    short: "Business websites designed and engineered to earn trust and produce inquiries.",
    pillar: "BUILD",
    metaTitle: "Website Development Agency | Custom Business Websites",
    metaDescription:
      "STAT6 is a website development agency building custom, fast, search-ready business websites designed around lead generation and conversion.",
    headline: "WEBSITES THAT DO MORE THAN LOOK GOOD.",
    intro:
      "A business website has a job. It has to explain what you do, prove you are credible, and make the next step obvious. We plan information architecture, design, copy, performance and technical SEO as one system, so the finished site is built to produce inquiries instead of simply existing.",
    problems: [
      "The site looks fine but visitors leave without contacting you.",
      "Pages load slowly on phones, which costs you both rankings and patience.",
      "Messaging talks about the company instead of the customer's problem.",
      "The structure was never planned for search, so good pages are hard to find.",
    ],
    deliverables: [
      ["Business website development", "Fully custom sites scoped around your offer, audience and sales process."],
      ["Custom website design", "Original layouts and typography, never a template with swapped text."],
      ["Landing page development", "Focused pages for campaigns, launches and paid traffic."],
      ["E-commerce development", "Product, cart and checkout experiences built for clarity and speed."],
      ["Corporate websites", "Multi-page sites for established companies with clear structure and governance."],
      ["Conversion-focused design", "Layouts, calls to action and forms placed where decisions are made."],
      ["Responsive development", "Consistent, polished experiences across phones, tablets and desktops."],
      ["Performance optimization", "Image, script and rendering work aimed at strong Core Web Vitals."],
      ["Website maintenance", "Updates, monitoring and improvements after launch."],
    ],
    process: [
      ["Discover", "We learn your offer, customers, competitors and what a good inquiry looks like."],
      ["Structure", "Sitemap, page goals and messaging hierarchy are agreed before any design begins."],
      ["Design and build", "Design and development move together so nothing is lost in translation."],
      ["Launch", "Testing across devices, analytics and form tracking, then a controlled release."],
      ["Improve", "We review real behavior and refine pages that are not carrying their weight."],
    ],
    benefits: [
      ["Credibility on first visit", "Clear positioning and polished execution help buyers trust you faster."],
      ["Built to be found", "Semantic structure, metadata and speed are part of the foundation."],
      ["Fewer lost visitors", "Clear paths and focused calls to action reduce drop-off."],
      ["An asset you own", "Clean, documented code you can extend as the business grows."],
    ],
    faqs: [
      ["How long does a business website take?", "Most projects take several weeks from discovery to launch. Scope, content readiness and feedback speed are the main factors. We agree a milestone schedule before work begins."],
      ["Do you write the website copy?", "Yes. Messaging is part of the work, because copy has more influence on inquiries than visual polish. We collaborate with you on facts and positioning."],
      ["Will my site be ready for SEO?", "The technical foundation is. That means clean structure, metadata, speed and schema where appropriate. Ongoing rankings depend on content, competition and time, and we never promise specific positions."],
      ["Can you redesign my existing site?", "Yes. We start with an audit of what is working, then keep the equity you have and rebuild what is holding the site back."],
    ],
    projects: ["stat6-gulf", "arcvale-door-systems", "keshav-home-interiors", "northbeam-infra"],
    ctaLabel: "Discuss Your Website",
    ctaService: "Website Development",
    keywordNote: "custom website development",
  },
  {
    slug: "web-application-development",
    name: "Web Applications",
    short: "Custom software, portals, dashboards and automation built around how your business runs.",
    pillar: "BUILD",
    metaTitle: "Web Application Development | Custom Software & SaaS",
    metaDescription:
      "Custom web application development for SaaS platforms, dashboards, customer portals and internal tools. Practical engineering built for security and scale.",
    headline: "CUSTOM SOFTWARE BUILT AROUND YOUR BUSINESS.",
    intro:
      "Off-the-shelf tools force your process to fit their limits. We design and build web applications around the way your team and customers actually work, with practical engineering, sensible security and interfaces people can use without training.",
    problems: [
      "Teams stitch together spreadsheets and disconnected tools to run core work.",
      "Customers email for information they should be able to find themselves.",
      "Manual, repetitive tasks slow down delivery and introduce errors.",
      "Existing software cannot integrate with the systems you already depend on.",
    ],
    deliverables: [
      ["Custom web applications", "Purpose-built software for your workflow, scoped and shipped in stages."],
      ["SaaS platforms", "Multi-tenant products with accounts, billing and admin tooling."],
      ["Business dashboards", "Role-based views of the information your team acts on every day."],
      ["Customer portals", "Secure self-service areas for orders, documents, status and support."],
      ["Internal business tools", "Admin panels and operations tools that remove manual work."],
      ["API integrations", "Reliable connections to CRMs, payment systems and third-party services."],
      ["AI-powered applications", "Practical AI features inside real workflows, with human oversight where it matters."],
      ["Workflow automation", "Automated handoffs, notifications and approvals across your systems."],
    ],
    process: [
      ["Scope", "We define users, core workflows and what the first release must do well."],
      ["Architect", "Data model, integrations, security and hosting are planned before building."],
      ["Build in increments", "Working software is delivered in stages so you can review and steer."],
      ["Harden", "Testing, access controls, error handling and performance review."],
      ["Launch and evolve", "Deployment, monitoring and a roadmap for what comes next."],
    ],
    benefits: [
      ["Fits your process", "The software adapts to you, not the other way around."],
      ["Less manual work", "Automation removes repetitive effort and reduces mistakes."],
      ["Scalable foundation", "Architecture planned for growth in users, data and features."],
      ["Security by design", "Authentication, permissions and data handling are planned from the start."],
    ],
    faqs: [
      ["Do you build an MVP first?", "Usually yes. A focused first release gets real feedback quickly and keeps early cost and risk lower. The roadmap then follows evidence."],
      ["What technology do you use?", "We choose tools to suit the problem. Our default stack is TypeScript, React, Next.js and PostgreSQL, with other tools used where they are a better fit."],
      ["Who owns the code?", "You do. Ownership and handover terms are agreed in writing before the project begins."],
      ["Can you integrate with our existing systems?", "In most cases, yes, provided the systems expose an API or a supported export. We assess this during scoping."],
    ],
    projects: ["x6", "indie", "northbeam-infra"],
    ctaLabel: "Scope Your Application",
    ctaService: "Web Application Development",
    keywordNote: "web application development",
  },
  {
    slug: "seo",
    name: "SEO",
    short: "Technical, on-page and local SEO that supports sustainable customer acquisition.",
    pillar: "GROW",
    metaTitle: "SEO Services | Technical SEO & Search Visibility",
    metaDescription:
      "SEO services for US businesses: technical SEO, on-page optimization, content strategy, local SEO and transparent performance tracking.",
    headline: "BE VISIBLE WHEN YOUR CUSTOMERS ARE SEARCHING.",
    intro:
      "Organic search can become one of the most durable ways to attract customers, because the people searching already have a need. SEO is not a trick. It is the disciplined work of making your site easy to understand, worth recommending and useful to the people you want to reach.",
    problems: [
      "Customers searching for what you offer find competitors first.",
      "Technical issues quietly stop search engines from crawling or understanding your pages.",
      "Content is written for the company instead of the questions buyers actually ask.",
      "There is no reliable way to tell whether SEO work is paying off.",
    ],
    deliverables: [
      ["Technical SEO", "Crawlability, indexing, site speed, structured data and architecture fixes."],
      ["On-page SEO", "Titles, headings, copy and internal links aligned with search intent."],
      ["Off-page SEO", "Earned authority and reputation building through credible, relevant sources."],
      ["Keyword research", "Demand and intent analysis focused on terms that lead to business."],
      ["Content strategy", "A plan for pages and articles that answer real buyer questions."],
      ["Local SEO", "Location and service-area visibility for businesses that serve a region."],
      ["Website audits", "A prioritized list of what to fix first and why."],
      ["SEO performance tracking", "Reporting tied to leads and revenue, not only rankings."],
    ],
    process: [
      ["Audit", "We assess technical health, content, competitors and current visibility."],
      ["Plan", "Priorities are ranked by expected business impact and effort."],
      ["Implement", "Technical fixes, page improvements and new content are shipped in order."],
      ["Measure", "We track rankings, traffic quality and, where possible, qualified leads."],
      ["Refine", "Monthly review of what is working and where to invest next."],
    ],
    benefits: [
      ["Compounding visibility", "Good pages keep working long after they are published."],
      ["Higher-intent visitors", "People searching are already looking for a solution."],
      ["Lower reliance on paid media", "Organic traffic reduces dependence on ad spend over time."],
      ["Honest reporting", "You see what changed, what it cost and what it produced."],
    ],
    faqs: [
      ["How long does SEO take?", "Meaningful movement usually takes months, depending on competition, site health and content. We set expectations during the audit and do not guarantee rankings."],
      ["Do you guarantee page one rankings?", "No, and be cautious of anyone who does. Search engines control rankings. We control the quality of the work and the transparency of reporting."],
      ["Can you fix SEO on a site someone else built?", "Yes. An audit identifies what can be fixed in place and what needs structural change."],
      ["Do I need new content?", "Almost always. Content is how a site earns visibility for the questions customers ask. We prioritize quality over volume."],
    ],
    projects: ["stat6-gulf", "arcvale-door-systems", "keshav-home-interiors"],
    ctaLabel: "Get a Website Audit",
    ctaService: "SEO",
    keywordNote: "technical SEO services",
  },
  {
    slug: "geo",
    name: "GEO and AI Search",
    short: "Structured, authoritative content that helps AI-powered search understand and cite your business.",
    pillar: "GROW",
    metaTitle: "Generative Engine Optimization (GEO) | AI Search Optimization",
    metaDescription:
      "Generative Engine Optimization and AI search optimization services: structured content, schema markup and entity visibility for AI-powered search.",
    headline: "BE DISCOVERED BEYOND TRADITIONAL SEARCH.",
    intro:
      "More people now ask AI assistants and answer engines for recommendations. These systems favor content that is clear, well structured and backed by a recognizable entity. GEO improves your eligibility to be understood and referenced. It does not guarantee citations, because no one controls what an AI system chooses to say.",
    problems: [
      "Your expertise is real but hard for machines to parse and attribute to you.",
      "Competitors are named in AI answers while your brand is missing.",
      "Content is written as marketing copy instead of clear, quotable answers.",
      "You have no way to see how AI tools currently describe your business.",
    ],
    deliverables: [
      ["Generative Engine Optimization", "Content and site structure shaped for AI-generated answers."],
      ["Answer Engine Optimization", "Direct, well-sourced answers to the questions buyers ask."],
      ["Structured content", "Clear headings, definitions and formats that are easy to extract."],
      ["Entity and brand visibility", "Consistent identity signals across your site and the wider web."],
      ["Schema markup", "Structured data that describes your organization, services and content."],
      ["Search intent optimization", "Pages mapped to the real questions behind each query."],
      ["Content authority development", "Original, expert content that is worth referencing."],
      ["AI search visibility monitoring", "Periodic checks of how AI tools describe and reference your brand."],
    ],
    process: [
      ["Baseline", "We review how major AI tools currently describe your business."],
      ["Foundation", "Schema, entity signals and site structure are corrected first."],
      ["Content", "Key pages are rewritten as clear, expert, quotable answers."],
      ["Monitor", "We test priority questions periodically and record changes."],
    ],
    benefits: [
      ["Readiness for a new channel", "Prepare for how customers increasingly research."],
      ["Stronger SEO as a side effect", "Clarity and structure help traditional search too."],
      ["Clear brand identity", "Machines and people understand who you are and what you do."],
      ["Realistic expectations", "We report observations, never promises about citations."],
    ],
    faqs: [
      ["Can you guarantee my business will be cited by AI tools?", "No. AI systems decide what to cite, and results change often. We improve your eligibility and clarity, then monitor what happens."],
      ["What is the difference between SEO and GEO?", "SEO aims to earn visibility in traditional search results. GEO focuses on being understood and referenced by AI-generated answers. The foundations overlap heavily."],
      ["Do I need GEO if I already have SEO?", "Strong SEO is a good base. GEO adds structured answers, entity clarity and monitoring specific to AI experiences."],
      ["How do you measure GEO?", "We track a defined set of buyer questions across AI tools over time and record whether and how your brand appears. It is observational, not a ranking."],
    ],
    projects: ["stat6-gulf", "steven-bennett"],
    ctaLabel: "Request an AI Visibility Review",
    ctaService: "GEO",
    keywordNote: "AI search optimization",
  },
  {
    slug: "google-ads",
    name: "Google Ads",
    short: "Search and remarketing campaigns focused on qualified leads and cost efficiency.",
    pillar: "GROW",
    metaTitle: "Google Ads Management | Lead Generation Campaigns",
    metaDescription:
      "Google Ads management focused on qualified leads and cost efficiency: search campaigns, remarketing, conversion tracking and landing page optimization.",
    headline: "TURN SEARCH INTENT INTO BUSINESS OPPORTUNITIES.",
    intro:
      "Clicks are not the goal. Qualified inquiries at a cost that makes sense for your margins are. We build Google Ads programs around that standard, with proper conversion tracking, tightly matched landing pages and honest reporting on what the spend produced.",
    problems: [
      "Ad spend produces clicks but few real inquiries.",
      "Campaigns target broad terms that attract the wrong audience.",
      "Conversions are not tracked, so no one knows what is working.",
      "Landing pages do not match the promise of the ad.",
    ],
    deliverables: [
      ["Google Search Ads", "High-intent campaigns that reach people actively looking for your service."],
      ["Display campaigns", "Visual placements used with clear purpose and measurement."],
      ["Remarketing", "Follow-up for visitors who did not act on their first visit."],
      ["Campaign setup", "Account structure, budgets and settings built for control and learning."],
      ["Keyword targeting", "Match types and negative keywords that protect budget."],
      ["Landing page optimization", "Pages matched to ad intent to improve lead quality and rate."],
      ["Conversion tracking", "Forms, calls and key actions tracked reliably."],
      ["Campaign performance analysis", "Regular reviews with clear next steps."],
    ],
    process: [
      ["Plan", "Goals, budget, lead value and geographic targeting are set before launch."],
      ["Track", "Conversion tracking is installed and tested first."],
      ["Launch", "Campaigns start focused and are expanded based on evidence."],
      ["Optimize", "Search terms, bids, ads and landing pages are refined continuously."],
      ["Report", "You see spend, leads and cost per lead in plain language."],
    ],
    benefits: [
      ["Fast, intent-driven demand", "Reach buyers at the moment they search."],
      ["Control over spend", "Budgets, locations and schedules are adjustable."],
      ["Measurable", "Every lead can be traced back to a campaign when tracking is correct."],
      ["Efficient over time", "Ongoing refinement lowers wasted spend."],
    ],
    faqs: [
      ["What budget do I need for Google Ads?", "It depends on your market and the cost per click. We discuss realistic budgets after reviewing your category, and we recommend not starting below what is needed to learn."],
      ["Are ad spend and your fee separate?", "Yes. Ad spend is paid directly to Google from your account. Our fee covers strategy, setup and management."],
      ["Will you guarantee a number of leads?", "No. We commit to disciplined setup, tracking and optimization. Results depend on market, offer and budget."],
      ["Do I own the ad account?", "Yes. The account is yours and you retain full access at all times."],
    ],
    projects: ["arcvale-door-systems", "keshav-home-interiors"],
    ctaLabel: "Request an Ads Review",
    ctaService: "Google Ads",
    keywordNote: "Google Ads management",
  },
  {
    slug: "meta-ads",
    name: "Meta Ads",
    short: "Facebook and Instagram campaigns that reach the right audience and generate leads.",
    pillar: "GROW",
    metaTitle: "Meta Ads Management | Facebook & Instagram Advertising",
    metaDescription:
      "Meta Ads management for Facebook and Instagram: audience research, creative strategy, retargeting and lead generation campaigns.",
    headline: "REACH THE RIGHT AUDIENCE. CREATE DEMAND. GENERATE LEADS.",
    intro:
      "Meta platforms are where many buyers discover businesses before they ever search for one. We pair careful audience work with creative that earns attention, then connect campaigns to landing pages and lead capture so interest becomes conversation.",
    problems: [
      "Ads are boosted posts with no strategy behind them.",
      "Creative gets ignored or attracts the wrong people.",
      "Leads arrive but are low quality or never followed up.",
      "Retargeting is missing, so warm visitors disappear.",
    ],
    deliverables: [
      ["Facebook advertising", "Campaigns built around your objective, audience and offer."],
      ["Instagram advertising", "Feed, Stories and Reels placements with format-specific creative."],
      ["Audience research", "Clear definitions of who to reach and who to exclude."],
      ["Creative strategy", "Concepts, hooks and formats designed to be tested and improved."],
      ["Campaign management", "Budgeting, structure and ongoing optimization."],
      ["Retargeting", "Sequences for visitors and engaged audiences."],
      ["Lead generation", "Instant forms or landing pages connected to follow-up."],
      ["Conversion optimization", "Testing offers, creative and pages for better lead quality."],
    ],
    process: [
      ["Define", "Offer, audience and success metrics are agreed first."],
      ["Create", "Creative concepts are developed for testing, not guesswork."],
      ["Launch", "Campaigns run with tracking and a clear test plan."],
      ["Learn", "Weak ads are retired and winning angles are expanded."],
      ["Connect", "Leads route to your CRM or inbox with fast follow-up."],
    ],
    benefits: [
      ["Demand creation", "Reach people before they start searching."],
      ["Precise audience control", "Target by interests, behavior and location."],
      ["Creative learning", "Each test teaches you what your market responds to."],
      ["Pairs with search", "Meta builds awareness, search captures intent."],
    ],
    faqs: [
      ["Is Meta advertising right for my business?", "It works well for visual and consumer-facing offers and for many B2B and service businesses with the right approach. We tell you honestly if another channel fits better."],
      ["Do you produce the creative?", "We develop the strategy and guide production. Where needed, we can design static and short-form assets."],
      ["How do you handle lead quality?", "We use qualifying questions, clear offers and follow-up processes, then adjust campaigns based on lead feedback."],
      ["Who owns the ad account?", "You do. You keep full access to the account and its data."],
    ],
    projects: ["keshav-home-interiors", "indie"],
    ctaLabel: "Plan Your Campaign",
    ctaService: "Meta Ads",
    keywordNote: "Meta Ads management",
  },
  {
    slug: "ai-marketing",
    name: "AI Marketing",
    short: "Automation and AI workflows that speed up lead response and reduce repetitive work.",
    pillar: "GROW",
    metaTitle: "AI Marketing Automation | Lead Generation Services",
    metaDescription:
      "AI marketing automation services: lead qualification, CRM integrations, automated follow-up and AI-assisted reporting that save time and improve response.",
    headline: "MAKE YOUR MARKETING SYSTEMS WORK SMARTER.",
    intro:
      "Most leads are lost to slow replies and manual handoffs, not to bad marketing. We use AI and automation to respond faster, qualify more consistently and remove repetitive work, while keeping people involved wherever judgment matters.",
    problems: [
      "Inquiries wait hours or days for a first response.",
      "Leads are not qualified consistently, so sales time is wasted.",
      "Reporting is assembled by hand every month.",
      "Content production is slow and inconsistent.",
    ],
    deliverables: [
      ["AI-powered lead generation", "Systems that identify, capture and route interested prospects."],
      ["Marketing automation", "Triggered journeys across email, forms and your CRM."],
      ["Automated lead qualification", "Structured questions and scoring so sales sees the best leads first."],
      ["CRM integrations", "Clean data flow between forms, ads, email and your CRM."],
      ["AI customer support", "Assistants that answer common questions and escalate to people."],
      ["Automated email follow-ups", "Timely, relevant sequences that keep conversations moving."],
      ["Content workflow automation", "Faster briefs, drafts, reviews and publishing with human approval."],
      ["AI-assisted reporting", "Dashboards and summaries that save hours of manual work."],
    ],
    process: [
      ["Map", "We document how leads currently move and where they stall."],
      ["Prioritize", "Automations are ranked by time saved and revenue protected."],
      ["Build", "Workflows are built, tested and documented."],
      ["Supervise", "Humans stay in the loop for decisions and exceptions."],
      ["Improve", "We review outcomes and refine the system."],
    ],
    benefits: [
      ["Faster response times", "Prospects hear back while interest is high."],
      ["Consistent follow-up", "Nothing falls through the cracks."],
      ["Time returned to your team", "Repetitive tasks run in the background."],
      ["Clearer visibility", "Reporting becomes automatic and trustworthy."],
    ],
    faqs: [
      ["Will AI replace my team?", "No. The goal is to remove repetitive work so your people can focus on conversations and decisions that need judgment."],
      ["Is it safe to give AI access to customer data?", "We design for data minimization, access control and vendor review. We explain exactly what data each tool touches before anything is connected."],
      ["What tools do you integrate with?", "Common CRMs, email platforms, forms and ad platforms. We confirm compatibility during scoping."],
      ["How quickly can this be in place?", "Simple automations can run within weeks. More complex systems are staged so value arrives early."],
    ],
    projects: ["stat6-gulf", "x6"],
    ctaLabel: "Map Your Automation",
    ctaService: "AI Marketing",
    keywordNote: "AI marketing automation",
  },
  {
    slug: "personal-branding",
    name: "Personal Branding",
    short: "Websites, positioning and visibility for founders, executives and independent experts.",
    pillar: "LEAD",
    metaTitle: "Personal Branding Services | Founder & Executive Websites",
    metaDescription:
      "Personal branding services for founders and executives: personal websites, positioning, LinkedIn optimization and thought leadership strategy.",
    headline: "TURN YOUR EXPERTISE INTO DIGITAL AUTHORITY.",
    intro:
      "People research you before they work with you. Your digital presence should communicate what you stand for, who you help and why you are credible. We build the website, positioning and content foundation that lets your expertise be found and trusted.",
    problems: [
      "Your search results do not reflect your experience or expertise.",
      "Your LinkedIn profile reads like a resume instead of a point of view.",
      "You have expertise but no central place that presents it well.",
      "Opportunities depend entirely on personal referrals.",
    ],
    deliverables: [
      ["Personal website development", "An editorial, fast and distinctive home for your professional identity."],
      ["Founder branding", "Clear story and positioning for founders and their companies."],
      ["Executive positioning", "A consistent professional narrative for senior leaders."],
      ["LinkedIn optimization", "Profile, headline and featured content that convert views into conversations."],
      ["Thought leadership strategy", "Topics, formats and a realistic publishing rhythm."],
      ["Personal SEO", "Making sure your name and expertise are found for the right reasons."],
      ["Digital reputation", "Alignment across the places people look you up."],
      ["Professional portfolio development", "Case studies and proof of work, presented well."],
    ],
    process: [
      ["Clarify", "We define what you want to be known for and who needs to know."],
      ["Position", "Your story, themes and proof points are shaped into a clear narrative."],
      ["Build", "Website and profiles are designed and developed together."],
      ["Publish", "A manageable content plan puts your expertise into the world."],
    ],
    benefits: [
      ["Credibility before the first call", "People arrive already convinced you are serious."],
      ["Inbound opportunities", "Be discoverable for the work you want."],
      ["Consistency", "One coherent identity across every touchpoint."],
      ["Ownership", "A platform you control, independent of any social network."],
    ],
    faqs: [
      ["Do I need a personal website if I have LinkedIn?", "LinkedIn is rented space. A personal site is yours, ranks for your name and gives you full control of how you are presented."],
      ["Can you write my content?", "We help structure and draft in your voice, but your expertise and approval are essential. We avoid generic ghostwritten content."],
      ["Is this only for executives?", "No. Consultants, advisors, founders, creators and specialists all benefit from a clear professional presence."],
      ["Can the website include a blog?", "Yes. Blog and publishing features, including private or gated sections, can be included."],
    ],
    projects: ["steven-bennett"],
    ctaLabel: "Discuss Your Personal Brand",
    ctaService: "Personal Branding",
    keywordNote: "personal branding services",
  },
];

export const pillars: { name: Pillar; line: string; text: string; slugs: string[] }[] = [
  {
    name: "BUILD",
    line: "Websites and software",
    text: "Website development, web applications, landing pages and custom digital products.",
    slugs: ["website-development", "web-application-development"],
  },
  {
    name: "GROW",
    line: "Visibility and demand",
    text: "SEO, GEO, Google Ads, Meta Ads and AI-powered marketing.",
    slugs: ["seo", "geo", "google-ads", "meta-ads", "ai-marketing"],
  },
  {
    name: "LEAD",
    line: "Authority and positioning",
    text: "Personal branding, professional websites, digital authority and positioning.",
    slugs: ["personal-branding"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
