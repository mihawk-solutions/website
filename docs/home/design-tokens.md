# Home — Design tokens

> **Version:** 0.1.0 | **Framework:** Next.js 16.4.6 (App Router) | **React:** 19.3.0

Tailwind v4 is configured in CSS: `app/styles/tokens.css` (`@theme static`). `--color-*: initial` removes the default palette, so **only the names below exist** (`bg-navy`, `text-gold-ink`, `border-line` …). Never use arbitrary color values (`bg-[#123456]`); add a named token instead.

## Colors

| Token | Value | Use |
|---|---|---|
| `navy` | `#0F1B2D` | primary dark, text |
| `navy-deep` | `#0A1322` | footer, code window |
| `navy-soft` | `#142238` | featured engagement card, dark placeholder frame |
| `navy-soft-2` | `#1E2D47` | hairlines on dark, third case-study tone |
| `navy-soft-3` | `#2E3D58` | borders on dark, pill borders, code-window border |
| `navy-edge` | `#45526A` | outline-button border, dashed placeholder border, window dots |
| `navy-dot` | `#22324D` | hero dot grid |
| `gold` | `#D9B653` | accent, CTAs, arcs, contact panel |
| `gold-ink` | `#8A6A14` | gold text on ivory / white |
| `gold-ink-deep` | `#7A5C0E` | gold text on sand (added: `gold-ink` fails AA there) |
| `ivory` | `#F6F4EE` | page background, form panel |
| `sand` | `#EDE9DE` | alternate light section (Selected Work) |
| `paper` | `#FFFFFF` | card surfaces, inputs |
| `line` | `#E2DDD0` | borders on light |
| `line-strong` | `#CFC8B6` | input / language switch borders |
| `slate` | `#4A5468` | body text on light |
| `mist` | `#C9CFDA` | body text on dark |
| `mist-dim` | `#9AA3B5` | muted text on dark (footer, code comments) |
| `mint` | `#A8D5BA` | code strings |
| `danger` | `#B3261E` | form errors |
| `success` | `#1E6B43` | form success |

Mockup colors that were not in `DESIGN-NOTES.md` were mapped to the nearest token (`#2A3852` → `navy-soft-3`, `#1E2A40` → `navy-soft-2`, `#3A4864` → `navy-edge`, `#16243A` → `navy-soft`). The only literal hex in code is `THEME_COLOR` in `config/brand.ts` (browser theme color metadata needs a literal; it mirrors `navy`).

## Fonts (`config/fonts.ts`, `next/font/google`, self-hosted)

| Variable | Font | Tailwind | Use |
|---|---|---|---|
| `--font-manrope` | Manrope 400–800 | `font-sans` (body default) | UI and headings |
| `--font-jetbrains-mono` | JetBrains Mono 400/500 | `font-mono` | labels, pills, code |
| `--font-cormorant` | Cormorant Garamond italic 500 | `font-accent` | the "Smart solutions." accent only |
| `--font-arabic` | Cairo (variable, Arabic subset) | last family in `font-sans`, `font-mono` and `font-accent` | Arabic glyphs on `/ar` (no preload; downloaded only when Arabic text is shown) |

Type scale tokens: `text-display` (hero h1, `clamp(2.875rem, 6.4vw, 5.75rem)`) and `text-heading` (section h2, `clamp(2.125rem, 4vw, 3.5rem)`), each with line height, tracking and weight.

### Arabic typography (`app/styles/arabic.css`)

Inside `:lang(ar)`: `text-display` and `text-heading` get `letter-spacing: 0` and line heights of 1.25 / 1.3 (the Latin values — −0.035em / −0.03em tracking, 1.02 / 1.06 — break Arabic letter joining and clip marks); `.tracking-tight` and `leading-[1.04]` are neutralized the same way. Direction-sensitive utilities: `cut-corner` mirrors to the top-left, `rtl:-scale-x-100` on arcs and the menu icon, `rtl:bg-linear-to-l` on the process connector.

## Motion

| Effect | Implementation | Reduced motion |
|---|---|---|
| Hero arcs flowing outward (loop, 12 s) | CSS `arc-flow` on one `<g>` around all three arcs; scales the set from the corner they curve around | not applied (arcs stay still) |
| Hero entrance, underline and arc drawing | CSS `enter-up`, `draw-stroke`, `pop-in` (`--ease-premium`, 0.6 s, ordered by `[--i:n]`) | not applied |
| Scroll reveal (fade + 20 px rise, staggered) | Motion: `useReveal` → `inView` + `animate`, all browsers; starts visible and only hides below-the-fold blocks after load (see [motion-module.md](motion-module.md)) | not applied |
| Mobile menu, multi-select panel and chips, form banners | Motion `AnimatePresence` (0.2 s) | skipped (instant) |
| FAQ open / close | `useAnimatedDetails` (height + fade, 0.2 s) | native toggle |
| Form error text | CSS `fade-in` | not applied |
| Card hover lift (−4 px + shadow) | `card-lift` utility | shadow only, no movement |
| Code cursor blink | `animate-blink` (`1s steps(1) infinite`) via `motion-safe:` | static cursor |
| Smooth anchor scroll | `html { scroll-behavior: smooth }` | not applied |
| FAQ `+` rotation | `transition-transform` + `group-data-[state=open]:rotate-45` | `motion-reduce:transition-none` |

## Contrast (WCAG AA, normal text needs ≥ 4.5 : 1)

| Pair | Ratio (approx.) | Result |
|---|---|---|
| `gold-ink` on `ivory` | 4.6 | pass |
| `gold-ink` on `paper` | 5.1 | pass |
| `gold-ink` on `sand` | 4.2 | **fail** → labels on sand use `gold-ink-deep` (5.2, pass) |
| `slate` on `ivory` / `paper` | > 7 | pass |
| `navy` on `gold` | > 8 | pass |
| `gold` on `navy` / `navy-soft` / `navy-deep` | > 8 | pass |
| `mist` on `navy` | > 10 | pass |
| `mist-dim` on `navy-deep` | 7.4 | pass |
| `danger` / `success` on `ivory` | > 6 | pass |

Focus ring: `gold-ink` by default, `gold` inside `data-tone="navy"` regions (header excluded: it is light), `navy` inside `data-tone="gold"` (contact panel).

## Custom utilities (`app/styles/utilities.css`)

`section-y`, `section-pb` (fluid section padding) · `auto-grid` (+ `[--min:300px]`) · `cut-corner` · `dot-grid` · `card-lift` · `card-lift-clipped` (hover lift + drop-shadow for clip-path cards) · (`motion.css`) `enter-up`, `draw-stroke`, `pop-in`, `fade-in`, `arc-flow`. Easing token: `--ease-premium`; shared JS timing: `config/motion.ts`.
