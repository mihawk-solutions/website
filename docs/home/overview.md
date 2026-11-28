# Home — Overview

> **Version:** 0.1.0 | **Framework:** Next.js 16.4.6 (App Router) | **React:** 19.3.0

## Scope

The single-page marketing site for Mihawk Solutions: a sticky header, ten content blocks and a footer (**Products and Selected Work are currently hidden**, see below), in the order of the approved Concept 6 design. It ships in **English and Arabic** (next-intl, locale-prefixed routes `/en` and `/ar`, right-to-left layout for Arabic). The EN | عربي switch moves to the same page in the other language.

Out of scope: a database, CMS, analytics, authentication, or a second page. The only backend is the contact-form route that sends email through Resend.

## Architecture

| Concern | Where |
|---|---|
| Route | `app/[locale]/page.tsx` (renders `HomePage`), `app/[locale]/layout.tsx` (html lang/dir, fonts, metadata, viewport), `app/[locale]/not-found.tsx`, `proxy.ts` (locale redirects) |
| Localization | `services/i18n/` (routing, navigation, request config), `messages/<locale>/*.json` — see [i18n-module.md](i18n-module.md) |
| Page composition | `features/home/HomePage.tsx` — one section component per block |
| Section components | `features/home/components/<section>/` (each has its own `types.ts`) |
| Content | structure in `features/home/data/*.ts` (ids, icons, hrefs), text in `messages/`; models in `features/home/types/` |
| Owner fill-ins | `features/home/data/owner-content.ts` (single file, text per language) |
| Contact email (server) | `app/api/contact/route.ts` (only exports `POST`) → `features/home/server/` (`handleContactRequest`, `parseContactRequest`, `mailConfig`, `rateLimit`, `buildContactEmail`, `sendContactEmail`) |
| Logic | `features/home/hooks/` (`useMobileMenu`, `useLanguage`, `useContactForm`, `useMultiSelect`, content hooks), `features/home/utils/` (pure helpers), `features/home/api.ts` |
| Shared UI | `components/ui/` (Section, SectionHeading, Button, ButtonLink, CutCornerCard, GoldArcs, MediaSlot, Logo, Icon) |
| Shared lib | `lib/createItemContext.tsx` (compound-component context factory), `lib/cn.ts` |
| API types | `Types/modules/api.ts`, re-exported from `Types/index.ts` |
| Config | `config/site.ts`, `config/brand.ts` (logos), `config/fonts.ts` (next/font: Manrope, JetBrains Mono, Cormorant Garamond, Cairo) |
| Motion | `components/motion/` (`MotionProvider`, `Reveal`, `RevealList`), `hooks/{useReveal,useAnimatedDetails}.ts`, `lib/{revealOnScroll,stagger,motionSupport}.ts`, `config/motion.ts` — see [motion-module.md](motion-module.md) |
| Styling | Tailwind v4, CSS-first: `app/globals.css` imports `app/styles/{tokens,utilities,motion,arabic}.css` |

The repository has a root-level `app/` and the `@/*` alias maps to the project root, so the `src/` folder from other projects does not exist here: `Types/` and the feature folders sit at the root instead.

Server/client split: section containers, `Section`, `Hero`, `Footer` and the shared presentational pieces are Server Components. Everything that uses React Context (the compound list items, `SectionHeading`), state or effects is a Client Component. Server code never dots into a client module (`Foo.Bar`); each compound file therefore also exports a `<Name>List` component that the server section renders.

## Route Map

