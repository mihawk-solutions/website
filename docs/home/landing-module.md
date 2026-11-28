# Home — Landing sections

> **Products (03) and Selected Work (04) are hidden for now** (`features/home/data/visibility.ts`). Their components and data are untouched and documented below; the hero `See our work` button, the `Products`/`Work` nav links and the matching footer links are hidden with them.

**Route:** `/{locale}` (`/en`, `/ar`)

**Files:** `features/home/components/{hero,services,why,products,work,process,engagement,faq,footer}/`, `features/home/data/*.ts`

```
<main id="main-content">
├─ Hero (aria-labelledby="hero-heading", dark navy)
│  ├─ dot-grid + GoldArcs variant="hero"
│  ├─ eyebrow · h1 + HighlightWord · description · ButtonLink gold + outline · CapabilityPillList
│  └─ CodeCard (CodeLineList) + FloatingBadge ivory (Deployed to production) + FloatingBadge gold (RTL ready · عربي)
├─ Section#services        SectionHeading "01 — services" → ServiceCardList (ServiceCard.Root/Header/Title/Description ×6)
├─ Section#why-mihawk navy SectionHeading "02 — why mihawk" + accent → LogoBadge + PillarList (Pillar.Root/Title/Description ×4) + GoldArcs "subtle"
├─ Section#products        SectionHeading "03 — products" → ProductCardList (ProductCard.Root/Screenshot/Body/Heading/Description/Link ×2)
├─ Section#work sand       SectionHeading "04 — selected work" + link → CaseStudyCardList (CaseStudyCard.Root/Media/Body/Meta/Title/Summary ×3)
├─ Section#process         SectionHeading "05 — process" → ProcessStepList <ol> (ProcessStep.Root/Marker/Title/Description ×4)
├─ Section#engagement navy SectionHeading "06 — engagement" → EngagementCardList (EngagementCard.Root/Tag/Title/Description ×3)
├─ Section#faq narrow      SectionHeading "07 — faq" (centered) → FaqItemList (FaqItem.Root/Question/Answer ×5, native <details>)
└─ Section#contact         see contact-module.md
<Footer>                   logo on ivory card · FooterColumnList (FooterColumn.Root/Title/Links > FooterLink.Root/Anchor) · copyright
```

Structure (ids, icons, hrefs, tones) comes from `features/home/data/` (`hero.ts`, `services.ts`, `why.ts`, `products.ts`, `work.ts`, `process.ts`, `engagement.ts`, `faq.ts`, `footer.ts`, `sections.ts`); **all text comes from `messages/<locale>/`** (English and Arabic, see [i18n-module.md](i18n-module.md)) and the owner text from `owner-content.ts`. The English copy is quoted below; the Arabic copy is in `messages/ar/` and TC-88 – TC-100. Section labels (`01 — services` / `01 — الخدمات` …) are rendered in the mono font.

## Hero

| Element | Behavior |
|---|---|
| h1 | `We engineer software with a hawk’s precision.` — `precision.` is gold with a decorative underline stroke (`aria-hidden` SVG). The only `h1` on the page. |
| Primary CTA | `Book a free consultation →` → `#contact` (gold solid) |
| Secondary CTA | `See our work` → `#work` (outline) — **hidden while Selected Work is hidden** (`HERO_SECONDARY_CTA` is `null`) |
| Capability pills | list labelled `Capabilities`: Web · Mobile · SaaS · ERP / CRM · Cloud |
| Code card | `<figure aria-label="mihawk.config.ts">`; the blinking `▍` cursor is `aria-hidden` and animates only under `prefers-reduced-motion: no-preference` |
| Badges | `Deployed to production` (ivory, check icon) and `RTL ready · عربي` (gold) |
| Arcs | decorative; at 35 % opacity below `lg`, full opacity from `lg` |

## Services (01) and Why Mihawk (02)

- Six cut-corner cards (clip-path, 34 px cut) in an auto-fit grid (min 300 px). Titles: Web applications, Mobile apps, ERP & CRM, UI/UX design, Cloud & DevOps, Maintenance & support. **Only the last card is dark** (`tone: "dark"` in data).
- On hover a card lifts 4 px (no movement under reduced motion) and casts a soft two-layer shadow that **follows the cut corner** (a `drop-shadow` on the wrapper, because the card's `clip-path` would cut a normal `box-shadow` off).
- Why Mihawk: vertical logo on an ivory circle with a 6 px gold ring (logo never recolored), headline `Sharp vision.` + italic Cormorant `Smart solutions.`, four pillars.

## Products (03) — hidden for now

| Product | Tag | Link |
|---|---|---|
| Mihawk Dental (dark card) | healthcare | `https://dental.mihawksolutions.com` (text `dental.mihawksolutions.com →`) |
| Mihawk Inventory (light card) | operations | `https://inventory.mihawksolutions.com` (text `inventory.mihawksolutions.com →`) |

States: **placeholder** (default) shows a dashed 16:9 frame with `[ screenshot ]` and `<Product> — placeholder`; **image** shows the `next/image` once `OWNER_CONTENT.productScreenshots.<dental|inventory>` is set to a path under `/public` (one config value per product). Links open in the same tab.

## Selected work (04) — hidden for now

Three placeholder cards from `OWNER_CONTENT.caseStudies` (`[CLIENT TYPE] · [YEAR]`, `[Project name]`, `[Challenge in one line.] [What we built and the result.]`, image tones navy / gold / navy-soft). Setting `imageSrc` swaps the `[ project image ]` frame for the image. Header link `Discuss your project →` → `#contact`. This is the only sand section, so its label uses `gold-ink-deep` (contrast, see [design-tokens.md](design-tokens.md)).

## Process (05) and Engagement (06)

- Process: ordered list of four steps (01 Discover, 02 Design, 03 Develop, 04 Deploy & support). Steps 1–3 have a gold→line connector; step 4 is a gold circle with no connector.
- Engagement: Custom build (`project`), **Monthly care** (`retainer`, gold border + `navy-soft` fill), Subscription (`saas`).

## FAQ (07)

Five native `<details>`/`<summary>` items, all collapsed on load; any number can be open at once. The `+` indicator rotates 45° when open (no transition under reduced motion) and is `aria-hidden`. Questions: How long does a project take? · Who owns the source code? · Do you support Arabic? · What happens after launch? · How do payments work? The last answer is `OWNER_CONTENT.paymentTerms`: an upfront payment toward the agreed total for custom applications, then either the full balance at launch and delivery, or installments (the app launches when ready; the source code is handed over after the final installment).

## Footer

Horizontal logo inside an ivory card on `navy-deep`; tagline `// sharp vision. smart solutions.`; columns Services (3 anchors to `#services`) and Company (`#process`, `#contact`); the Products column (the two subdomains) and the `Work` link return when their sections are re-enabled; `© 2026 Mihawk Solutions. All rights reserved.` (year from `SITE.copyrightYear`).

## UI states

| State | Where |
|---|---|
| Loading / empty / error | none: all content is static |
| Placeholder | product screenshots, case studies, contact details |
| Hover | cards (lift), nav links (`gold-ink`), buttons (color change) |
| Focus-visible | 2 px outline, 3 px offset, color adapts to the background |
| Reduced motion | no hero entrance, no scroll reveal, no card lift, no cursor blink, no smooth scroll, no FAQ animation or icon transition (see [motion-module.md](motion-module.md)) |
