# Home — Localization (English / Arabic)

**Route:** `/{locale}` — `/en` and `/ar` (the locale prefix is always present; `/` redirects)

**Files:** `services/i18n/`, `proxy.ts`, `messages/{en,ar}/`, `app/[locale]/`, `features/home/hooks/{useLanguage,useSectionCopy,useListContent,useLayoutContent}.ts`, `features/home/data/owner-content.ts`, `app/styles/arabic.css`, `config/fonts.ts`

```
proxy.ts                         next-intl middleware (Next.js 16 "proxy"): redirects / and unprefixed paths
services/i18n/
├─ routing.ts                    locales ["en","ar"], default "en", localePrefix "always", LOCALE_DIRECTIONS
├─ navigation.ts                 Link, redirect, usePathname, useRouter, getPathname (locale-aware)
├─ messages.ts                   MESSAGE_NAMESPACES + loadMessages(locale)
├─ request.ts                    getRequestConfig: locale from the [locale] root param + messages
└─ index.ts                      re-exports routing + navigation (import from "@/services/i18n")
messages/<locale>/<namespace>.json   one small file per namespace
app/[locale]/
├─ layout.tsx                    <html lang dir>, NextIntlClientProvider, generateMetadata, generateStaticParams
├─ page.tsx                      <HomePage />
├─ not-found.tsx                 localized 404
└─ [...rest]/page.tsx            unknown paths → notFound()
```

## Routing

| Request | Result |
|---|---|
| `/en`, `/ar` | the page in that language |
| `/` | redirect to the best locale: the `NEXT_LOCALE` cookie first, then the browser's `Accept-Language`, else `/en` |
| `/fr` or any other unsupported prefix | redirected to `/en/fr`, which is a **404** |
| `/en/anything-else`, `/ar/anything-else` | localized **404** page (HTTP 404) |

The proxy matcher skips `api`, `trpc`, `_next`, `_vercel` and any path containing a dot (`/brand/*.png`, `/favicon.ico`). Section anchors are relative (`#services`), so they work under either prefix.

`app/[locale]/layout.tsx` is the root layout (there is no `app/layout.tsx`). It sets `<html lang="en|ar" dir="ltr|rtl">`. The locale comes from Next.js **root params** (`next/root-params`) inside `services/i18n/request.ts`, so `setRequestLocale` is not used; `generateStaticParams` returns both locales so each page is prerendered (required with `cacheComponents`).

## Messages

Every visible string is a message; components never contain UI text. Namespaces (one JSON file each, per locale):

| Namespace | Holds |
|---|---|
| `metadata` | page title, description |
| `header` | nav labels (`nav.<id>`), aria labels, skip link, CTA |
| `hero` | eyebrow, headline (rich text), description, CTAs, badges, capability pills |
| `sections` | label / title / accent / description of sections 01 – 07 |
| `services`, `why`, `products`, `work`, `process`, `engagement`, `faq` | list item copy by id (`services.items.<id>.title` …) |
| `contact` | headline, form labels, project-type options, chip/aria text, success and error banners |
| `validation` | form error messages (parameterized with `{nameMin}`, `{nameMax}`, `{messageMin}`, `{messageMax}`) |
| `footer` | tagline, copyright (`{year}`, `{name}`), column titles and link labels |
| `notFound` | 404 page |

How the data and the messages meet:

- `features/home/data/*.ts` keep only structure (ids, icons, hrefs, tones, section ids). Hooks (`useServices`, `useFaqItems`, `useNavLinks`, `useFooterColumns`, `useProjectTypes` …) combine them with the current locale's messages into the same typed items the compound list components already render.
- The hero headline is a single rich message (`We engineer software with a hawk’s <highlight>precision.</highlight>`) rendered with `t.rich`, so the gold word can sit anywhere in the Arabic sentence.
- Validation rules return **message keys**; `useValidationMessage` translates them. Numeric limits are passed as strings so the output is `2000`, not a locale-formatted `2,000`.
- Rules for writing messages: use the curly apostrophe `’` (a straight `'` is an ICU escape character); `{name}` is a placeholder; `<tag>…</tag>` is rich text. Arrows are direction-aware text (`→` in English, `←` in Arabic).
- Owner content is localized too: `features/home/data/owner-content.ts` keeps email, phone and product screenshots once, and the address, hours, payment terms and case studies per language under `localized.en` / `localized.ar`.

