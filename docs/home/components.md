# Home — Components

> **Version:** 0.1.0 | **Framework:** Next.js 16.4.6 (App Router) | **React:** 19.3.0

## Shared UI (`components/ui/`)

Props types live in `components/ui/types.ts`. No component takes more than 6 props.

| Component | Props | Purpose |
|---|---|---|
| `Section` | `id`, `tone` (`ivory`·`sand`·`navy`), `padding` (`both`·`bottom`), `width` (`page`·`narrow`), `decoration`, `children` | Page band: background, centered container, and the heading context (`<id>-heading`, tone) |
| `SectionHeading` | `label`, `title`, `accent?`, `description?`, `layout` (`split`·`center`·`flush`), `children?` | Mono label + h2 + optional accent/description/aside. Label color follows the section tone. Client component (reads `Section` context) |
| `ButtonLink` / `Button` | `href`·`type`, `variant` (`gold`·`navy`·`outline`), `size` (`md`·`lg`), `icon?`, `className?`·`disabled?`, `children` | The CTA look, from one `buttonStyles()` source. `ButtonLink` opens absolute URLs in a new tab with `rel="noopener noreferrer"` |
| `CutCornerCard` | `tone` (`light`·`dark`), `className?`, `children` | Cut top-right corner (`cut-corner` utility); on hover it lifts 4 px and casts a soft shadow that follows the cut corner (`card-lift-clipped` wrapper with a `drop-shadow`, since a `box-shadow` is clipped away by the `clip-path`) |
| `GoldArcs` | `variant` (`hero`·`subtle`·`ink`), `className?` | Decorative arc SVG (`aria-hidden`); presets in `arcs.ts`. Used in Hero, Why Mihawk, Contact |
| `MediaSlot` | `media` (`src`, `alt`, `label`, `caption?`), `tone`, `aspect` (`video`·`photo`), `className?` | `next/image` when `src` is set, otherwise a marked placeholder (`data-placeholder="true"`) |
| `Logo` | `variant` (`horizontal`·`vertical`), `sizes`, `className?`, `decorative?` | The logo file from `config/brand.ts`, unmodified |
| `Spinner` | — | Small loading ring for buttons (spins only when motion is allowed) |
| `Icon` | `name`, `className?` | Decorative stroke icon (`aria-hidden`), color via `currentColor` |

## Compound list items (React Context)

Every repeated list item is a compound component built with `createItemContext` (`lib/createItemContext.tsx`): `Root` receives the item and provides it through context; sub-components read it with the generated `useItem()` hook, so no data is prop-drilled. Using a sub-component outside its `Root` throws `<Name> sub-components must be rendered inside <Name>.Root`.

| Compound | Parts | Rendered by | Data |
|---|---|---|---|
| `NavItem` | Root, Link | `NavItemList` | `NAV_LINKS` |
| `LanguageOptionItem` | Root, Button | `LanguageSwitch` | `LANGUAGES` |
| `CapabilityPill` | Root, Label | `CapabilityPillList` | `CAPABILITIES` |
| `CodeLine` | Root, Tokens | `CodeLineList` | `CODE_LINES` |
| `ServiceCard` | Root, Header, Title, Description | `ServiceCardList` | `SERVICES` |
| `Pillar` | Root, Title, Description | `PillarList` | `PILLARS` |
| `ProductCard` | Root, Screenshot, Body, Heading, Description, Link | `ProductCardList` | `PRODUCTS` |
| `CaseStudyCard` | Root, Media, Body, Meta, Title, Summary | `CaseStudyCardList` | `OWNER_CONTENT.caseStudies` |
| `ProcessStep` | Root, Marker, Title, Description | `ProcessStepList` | `PROCESS_STEPS` |
| `EngagementCard` | Root, Tag, Title, Description | `EngagementCardList` | `ENGAGEMENT_PLANS` |
| `FaqItem` | Root, Question, Answer | `FaqItemList` | `FAQ_ITEMS` |
| `FooterColumn` / `FooterLink` | Root, Title, Links / Root, Anchor | `FooterColumnList` / `FooterLinkList` | `FOOTER_COLUMNS` |
| `ContactLine` | Root, Text | `ContactLineList` | `buildContactLines(OWNER_CONTENT.contact)` |
| `FormField` | Root, Input, Select, TextArea | `ContactForm` | field meta (id, name, error) |
| `MultiSelectChip` | Root, Label, Remove | `MultiSelectChipList` | selected `ProjectTypeOption`s |
| `MultiSelectOption` | Root, Checkbox | `MultiSelectOptionList` | `PROJECT_TYPES` |

`Section` → `SectionHeading` use the same factory (`components/ui/section-context.ts`).

