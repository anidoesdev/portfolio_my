# anidoes.dev

The personal site of **Anika Jain**, full-stack AI engineer. It has two pages:

- **[anidoes.dev](https://anidoes.dev)**: the portfolio. Projects with live architecture diagrams and demo videos, work experience, skills, achievements and GitHub activity.
- **[anidoes.dev/freelance](https://anidoes.dev/freelance)**: the freelance page. Services, case studies, packages with prices in ₹ or $, an FAQ and a booking calendar.

The design is a retro terminal on a hand-painted meadow, using VT323 for headings and IBM Plex Mono for text.

## Built with

- [Next.js 16](https://nextjs.org) (App Router) and React 19, in TypeScript
- Tailwind CSS v4 and plain CSS
- `next/font` for VT323 and IBM Plex Mono
- [Cal.com](https://cal.com) for booking, `react-github-calendar` for the contributions graph
- Deployed on [Vercel](https://vercel.com)

## Features

- **Projects as running schematics.** Each project's architecture is drawn from data, and a pulse travels the diagram in dependency order. The diagram then gives way to the demo video. YouTube isn't loaded until someone presses play.
- **Prices in two currencies.** India gets rupees and everyone else gets dollars, chosen from the time zone before the page paints, so prices never flicker. Visitors can switch with a toggle.
- **Booking on the page.** Wide screens get the full Cal.com calendar embedded in the page. Phones get a compact picker of free slots by day, which hands the chosen slot to Cal.com to confirm. The Cal.com script never loads on phones.
- **GitHub section.** Shows pinned repositories when a token is set, and the most-starred public repositories otherwise.
- **SEO.** `robots.txt`, a sitemap, canonical URLs, per-page link-preview images and JSON-LD structured data (Person, ProfessionalService, FAQPage).
- **Accessibility.** Real headings, keyboard support for tabs and controls, measured colour contrast, and no animation for visitors who choose reduced motion.

## Running it locally

You need **Node.js 20.9 or newer**.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds for production |
| `npm start` | Serves the production build |
| `npm run lint` | Runs ESLint |

### Environment variables

Everything works without any configuration. To change the defaults, copy `.env.example` to `.env.local`.

| Variable | Purpose |
| --- | --- |
| `GITHUB_TOKEN` | Lets the GitHub section show pinned repositories. A classic token with no scopes is enough. Without it, the most-starred public repositories are shown instead. |
| `NEXT_PUBLIC_VISITS_HOST`, `NEXT_PUBLIC_VISITS_NAMESPACE`, `NEXT_PUBLIC_VISITS_KEY` | Change which counter service the visitor counter uses. All three have defaults. |

## Where things live

```
src/
├── app/
│   ├── page.tsx            Home page (portfolio)
│   ├── layout.tsx          Fonts, site-wide metadata
│   ├── globals.css         Design tokens and most styles
│   ├── robots.ts           robots.txt
│   ├── sitemap.ts          sitemap.xml
│   └── freelance/
│       ├── page.tsx        Freelance page, its FAQ and contact settings
│       └── freelance.css   Styles only this page uses
├── components/             One file per section, plus the data files below
├── images/                 Artwork and project images
└── lib/site.ts             Site URL and social profile links
```

### Editing the content

Most content lives in plain data, so updating the site rarely means touching layout code.

| To change… | Edit |
| --- | --- |
| Projects | `productionProjects` in `components/Projects.tsx` |
| Project architecture diagrams | `components/architectures.ts` |
| Experience, skills, achievements | The list at the top of `Experience.tsx`, `Skills.tsx`, `Achievements.tsx` |
| Freelance offers, case studies, own AI systems | `components/freelanceWork.ts` |
| Additional services, packages and prices | `components/freelanceCatalog.ts` (each price is kept in ₹ and $) |
| FAQ, email, WhatsApp number | The top of `app/freelance/page.tsx` |
| Domain and social links | `lib/site.ts` |

The structured data for search engines is built from these same files, so it stays correct when they change. If you add a new page, also add it to `app/sitemap.ts`.

## Design notes

The colours, type scale, components and the reasons behind them are written up in [`design.md`](design.md), with the projects section in [`src/components/Projects.design.md`](src/components/Projects.design.md). Read them before changing the look.

## Deploying

The site is set up for Vercel. Import the repository, add `GITHUB_TOKEN` if you want pinned repositories, and deploy. After the first deploy, submit `https://anidoes.dev/sitemap.xml` in Google Search Console.
