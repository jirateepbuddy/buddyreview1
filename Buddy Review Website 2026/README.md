# Buddy Review Website 2026

Production corporate website for Buddy Review, a data-powered influencer marketing agency in Thailand. The site is Thai-first with English support and is structured for brand lead generation, agency inquiries, and influencer registration.

## Status

Phases 1-18 have been implemented through scaffold, design system, content/data, global layout, all requested pages, contact/lead flow, legal placeholders, advanced interactive modules, SEO/tracking foundations, tests, QA cleanup, and developer handoff.

## Tech Stack

- Next.js App Router with TypeScript
- Tailwind CSS and shadcn/ui-compatible source components
- Framer Motion
- React Hook Form and Zod
- Zustand and TanStack Query setup
- Prisma-ready PostgreSQL structure
- Route handlers and server actions
- Vitest and Playwright test scaffolding
- GA4, GTM, Meta Pixel, TikTok Pixel placeholders
- Sentry and Vercel Analytics placeholders
- Vercel deployment target

## Project Structure

```text
src/
  app/                         App Router pages, API routes, sitemap, robots
  components/
    common/                    Shared layout primitives
    forms/                     Form field shells
    interactive/               Background and interactive foundations
    layout/                    Header, footer, providers, route shell
    motion/                    Motion primitives
    sections/                  Page section components
    ui/                        shadcn-compatible UI primitives
  config/                      Site, brand, navigation, SEO, tracking config
  data/                        CMS-ready typed content
  features/                    Feature-owned components/actions/schemas
  hooks/                       Shared client hooks
  lib/                         SEO, analytics, tracking, CMS, API utilities
  stores/                      Zustand stores
  types/                       Shared TypeScript content/SEO types
tests/
  unit/                        Vitest tests
  e2e/                         Playwright tests
```

## Setup

```bash
pnpm install
pnpm dev
```

