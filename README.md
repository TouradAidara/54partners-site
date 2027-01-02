# 54 Partners

Marketing site for 54 Partners, a Dakar-based firm that structures, executes and protects private-sector transactions in Africa.

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and shadcn/ui. Bilingual (FR/EN) via a client-side language toggle — French is the default. Deployed on Vercel at [www.54partners.africa](https://www.54partners.africa).

## Routes

- `/` — Home, ending with the contact section (`/#contact`: office info + meeting-request form)
- `/expertise` — The three areas of expertise, one anchor each
- `/insights` — Placeholder until publications are ready

Old URLs are redirected in `next.config.mjs`: `/clients` and `/cabinet` go to `/`, `/contact` goes to `/#contact`.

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

If `pnpm build` fails on a type error about a page that no longer exists, delete the stale `.next/` folder and build again.

## Contact form / email

The form (`components/contact-form.tsx`) validates input with the zod schema in `lib/validation/contact-schema.ts`, then posts straight from the browser to [Web3Forms](https://web3forms.com), which emails the submission to the address the access key is registered with. The access key lives in `lib/web3forms.ts`; it is public by design, so no environment variable is needed. A hidden honeypot field filters out bots.

## Content

All copy (FR/EN) lives in `lib/i18n/dictionary.ts`, consumed via the `useLanguage()` hook from `lib/i18n/language-context.tsx`. Update copy there rather than in individual components.

## Project structure

- `app/` — routes and layout
- `components/` — page sections (`hero.tsx`, `expertise-home-grid.tsx`, `contact-section.tsx`, etc.) and shadcn/ui primitives under `components/ui/`
- `lib/i18n/` — bilingual content dictionary + language context
- `lib/validation/` — zod schema for the contact form
- `public/images/` — brand assets (logos, eagle motif)

## Deployment

Hosted on Vercel, connected to this repo's `main` branch; every push to `main` deploys to production. The Vercel project's Framework Preset must be **Next.js** (with no build/output overrides), otherwise only `public/` gets served. The domains `www.54partners.africa` and `54partners.africa` (redirecting to `www`) are set in the Vercel project's Domains tab; DNS is managed in GoDaddy. GitHub Pages is disabled on this repo.

## Conductor

`.conductor/settings.toml` tells Conductor how to prepare and run this workspace (`pnpm install` on setup, `pnpm dev` to run). `.context/` holds gitignored notes/handoff files between agents.
