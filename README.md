# SaaS Boilerplate (Next.js App Router + TypeScript)

Minimal, clean boilerplate intended for later refactoring.

## Stack

| Concern    | Choice                                  |
| ---------- | --------------------------------------- |
| Framework  | Next.js 15 (App Router, TypeScript)     |
| Styling    | Tailwind CSS v4                         |
| ORM        | Drizzle ORM (PostgreSQL, `pg` pool)      |
| Auth       | Auth.js v5 (NextAuth) with Google       |
| Payments   | Stripe Checkout (quarterly billing)    |
| Deployment | Dockerfile (standalone) for Coolify VPS |

## Folder architecture

```
src/
  app/                  # routes (App Router)
    api/
      auth/[...nextauth]/   # Auth.js handlers
      checkout/             # Stripe Checkout session stub
    billing/success/        # post-payment stub page
    layout.tsx  page.tsx  globals.css
  components/
    landing/            # hero, features, pricing, faq, closing cta
    layout/             # header, footer, mobile menu, brand mark
    ui/                 # small shared pieces (inline icons)
  config/               # site config
  db/                   # drizzle client + schema (users, subscriptions, usage_logs)
  lib/
    auth.ts             # NextAuth config
    env.ts              # env accessors
    stripe/             # stripe client + plan definitions
```

## Design

Colours, fonts, radii and shadows are CSS variables at the top of
`src/app/globals.css` — change the palette there. Fonts (Manrope + Instrument
Serif italic) are self-hosted through Fontsource, so the page makes no requests
to Google. The `B` mark is a placeholder (`src/app/icon.svg` and
`src/components/layout/brand-mark.tsx`); swap in the real logo there.

## Plans (quarterly)

- 1 App — €54 / quarter
- 2 Apps — €99 / quarter
- 3 Apps — €123 / quarter
- 14-Day All-Access Pass — €14 one-time

Each plan maps to a Stripe price ID via env vars (recurring quarterly for
the app plans, one-time for the trial pass).

## Local development

```bash
cp .env.example .env.local   # fill in values
npm install
npm run db:push              # sync schema placeholders to your Postgres
npm run dev
```

## Database

```bash
npm run db:generate   # generate SQL migrations into ./drizzle
npm run db:migrate     # apply migrations
npm run db:push        # push schema directly (dev)
npm run db:studio      # Drizzle Studio
```

## Deploy on Coolify

1. Point Coolify at this repo — it detects the Dockerfile (multi-stage,
   Next.js standalone output, port 3000).
2. Set the environment variables from `.env.example` in the Coolify
   service settings, including `DATABASE_URL` pointing at your Postgres
   and `AUTH_URL` set to the public domain.
3. Deploy. Run migrations once (`npm run db:migrate`) against the DB.

## Notes kept deliberately minimal

- No middleware, no Stripe webhook handler yet — add `api/webhooks/stripe`
  when real subscription lifecycle logic lands.
- Auth callback hooks are commented stubs in `src/lib/auth.ts`.
- Checkout route creates a bare Checkout Session; trial behavior and
  customer reuse to be decided during billing refactor.

## Landing page and GitHub Pages

The public landing page now uses BBS Solutions branding, responsive layouts,
accessible native disclosures, illustrative workflow examples and quarterly
prices with monthly equivalents. No customer statistics are represented as real.

Run `npm ci`, `npm run typecheck` and `npm run build:pages`.
The static output is `.pages-build/out`. The build stages the landing page
separately so server-only authentication and checkout routes are never exported.
In GitHub Settings > Pages, select GitHub Actions as the publishing source to
use `.github/workflows/pages.yml` when changes reach main.

Without NEXT_PUBLIC_APP_URL the page is explicitly a preview: sign-in and
purchase buttons are replaced by examples and launch information, avoiding
broken API links. This does not implement working automations or billing.
Only configure NEXT_PUBLIC_APP_URL (an HTTPS application origin, without a
trailing slash) after the standalone application is deployed and verified.
Set it as a GitHub Actions repository variable for the landing-page build.

Before accepting payments: finish Stripe webhooks and access provisioning,
confirm Google OAuth, usage limits, cancellation rules, privacy/terms and
contact details. The original backend contains placeholders for these items.
The existing plan amounts have not changed.

## saas-website-next

Independent iteration of saas-website. The original deployment is not changed.
Adds a three-workflow interactive product demo using local React state only:
- Choose one of two sample emails, prepare a prewritten draft, edit it and simulate approval.
- Prepare an illustrative lead invitation without connecting a calendar.
- Explore a sample daily report and jump to the relevant workflow.
- Reset clears demo edits and simulated approvals; no messages leave the page.

GitHub Pages defaults to /saas-website-next. Set PAGES_BASE_PATH to an empty
string when building for a custom domain at its root. Do not copy the original
production domain to this separate repository. The source still includes the
original backend stubs; they are excluded from the static export.