### Adding or changing text

1. Edit the key in **both** `messages/en/<ns>.json` and `messages/ar/<ns>.json` (`npm test` fails when the key sets, placeholders or tags differ, when a message does not parse, or when an Arabic string was left identical to the English one).
2. New list item: add its id to the data file and its copy to both locales.
3. New language: add the code to `services/i18n/routing.ts` (`locales`, `LOCALE_DIRECTIONS`, `SITE.ogLocales`), a `messages/<code>/` folder with every namespace, a `localized.<code>` block in `owner-content.ts`, and a `LANGUAGES` entry (labelled in its own script).

## Language switch

`useLanguage` reads the current locale (`useLocale`) and, on click, calls `router.replace(pathname, { locale, scroll: false })` from `@/services/i18n`: the same page in the other language, no jump to the top. The URL hash is not preserved. Clicking the current language does nothing. Buttons: `EN` and `عربي` (each in its own script, `lang` attribute set), `aria-pressed` follows the route locale. The mobile menu shares the same switch.

## Right-to-left and Arabic typography

| Concern | Handling |
|---|---|
| Document | `<html lang="ar" dir="rtl">` on `/ar`; layout uses logical utilities (`start-`, `end-`, `ms-`, `ps-`, `text-start`), enforced by `projectRules.test.ts` |
| Cut-corner cards | top-right cut in LTR, **top-left** in RTL (`cut-corner` utility) |
| Decorative arcs | mirrored horizontally in RTL (`rtl:-scale-x-100`) |
| Process connector | gradient direction flips (`rtl:bg-linear-to-l`) |
| Menu icon | mirrored in RTL |
| Code card | always `dir="ltr"` (it is code) |
| Email and phone | `dir="ltr"` spans/links so `+20 100…` and addresses do not scramble |
| Arabic font | Cairo (`--font-arabic`) is the **last** family in `font-sans`, `font-mono` and `font-accent`, so Latin text keeps Manrope/JetBrains Mono/Cormorant and Arabic glyphs come from Cairo; it is loaded without `<link rel="preload">` and only downloaded when Arabic text appears |
| Tracking and line height | `app/styles/arabic.css`: letter-spacing 0 (negative tracking breaks Arabic joins) and line height 1.25 – 1.3 for `text-display` / `text-heading` (Latin 1.02 / 1.06 clips Arabic marks) |
| Numbers | Western digits (`01 — الخدمات`, `2026`) |

## Metadata

`generateMetadata` (layout) builds, per locale: title and description from `metadata` messages, `openGraph.locale` (`en_US` / `ar_EG`), `openGraph.url` and `alternates.canonical` = `/{locale}`, and `alternates.languages` = `en`, `ar`, `x-default` (→ `/en`) as hreflang links. The Open Graph image is the horizontal logo for both.

## UI states

Loading and empty states do not exist. Error: unsupported locale or unknown path → localized 404 (`notFound` messages: `Page not found` / `الصفحة غير موجودة`, with a link back to `/{locale}`). Success: switching language lands on the other locale's page.

## Tests

`messages.test.ts` (parity, placeholders, tags, real ICU formatting, untranslated strings), `i18nRouting.test.ts`, `useLanguage.test.ts`, `Arabic.test.tsx` (exact Arabic strings, RTL markup, no missing keys in either locale), `arabic.spec.ts` (redirects, RTL, 404, hreflang, language switch). Integration tests render with the real `NextIntlClientProvider` and the real messages (a deliberate choice so Arabic and English strings can be asserted); `@/services/i18n` is mocked per file.