Useful commands:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm test:e2e
pnpm build
```

This project declares `packageManager: pnpm@10.11.0`.

## Environment Variables

Copy `.env.example` to `.env.local` and fill production values as needed.

Required for production identity:

```text
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_DEFAULT_LOCALE=th
```

Tracking and monitoring:

```text
NEXT_PUBLIC_GA4_ID=
NEXT_PUBLIC_GTM_ID=
NEXT_PUBLIC_META_PIXEL_ID=
NEXT_PUBLIC_TIKTOK_PIXEL_ID=
NEXT_PUBLIC_SENTRY_DSN=
```

Future integrations:

```text
DATABASE_URL=
LEAD_WEBHOOK_URL=
NEXTAUTH_URL=
NEXTAUTH_SECRET=
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
SANITY_PROJECT_ID=
SANITY_DATASET=
PAYLOAD_SECRET=
```

## Pages

- `/[locale]` Home
- `/[locale]/about`
- `/[locale]/services`
- `/[locale]/case-studies`
- `/[locale]/case-studies/[slug]`
- `/[locale]/influencer-network`
- `/[locale]/blog`
- `/[locale]/blog/[slug]`
- `/[locale]/contact`
- `/[locale]/privacy-policy`
- `/[locale]/terms-of-service`

Supported locales: `th`, `en`.

## Content Editing

Most replaceable content lives in `src/data/`:

- `home.ts`
- `about.ts`
- `services.ts`
- `case-studies.ts`
- `influencer-network.ts`
- `blog.ts`
- `contact.ts`
- `legal.ts`
- `campaign-simulator.ts`
- `prototype-showcase.ts`
- `trend-lab.ts`

Shared content types live in `src/types/content.ts`. Keep Thai and English fields aligned when editing localized records.

## Component Guide

- Page composition lives in `src/components/sections/<page>/`.
- Feature-specific interactive components live in `src/features/<feature>/components/`.
- Shared layout primitives live in `src/components/common/`.
- Reusable motion lives in `src/components/motion/`.
- UI primitives live in `src/components/ui/`.

Avoid putting repeated copy directly in page files. Prefer `src/data/` so future Sanity or Payload CMS integration can replace static content with minimal refactor.

## Styling Guide

- Brand colors and theme tokens are defined in Tailwind/global styles.
- Use existing `SectionShell`, `SectionHeading`, `BentoGrid`, `BentoItem`, and UI primitives before adding new layout wrappers.
- Use `MotionFadeUp` for simple entrance motion. It respects reduced-motion preference.
- Keep glass surfaces readable; avoid small low-contrast text on transparent backgrounds.

## Lead Form Integration

The contact form is implemented with React Hook Form and Zod:

- UI: `src/features/contact/components/LeadForm.tsx`
- Schema: `src/features/contact/schemas/lead.schema.ts`
- Server action: `src/features/contact/actions/submit-lead.ts`
- REST-ready route: `src/app/api/leads/route.ts`
- Content/config: `src/data/contact.ts`

Current behavior creates a mock CRM-ready payload and tracks server-side `lead_submitted`. Future CRM, Google Sheets, HubSpot, or custom API delivery should be added inside `submit-lead.ts` or behind a dedicated integration module.

## SEO Guide

- Per-page metadata is implemented with the Next.js Metadata API.
- Sitemap: `src/app/sitemap.ts`
- Robots: `src/app/robots.ts`
- Schema helpers: `src/lib/seo/schema.ts`
- Legal SEO copy: `src/data/seo.ts`

Open Graph metadata is included on primary pages, blog detail pages, case study detail pages, and legal pages.

## Analytics And Tracking

Tracking config lives in `src/config/tracking.ts`.

Client pixel placeholders live in `src/lib/tracking/pixels.tsx` and load only when public env IDs exist:

- GTM
- GA4
- Meta Pixel
- TikTok Pixel

Analytics events live in `src/lib/analytics/events.ts`. The conversion plan separates:

- Primary: brand/agency lead submission
- Secondary: influencer registration
- Micro conversions: CTA clicks, form start, simulator/trend interactions, case study views

## CMS Integration Notes

The site is CMS-ready but not connected to a CMS yet. Suggested mapping:

- Sanity/Payload documents mirror `src/types/content.ts`
- Static data modules in `src/data/` become fallback seed data
- `src/lib/cms/content-source.ts` becomes the fetch boundary
- Keep route components dependent on typed content, not provider-specific SDK calls

## Auth And Database Notes

The project includes Prisma-ready PostgreSQL structure in `prisma/schema.prisma`. Auth is not active yet, but env placeholders are included for NextAuth and Clerk.

Use backend route handlers/server actions for future protected dashboard, saved simulator reports, or authenticated creator profiles.

## Deployment

Target platform: Vercel.

Recommended production checklist:

- Set `NEXT_PUBLIC_SITE_URL` to the final domain
- Add tracking IDs only after consent/privacy requirements are confirmed
- Configure Sentry DSN if monitoring is required
- Configure `DATABASE_URL` only when persistence is activated
- Run `pnpm build`
- Verify `/sitemap.xml` and `/robots.txt`
- Confirm domain, SSL, and canonical URLs

## Testing

Vitest:

```bash
pnpm test
```

Playwright:

```bash
pnpm test:e2e
```

Current tests cover:

- Lead schema validation
- SEO schema helpers
- Tracking taxonomy
- Basic component rendering
- Navigation smoke flow
- Contact form validation
- Key page rendering

## Known Limitations

- Legal pages are placeholders and require legal review before production.
- Lead submission is integration-ready but not connected to a real CRM or webhook.
- CMS, auth, and database persistence are scaffold-ready but not active.
- This environment did not have `pnpm`, `npm`, `npx`, `corepack`, or `node_modules`, so build/typecheck/test execution could not be verified locally during implementation.

## Recommended Next Steps

- Install dependencies and run `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm test:e2e`, and `pnpm build`.
- Replace legal placeholders with counsel-approved content.
- Connect lead delivery to CRM, HubSpot, Google Sheets, or custom API.
- Add real client logos/media assets if available.
- Run browser QA on desktop and mobile before launch.
