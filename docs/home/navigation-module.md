# Home — Navigation

**Route:** `/{locale}` (`/en`, `/ar`)

**Files:** `features/home/components/header/`, `features/home/hooks/useMobileMenu.ts`, `features/home/hooks/{useLanguage,useLayoutContent}.ts`, `services/i18n/`, `features/home/data/header.ts`, `features/home/data/sections.ts`

```
HomePage
├─ SkipLink                         → #main-content
├─ Header ("use client")            useLanguage() + useMobileMenu()
│  ├─ Link "/" > Logo (horizontal, 52px high)
│  ├─ <nav aria-label="Main navigation"> (hidden below lg)
│  │  └─ NavItemList variant="desktop" → NavItem.Root > NavItem.Link ×3 (VISIBLE_NAV_LINKS)
│  ├─ LanguageSwitch (hidden below lg) → LanguageOptionItem.Root > .Button ×2
│  ├─ ButtonLink "Start a project" → #contact (hidden below lg)
│  ├─ MenuButton (lg:hidden)       aria-expanded / aria-controls / aria-label
│  └─ MobileMenu (id = useId(), only in the page while open or animating out, lg:hidden)
│     ├─ <nav aria-label="Mobile navigation"> NavItemList variant="mobile"
│     └─ LanguageSwitch + ButtonLink "Start a project"
└─ <main id="main-content"> …sections…
```

## Header

- Sticky (`sticky top-0 z-30`), `bg-ivory/95` with backdrop blur and a `line` bottom border.
- Breakpoint: the desktop nav, language switch and CTA show from `lg` (1024 px); below it only the logo and the menu button are shown.
- Logo is a locale-aware link to `/` (→ `/en` or `/ar`) with `aria-label` `Mihawk Solutions — home` (Arabic: `Mihawk Solutions — الصفحة الرئيسية`); the image alt is `Mihawk Solutions`.
- All labels come from the `header` messages (`header.nav.<id>`). Arabic: الخدمات · آلية العمل · الأسئلة الشائعة, CTA `ابدأ مشروعك`, menu `فتح القائمة` / `إغلاق القائمة`.

## Navigation anchors

| Label | Target |
|---|---|
| Services | `#services` |
| Process | `#process` |
| FAQ | `#faq` |
| Start a project (CTA) | `#contact` |

**Hidden for now:** `Products` (`#products`) and `Work` (`#work`) stay in `NAV_LINKS` but are filtered out by `VISIBLE_NAV_LINKS` (see `data/visibility.ts`).

Ids come from `SECTION_IDS` in `data/sections.ts`; hrefs are built with `sectionHref()`. `html { scroll-padding-top: 5.5rem }` keeps the target below the sticky header; smooth scrolling applies only under `prefers-reduced-motion: no-preference`.

## Mobile menu states

| State | Trigger | UI |
|---|---|---|
| Closed (default) | page load | button label `Open menu`, `aria-expanded="false"`, the panel is not in the page (it is only mounted while open or animating out); icon = menu |
| Open | click/tap/Enter/Space on the button (the panel slides open, ≈ 0.2 s) | label `Close menu`, `aria-expanded="true"`, panel visible; icon = close; `aria-controls` points at the panel id |
| Closing | button again · **Escape** (focus returns to the button) · any link inside the panel (nav links and CTA) · viewport widened to ≥ 1024 px | the panel slides closed and is then removed from the page |

There is no focus trap and no scroll lock: the panel is an in-flow disclosure inside the header, not a modal.

## Language switch

`LANGUAGES` = `EN` (`en`) and `عربي` (`ar`, `lang="ar"`, `title="العربية"`), each labelled in its own script. `useLanguage()` returns `active` (the route locale) and `select(code)`. Clicking the other language runs `router.replace(pathname, { locale, scroll: false })` (next-intl): the same page under `/en` ⇄ `/ar`, `<html lang dir>` change, the hash is dropped, the scroll position is kept. Clicking the active language does nothing. `aria-pressed` is true for the current locale. The group is named `Language` / `اللغة`. See [i18n-module.md](i18n-module.md).

## Skip link

First focusable element on the page: `Skip to content` (Arabic: `تخطَّ إلى المحتوى`) → `#main-content` (visible only on focus).

## Accessibility notes

Two `<nav>` landmarks with distinct labels; the menu button announces its state; decorative icons are `aria-hidden`; focus ring is `gold-ink` on light and `gold` on dark/`navy` for the gold panel (see [design-tokens.md](design-tokens.md)).
