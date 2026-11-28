This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result (it redirects to `/en` or `/ar`).

You can start editing the page by modifying `features/home/HomePage.tsx` (rendered by `app/[locale]/page.tsx`). The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to self-host Manrope, JetBrains Mono, Cormorant Garamond and Cairo for Arabic (see `config/fonts.ts`).

## Mihawk Solutions homepage

The homepage implements the approved "Concept 6 — Software House" design (`design/mihawk-concept-6/`) in **English and Arabic** (`/en`, `/ar`, next-intl; Arabic is right-to-left).

| Where | What |
|---|---|
| `app/[locale]/` | route, layout (`<html lang dir>`), metadata, 404; global styles in `app/` (`app/styles/tokens.css` holds the named color tokens) |
| `services/i18n/`, `proxy.ts` | next-intl routing, locale-aware navigation, request config; the proxy redirects `/` to `/en` or `/ar` |
| `messages/<locale>/` | all UI text, one JSON file per namespace (`en`, `ar`) |
| `features/home/` | page composition, section components, structural content in `data/`, hooks, utils |
| `components/ui/` | shared building blocks (Section, buttons, cut-corner card, gold arcs, media placeholder, logo) |
| `Types/` | global types; API request/response types are in `Types/modules/api.ts` |
| `docs/home/` | documentation and the manual QA guide |
| `test/` | all tests (see `test/README.md`) |

Owner-editable content (email, phone (empty for now: no phone line or WhatsApp button), product screenshots, and per language the address, hours, payment terms and case studies) lives in one file: `features/home/data/owner-content.ts`. To change page text edit both `messages/en/*.json` and `messages/ar/*.json`.

Environment variables (copy `.env.example` to `.env.local`; see `docs/home/endpoints.md`): `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (a sender on a domain verified in Resend) and `CONTACT_TO_EMAIL` make the contact form send email (server only, never `NEXT_PUBLIC_`); optional `NEXT_PUBLIC_SITE_URL` (canonical origin) and `NEXT_PUBLIC_CONTACT_ENDPOINT` (post the form to a different API).

```bash
npm test               # unit + integration tests (Vitest)
npm run test:e2e       # Playwright
npm run lint
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