Why `<Name>List` exports: a Server Component cannot write `ServiceCard.Root` for a client module ("You cannot dot into a client module from a server component"). The list wrapper lives in the client file and is imported by name.

## Motion (`components/motion/`)

| Component | Props | Purpose |
|---|---|---|
| `MotionProvider` | `children` | `LazyMotion` (small `m` components) + shared timing; skips every Motion animation under reduced motion. Mounted once in `app/[locale]/layout.tsx` |
| `Reveal` | `className?`, `children` | Fades its content up when it scrolls into view (visible from the start; see `useReveal`) |
| `RevealList` | `ordered?`, `className?`, `children` | A `<ul>`/`<ol>` whose items reveal one after another. Used by every `*CardList`, `PillarList`, `ProcessStepList`, `FaqItemList` |

Details: [motion-module.md](motion-module.md).

## Hooks and utilities (logic out of the components)

| File | Responsibility |
|---|---|
| `hooks/useMobileMenu.ts` | open state, Escape + desktop-resize closing, focus return, delegated link-click closing, `useId` for `aria-controls` |
| `hooks/useMultiSelect.ts` | open state of the project-type panel; Escape / outside-click / focus-leave closing; focus return after removing a chip |
| `hooks/useReveal.ts` (root `hooks/`) | callback ref behind `Reveal` / `RevealList` |
| `hooks/useAnimatedDetails.ts` (root `hooks/`) | smooth open/close of a native `<details>` (FAQ), native when motion is not allowed |
| `lib/{revealOnScroll,stagger,motionSupport}.ts` | DOM reveal helper, same-frame stagger, reduced-motion / capability checks |
| `hooks/useLanguage.ts` | current locale + `select(code)` → `router.replace(pathname, { locale, scroll: false })` |
| `hooks/useSectionCopy.ts` | label / title / accent / description of a section from the `sections` messages |
| `hooks/useListContent.ts` | `useServices`, `usePillars`, `useProducts`, `useProcessSteps`, `useEngagementPlans`, `useFaqItems`, `useCapabilities`: structural data + messages → typed items |
| `hooks/useLayoutContent.ts` | `useNavLinks`, `useFooterColumns`, `useCaseStudies`, `useContactLines`, `useProjectTypes`, `useValidationMessage` |
| `utils/ownerContent.ts` | `getLocalizedOwnerContent(locale)`, `getContactDetails(locale)` |
| `services/i18n/` | routing, locale-aware navigation (`Link`, `useRouter`, `usePathname`), request config, message loader |
| `hooks/useContactForm.ts` | values, errors, status, `isSubmitting`, change/blur/submit handlers, first-invalid focus |
| `utils/validation.ts` | `validateContactForm`, `validateContactField`, `normalizeContactValues`, `EMAIL_PATTERN` |
| `utils/phone.ts` | `normalizePhone`, `buildWhatsAppUrl` |
| `utils/contactLines.ts` | `buildContactLines` |
| `utils/placeholder.ts` | `isPlaceholder` (`[BRACKETED]` detection) |
| `data/visibility.ts` | `HIDDEN_SECTIONS`, `isSectionVisible`, `filterVisible`: one switch that hides a section and every link to it |
| `data/contact-details.ts` | `WHATSAPP_URL`: derived once from `OWNER_CONTENT.contact.phone` (`null` while it is empty, which hides the WhatsApp button) |
| `api.ts` | `submitContactRequest` (browser: `POST` to `SITE.contactEndpoint`, default `/api/contact`) |
| `server/handleContactRequest.ts` | the route's logic: size cap → JSON → validation → mail config → rate limit → send → status codes |
| `server/parseContactRequest.ts` | untrusted body → `ContactRequest` (shape check, trim, de-duplicate, same rules as the form) or `null` |
| `server/buildContactEmail.ts` / `sendContactEmail.ts` | plain-text email with Reply-To; Resend call |
| `server/mailConfig.ts` / `rateLimit.ts` | env settings read per request; in-memory rate limiter + client IP |

## Rules enforced by `test/home/unit/projectRules.test.ts`

Source files ≤ 150 lines · no raw hex colors outside `config/brand.ts` · no arbitrary Tailwind color values · no tests inside source folders · `features/home/api.ts` declares no types.

## Rules enforced by `test/home/unit/projectRules.test.ts` (i18n additions)

No `next/link` / `next/navigation` imports in `features/`, `components/`, `lib/` (use `@/services/i18n`) · no physical `left/right/ml/mr/pl/pr` utilities (use logical ones) · `messages/**/*.json` and `services/**` also stay within 150 lines · `proxy.ts` applies the locale routing · the Resend key and `features/home/server` are never referenced from client-side code.
