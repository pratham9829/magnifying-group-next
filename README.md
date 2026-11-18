# Magnifying Group website (Next.js)

Next.js (App Router, TypeScript) version of the Magnifying Group static site.

## Run it

```bash
npm install        # first time only
npm run dev        # development server with hot reload → http://localhost:3000
npm run build      # production build (also type-checks every page)
npm start          # serve the production build → http://localhost:3000
```

## Project layout

| Path | What it is |
|---|---|
| `app/layout.tsx` | Shared shell: fonts, global styles, header and footer on every page |
| `app/page.tsx` | Home page |
| `app/<page>/page.tsx` | About, Careers, Contact, FAQs, Hospitality, Insights, Services, Team, Image credits |
| `app/services/<slug>/page.tsx` | The 10 service pages |
| `app/solutions/[slug]/page.tsx` | **One template** for all 28 solution pages (content in `data/solutions.ts`) |
| `app/insights/[slug]/page.tsx` | **One template** for all insight articles (content in `data/insights.ts`) |
| `components/SiteHeader.tsx` | Top bar, main navigation and the Company / Services / Insights drop-down menus |
| `components/SiteFooter.tsx` | Footer |
| `components/ContactCta.tsx` | "Have a project in mind?" / "Join an amazing journey" block |
| `components/FaqItem.tsx` | FAQ accordion item |
| `components/InsightsFilter.tsx` | All / News / Guides / Projects filter on the Insights page |
| `components/CareersDialogs.tsx` | Job application form and "how would you like to send it?" email chooser |
| `data/navigation.ts` | Services, solutions and menu links (drives the mega menu) |
| `public/images/` | Local images (logo, founder photo, downloaded photos) |

## Common edits

- **Change a solution page** (brands, taglines, photos): edit its entry in `data/solutions.ts`.
- **Add or edit an article**: edit `data/insights.ts`; the page and "More insights" cards update automatically.
  Also add a card for it in `app/insights/page.tsx`.
- **Change menu items**: edit `data/navigation.ts`.

## URLs

Old static-site links keep working via redirects in `next.config.mjs`:
`/about.html → /about`, `/service-cctv.html → /services/cctv`,
`/sol-firewall-utm.html → /solutions/firewall-utm`, `/insight-cctv-storage.html → /insights/cctv-storage`.

## Notes

- The quote / contact forms have no backend yet; connect them to an API route or a form service before launch.
- Most photos load from Wikimedia Commons; see `/image-credits` for licences.
