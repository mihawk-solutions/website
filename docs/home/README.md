# Home — Documentation

> **Version:** 0.1.0 | **Framework:** Next.js 16.4.6 (App Router) | **React:** 19.3.0

> Mihawk Solutions company homepage (English and Arabic, RTL), built from the approved "Concept 6 — Software House" design (`design/mihawk-concept-6/`).

## Documents

| Document | Description |
|---|---|
| [overview.md](overview.md) | Scope, architecture, route map, flow diagram, known quirks |
| [endpoints.md](endpoints.md) | `POST /api/contact` (Resend email): types, server steps and status codes, env vars, extension point |
| [i18n-module.md](i18n-module.md) | Localization with next-intl: routing, messages, RTL, Arabic typography, metadata |
| [navigation-module.md](navigation-module.md) | Header, section anchors, mobile menu, EN \| عربي switch, skip link |
| [landing-module.md](landing-module.md) | Hero → FAQ content sections and the Footer |
| [contact-module.md](contact-module.md) | Contact panel: WhatsApp, details, form validation and states |
| [components.md](components.md) | Shared UI building blocks and the compound-component pattern |
| [motion-module.md](motion-module.md) | Animation (Motion): what animates, how the progressive scroll reveal works, reduced motion |
| [design-tokens.md](design-tokens.md) | Colors, fonts, motion, contrast ratios |
| [owner-content.md](owner-content.md) | Everything the owner still has to fill in, and where |
| [manual-testing.md](manual-testing.md) | Full manual QA guide (TC-01 … TC-119) |

Automated tests live in `test/home/` (see `test/README.md`).

## Quick Reference

- Locale: `/` → `proxy.ts` → `/en` or `/ar` → `app/[locale]/layout.tsx` (`<html lang dir>`) → `messages/<locale>/*.json` via next-intl
- Page: `/{locale}` → `app/[locale]/page.tsx` → `features/home/HomePage.tsx` → Header → Hero → Services → Why → ~~Products~~ → ~~Work~~ → Process → Engagement → FAQ → Contact → Footer (Products and Work are hidden: `features/home/data/visibility.ts`)
- Content: `features/home/data/*.ts` (structure) + `messages/<locale>/*.json` (text) → hooks → section components (no strings inside components)
- Owner fill-ins: `features/home/data/owner-content.ts` → email · phone · product screenshots, and per language: address · hours · payment terms · case studies
- Form: `ContactForm` → `useContactForm` → `validateContactForm` → `submitContactRequest` → `POST /api/contact` → `handleContactRequest` → Resend email (mail settings missing → error banner)
- Motion: hero → CSS · below-fold reveal → `Reveal` / `RevealList` (Motion `inView`) · menu, chips, banners → `AnimatePresence` · FAQ → `useAnimatedDetails`; reduced motion → none
- Tokens: `app/styles/tokens.css` (`@theme`) → named Tailwind colors only
- Tests: `npm test` (Vitest) · `npm run test:e2e` (Playwright)
