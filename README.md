# TalentDash — Career Intelligence Platform

> **Explore. Compare. Grow.** — The static-first career intelligence platform built for scale.

TalentDash is a programmatic-SEO career platform inspired by Levels.fyi, Glassdoor, AmbitionBox, and Comparably. Built with Next.js 15, Tailwind CSS, and shadcn/ui — designed to scale to millions of pages with minimal infrastructure cost.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Components | shadcn/ui |
| Rendering | SSG + ISR (90%+ static) |
| Deploy | Cloudflare Pages / Vercel |

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the app.

### Production Build

```bash
npm run build
npm run start
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout (Navbar + Footer + SEO)
│   ├── page.tsx                # Homepage
│   ├── companies/
│   │   ├── page.tsx            # Companies listing
│   │   └── [slug]/page.tsx     # Company profile (SSG)
│   ├── salaries/page.tsx       # Salary insights
│   ├── reviews/page.tsx        # Company reviews
│   ├── interviews/page.tsx     # Interview experiences
│   ├── sitemap.ts              # Dynamic sitemap
│   ├── robots.ts               # Robots.txt
│   └── globals.css             # Design system tokens
├── components/
│   ├── ui/                     # shadcn/ui components
│   ├── Navbar.tsx              # Sticky nav with mobile menu
│   ├── Footer.tsx              # Multi-column footer
│   ├── Hero.tsx                # Hero section
│   ├── SearchBar.tsx           # Tabbed search
│   ├── StatsCards.tsx          # Animated stat counters
│   └── FeaturedSections.tsx    # All homepage sections
└── lib/
    ├── data.ts                 # Mock data layer
    └── utils.ts                # shadcn utilities
```

## Architecture Principles

1. **Static-First**: 90%+ of pages are pre-generated at build time
2. **CDN-First**: Every page is a static HTML file served from edge
3. **Server Components**: Default rendering mode, minimal client JS
4. **Mock Data Layer**: `lib/data.ts` is the single source of truth for MVP
5. **SEO-Optimized**: Every page has metadata, Open Graph, and schema.org markup

## Adding More Static Pages

### Add a new company

1. Add company data to `lib/data.ts` in the `companies` array
2. The company page will be auto-generated via `generateStaticParams()`
3. Run `npm run build` to regenerate all static pages

### Add a new page type (e.g., /jobs)

1. Create `src/app/jobs/page.tsx`
2. Add metadata export
3. Add route to `sitemap.ts`
4. Add nav link to `Navbar.tsx`

## Deployment

### Cloudflare Pages (Preferred)

```bash
# Install adapter
npm install @cloudflare/next-on-pages

# Build for Cloudflare
npx @cloudflare/next-on-pages

# Deploy via Wrangler
npx wrangler pages deploy .vercel/output/static
```

Or connect your GitHub repo to Cloudflare Pages dashboard for automatic deploys.

### Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repo to Vercel for automatic deploys.

## Next Steps (Post-MVP)

### Database & ORM
- Add Prisma with Neon (serverless Postgres)
- Migrate mock data to database
- Use ISR with `revalidate` for dynamic content

### Background Jobs
- Set up Inngest or Trigger.dev for:
  - Data ingestion pipelines
  - Salary data normalization
  - Review moderation

### Auth
- Add NextAuth.js with Google/GitHub providers
- User profiles, saved companies, salary submissions

### Real-Time Features
- Salary submission forms
- Review writing flow
- Interview experience sharing

### Analytics
- PostHog or Plausible for privacy-first analytics
- Search analytics for trending queries

## License

MIT

---

Built with ❤️ by the TalentDash team.
