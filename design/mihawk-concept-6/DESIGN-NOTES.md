# Mihawk Solutions — Website Concept 6 ("Software House")

`concept-6.html` is the approved visual reference. Open it in a browser. It is a static mockup, not production code: rebuild it properly in the repo's stack.

## Brand
- Logo: use the files in `assets/` exactly as they are. **Never recolor the logo.** On dark sections, place it on a light (ivory) panel.
  - `mihawk-logo-horizontal.png`: header, footer
  - `mihawk-logo-vertical.png`: "Why Mihawk" circle badge
- Slogan: "Sharp Vision. Smart Solutions."

## Design tokens (from the mockup)
| Token | Value | Use |
|---|---|---|
| navy | #0F1B2D | primary dark, text |
| navy-deep | #0A1322 | footer, code window |
| navy-soft | #142238 / #1E2D47 / #2E3D58 | dark-surface variants, borders |
| gold | #D9B653 | accent, CTAs, arcs |
| gold-ink | #8A6A14 | gold text on light backgrounds (AA contrast) |
| ivory | #F6F4EE | page background |
| sand | #EDE9DE | alternate light section |
| line | #E2DDD0 / #CFC8B6 | borders on light |
| slate | #4A5468 | body text on light |
| mist | #C9CFDA / #9AA3B5 | body text on dark |

Fonts (Google): **Manrope** 400–800 (UI and headings), **JetBrains Mono** (labels, code), **Cormorant Garamond** italic 500 (the "Smart solutions." accent only).

## Page sections (in order)
1. Sticky header: logo, nav (Services, Products, Work, Process, FAQ), EN | عربي switch (**visual only for now, no translation**), "Start a project" CTA; collapses to a menu button on small screens.
2. Hero (dark navy, dot grid, gold arcs): mono eyebrow, headline with gold "precision." + underline stroke, two CTAs, capability pills; code-editor card with blinking cursor and two floating badges.
3. `01 — services`: 6 cards with a cut top-right corner (clip-path), the last card dark.
4. `02 — why mihawk`: dark band, vertical logo in ivory circle with gold ring, 4 pillars.
5. `03 — products`: Mihawk Dental (dark card) and Mihawk Inventory (light card), each with a **screenshot placeholder** and a link to its subdomain.
6. `04 — selected work`: 3 case-study cards (**placeholders**).
7. `05 — process`: 4 steps with gold connecting lines.
8. `06 — engagement`: Custom build / Monthly care (gold border) / Subscription.
9. `07 — faq`: 5 expandable items.
10. Contact: gold panel with WhatsApp button, contact details, and a form (name, email, project type select, message).
11. Footer: logo on ivory card, link columns, copyright.

## Behaviour
- Fully responsive (mobile first). In the mockup, layouts wrap with flex/grid and headings scale with `clamp()`.
- Sections fade/slide in on scroll; cards lift on hover. Respect `prefers-reduced-motion`.
- Decorative SVGs are `aria-hidden`; interactive elements are real `<a>`/`<button>`/`<input>`.

## Placeholders still to be filled by the owner
Product screenshots, case-study content/images, email, phone (WhatsApp link), address, working hours, FAQ payment terms.
