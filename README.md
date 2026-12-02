# STAT6 US Website

Next.js (App Router), React, TypeScript, Tailwind CSS v4. No animation library: scroll reveals and page transitions use CSS and one small IntersectionObserver, and all motion respects `prefers-reduced-motion`.

## Run

```powershell
npm install
npm run dev      # http://localhost:3000
npm run build
npm start
```

## Configure before launch

Copy `.env.example` to `.env.local`.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Final subdomain. Placeholder is `https://us.stat6.si`. Drives canonicals, sitemap, Open Graph and schema. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Business email in footer and contact page. Placeholder is `hello@stat6.si`. |

## Where content lives

- `src/lib/services.ts`: all eight services (copy, deliverables, FAQs, related projects).
- `src/lib/projects.ts`: the seven projects. Add client-approved numbers to `verifiedResults` and confirmed stacks to `verifiedTech`. Empty fields render as clearly labeled placeholders.
- `src/lib/site.ts`: WhatsApp number (contact page uses a wa.me link, no form), nav, social links (add verified profiles only).
- `src/lib/roi.ts`: ROI formulas and the illustrative $2,500 scenario.
- `public/work/*.png`: real screenshots of each live site (desktop 1440x900, mobile 390x844). Recapture when a site changes.

## Notes

- Privacy Policy and Terms are draft templates and need legal review.