| Route | File | Notes |
|---|---|---|
| `/` | `proxy.ts` | Redirects to `/en` or `/ar` (cookie, then `Accept-Language`, else `/en`) |
| `/en`, `/ar` | `app/[locale]/page.tsx` | The whole site in that language |
| `/api/contact` | `app/api/contact/route.ts` | `POST` only: validates the contact form and emails it (no locale prefix; `/api` bypasses the proxy) |
| any other path | `app/[locale]/[...rest]/page.tsx` | localized 404 |
| `/{locale}#services` `#why-mihawk` `#process` `#engagement` `#faq` `#contact` (and `#products`, `#work` once re-enabled) | section ids | Anchors; `html { scroll-padding-top }` clears the sticky header |
| `/brand/mihawk-logo-horizontal.png`, `/brand/mihawk-logo-vertical.png` | `public/brand/` | Logos exactly as supplied |

## Flow Diagram

```
Visit / → proxy → /en or /ar
  → Header (sticky) ── EN | عربي → same page under the other locale ── nav anchors ──────────────┐
  → Hero ── "Book a free consultation" ──────────┤
  → Services → Why Mihawk → Products → Work      │
  → Process → Engagement → FAQ                   │
  → Contact ◄────────────────────────────────────┘
        ├─ WhatsApp button → https://wa.me/<digits>   (hidden until a phone is configured)
        └─ Form → validate → submitContactRequest → POST /api/contact
                     server: size → JSON → validate → mail config → rate limit → Resend email to the owner
                     ├─ 400 / 413 / 429 / 500 / 502 / network error / timeout → error banner
                     └─ 200 + { success: true } → success banner, form reset
  → Footer
```

## Hidden sections

`features/home/data/visibility.ts` exports `HIDDEN_SECTIONS` (currently `["products", "work"]`). A hidden section is skipped everywhere: `HomePage` does not render it, and the header nav (`VISIBLE_NAV_LINKS`), the hero `See our work` button (`HERO_SECONDARY_CTA`) and the footer (`VISIBLE_FOOTER_COLUMNS`: the Products column and the `Work` link) leave out anything tied to it. No component, data file or test of those sections was deleted. To show one again, remove its key from `HIDDEN_SECTIONS` and rebuild.

## Known Quirks

- **The contact form emails the owner through Resend** (`POST /api/contact`). It needs `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (on a domain verified in Resend) and `CONTACT_TO_EMAIL`; until they are set, or while the domain is unverified, visitors see the error banner (with the advice to email or WhatsApp) — never a false confirmation. See [endpoints.md](endpoints.md).
- **The contact rate limit is in memory** (per server instance, reset on a serverless cold start); use a shared store for a hard limit.
- **Placeholders are rendered on purpose** (`[ project image ]`, `[Project name]` …). See [owner-content.md](owner-content.md). The phone line and the WhatsApp button are hidden while the phone number is empty.
- **Animation is progressive enhancement** (see [motion-module.md](motion-module.md)): the hero animates in CSS (no JS), and below-the-fold blocks are revealed by Motion after load. The server HTML is always fully visible; nothing is hidden without JavaScript, with reduced motion, or in print. Motion is added as the `motion` dependency (small `m` components in `LazyMotion`).
- **`copyrightYear` is a constant** (`config/site.ts`): `new Date()` cannot be used in a prerendered Server Component under `cacheComponents: true`.
- **Footer/header logo is re-encoded by `next/image` at quality 100** (allowed in `next.config.ts` via `images.qualities`). The files are never recolored, filtered or inverted; on dark sections the logo sits on an ivory panel.
- **Locale handling uses Next.js 16 root params**, not `setRequestLocale` (see [i18n-module.md](i18n-module.md)). `dynamicParams = false` does not work with `cacheComponents`, so unsupported locales are rejected at runtime with `notFound()`.
- **Arabic copy is written by hand, not machine-translated** — have a native speaker review tone and terminology before launch. Messages use `’` (never a straight `'`).
- **Switching language drops the URL hash** and keeps the scroll position.
- **Arabic uses the Cairo font** for Arabic glyphs only (loaded without preload, so the very first Arabic paint may use a system fallback until it loads).
- **`@types/node` was bumped to `^22`** (matches the installed Node 22) because Vitest 5 requires it.
