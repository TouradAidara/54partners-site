# 54 Partners

Marketing site for 54 Partners, a pan-African strategy, legal & financial advisory firm.

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and shadcn/ui. Bilingual (FR/EN) via a client-side language toggle — French is the default. Deployed on Vercel at [www.54partners.africa](https://www.54partners.africa).

## Routes

- `/` — Home
- `/expertise` — The two advisory pillars
- `/clients` — Who the firm serves
- `/contact` — Office info + meeting-request form (sends real email via Resend, see below)

## Local development

```sh
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

```sh
pnpm build   # production build + type check
pnpm start   # serve the production build
```

## Contact form / email

`app/api/contact/route.ts` validates submissions (zod, shared with the client-side form in `lib/validation/contact-schema.ts`) and sends them via [Resend](https://resend.com) to `contact@54partners.africa`. It requires an environment variable:

```
RESEND_API_KEY=re_...
```

Set it in `.env.local` for local development, and in the Vercel project's Environment Variables for production/preview. The sending domain must be verified in the Resend dashboard (DNS records in GoDaddy) — see the SPF gotcha: the required Resend SPF entry must be merged into the domain's *existing* SPF TXT record (already authorizing Microsoft 365 for `contact@54partners.africa`), not added as a second separate record.

## Content

All copy (FR/EN) lives in `lib/i18n/dictionary.ts`, consumed via the `useLanguage()` hook from `lib/i18n/language-context.tsx`. Update copy there rather than in individual components.

## Project structure

- `app/` — routes, layout, and the `api/contact` route handler
- `components/` — page sections (`hero.tsx`, `pillars-grid.tsx`, etc.) and shadcn/ui primitives under `components/ui/`
- `lib/i18n/` — bilingual content dictionary + language context
- `lib/validation/` — shared zod schemas
- `public/images/` — brand assets (logos, eagle motif)

## Deployment

Hosted on Vercel, connected to this repo's `main` branch. Custom domain `www.54partners.africa` is configured in the Vercel project's Domains tab; DNS is managed in GoDaddy.

## Conductor

`.conductor/settings.toml` tells Conductor how to prepare and run this workspace (`pnpm install` on setup, `pnpm dev` to run). `.context/` holds gitignored notes/handoff files between agents.
