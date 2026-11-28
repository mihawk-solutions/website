# Home — Motion

**Route:** `/{locale}` (`/en`, `/ar`)

**Files:** `components/motion/`, `hooks/{useReveal,useAnimatedDetails}.ts`, `lib/{revealOnScroll,stagger,motionSupport}.ts`, `config/motion.ts`, `app/styles/motion.css`, `app/styles/motion-svg.css`, `app/styles/tokens.css`

```
app/[locale]/layout.tsx
└─ NextIntlClientProvider
   └─ MotionProvider ("use client")      LazyMotion (domAnimation, strict) + MotionConfig (timing, reduced motion)
      └─ page
         ├─ Hero                         CSS only: enter-up · draw-stroke · pop-in
         ├─ SectionHeading → Reveal      scroll reveal (Motion inView + animate)
         ├─ *CardList → RevealList       items reveal one after another
         ├─ FaqItem → useAnimatedDetails smooth height on the native <details>
         ├─ MobileMenu                   AnimatePresence: slides open/closed
         ├─ MultiSelect                  AnimatePresence: panel fades; chips pop in/out
         └─ FormStatus                   AnimatePresence: banners slide; check mark draws
```

## Principles ("subtle and premium")

- Short and exact: 0.2 s for UI (menus, chips, banners), 0.5 s for scroll reveals, one easing (`cubic-bezier(0.22, 1, 0.36, 1)`), no bounce. Tokens: `config/motion.ts` (`MOTION`) and `--ease-premium` in `tokens.css`.
- Only `transform`, `opacity` and (menu / FAQ) `height`. Every slide is vertical or a scale, so nothing needs mirroring for Arabic.
- **Progressive enhancement:** the server HTML is always complete and visible. Motion only ever *hides* something after the page has loaded, and only elements that start below the fold. Nothing is hidden without JavaScript, with reduced motion, in a browser without `IntersectionObserver`, or in print.
- Library: [Motion](https://motion.dev) (`motion` package, MIT). Only the small `m` components from `motion/react-m` inside `LazyMotion` (roughly 20 KB gzipped in total with the `domAnimation` feature set loaded up front — the base alone is about 5 KB, and the features could be loaded asynchronously to cut the initial cost) plus the `inView` / `animate` helpers; the full `motion.*` components are not used (a rules test enforces it).

## What animates

| Where | Animation | How |
|---|---|---|
| Hero | Eyebrow, headline, text, buttons, pills and the code card fade up in order (90 ms apart, 0.6 s each, whole sequence under 1 s) | CSS `enter-up` + `[--i:n]` order (no JS: the headline never waits for hydration) |
| Hero | The underline under the gold word draws itself (0.8 s) | CSS `draw-stroke` on a `pathLength="1"` path; mirrored in RTL |
| Hero | The three gold arcs draw in one after another, then the end dot pops | `GoldArcs draw`: `draw-stroke` + `pop-in` |
| Hero | The three arcs keep **flowing outward from their corner as one set**: the whole group fades in close to the corner they curve around (bottom-right), drifts up and out at a constant calm speed (scale 0.9 → 1.1 from that point over a 12 s loop) and fades out, then starts again. Because the arcs move together their spacing never changes, so they cannot cross or fall out of step; the end dot travels with them | `GoldArcs flow`: one `arc-flow` `<g>` around the arcs and the dot (`transform-origin: 95% 95%`, starts 40 % into the loop so it continues from the draw-in without a jump); mirrored with the SVG in RTL |
| Section headings, Why logo badge, Contact panel | Fade up (20 px) as they scroll into view | `Reveal` → `useReveal` → `revealOnScroll` (`inView` + `animate`) |
| Service / pillar / product / case-study / process / engagement / FAQ items | Fade up one after another (70 ms apart, up to 5 steps; a later row starts again from zero) | `RevealList` + `createStagger` |
| Mobile menu | Slides open and closed (height + fade) | `AnimatePresence` + `m.div` |
| Project-type multi-select | Panel fades and drops 6 px; each chip pops in and out; the chip row fades | `AnimatePresence` + `m.div` / `m.li` |
| Form errors | Fade in with a 4 px drop | CSS `fade-in` |
| Success / error banners | Slide in and out; the success check mark draws | `AnimatePresence` + `m.p`, CSS `draw-stroke` |
| Submit button | A small spinner while sending (only spins when motion is allowed) | `components/ui/Spinner` |
| FAQ | Answer height and fade animate on open and close; the `+` starts turning immediately | `useAnimatedDetails` on the native `<details>` |

The arcs' direction, speed and spacing are tuned in `app/styles/motion-svg.css` (`@keyframes arc-flow`, `--flow-duration`).

Unchanged CSS motion: card hover lift, the blinking code cursor, the chevron/`+` rotations, smooth anchor scrolling.

## How the scroll reveal works

1. `useReveal` is a callback ref. After mount it returns early unless `canRevealOnScroll()`: the browser can report the motion preference (`matchMedia`), the visitor has not asked for reduced motion, and `IntersectionObserver` exists.
2. Only targets entirely below the viewport (`isBelowFold`) are touched: `revealOnScroll` sets inline `opacity: 0` and `translateY(20px)` and `data-reveal`.
3. When the element enters (8 % before the bottom edge), `inView` fires once: the element animates to its normal state, delayed by `createStagger` when several enter in the same frame.
4. When the animation ends, the inline styles and `data-reveal` are **removed**, so the element goes back to its normal CSS (card hover lifts keep working).
5. `@media print` forces `[data-reveal]` visible, so printing or "save as PDF" never loses sections that were not scrolled to.

## How the FAQ animation works

`useAnimatedDetails` handles the click on a `<summary>` only when motion is allowed (otherwise the browser toggles it natively, so the answers stay in the HTML and keyboard/screen-reader behavior is the browser's). Opening: `open` is set, then the height animates from 0 to the measured height. Closing: the height animates to 0, then `open` is removed. Inline height/opacity are cleared afterwards; a click during an animation is ignored. `data-state` (`open` / `closed`) flips at once and drives the `+` rotation.

## Reduced motion

Honoured everywhere: CSS animations are inside `prefers-reduced-motion: no-preference`; `MotionProvider` reads `useReducedMotion()` and sets `skipAnimations` (so menus, chips and banners jump to their end state — Motion's own `reducedMotion="user"` would still animate opacity and height); the scroll reveal and the FAQ animation do not start; the spinner does not spin.

## States

| State | Behavior |
|---|---|
| Default | everything described above |
| JavaScript off / not yet hydrated | complete static page; hero still animates (CSS); FAQ toggles natively |
| Reduced motion | no animation; nothing hidden |
| Print | all content shown |
| Browser without IntersectionObserver | no scroll reveal (content stays visible) |

## Tests

Unit: `stagger.test.ts`, `motionSupport.test.ts`, `revealOnScroll.test.ts`. Integration: `Reveal.test.tsx` (below fold, on screen, reduced motion, no IntersectionObserver, cleanup), `FaqAnimated.test.tsx`, and the existing menu / chip / banner tests (they wait for exits). The test render helper sets `MotionGlobalConfig.skipAnimations`. E2E: `motion.spec.ts` (reveal, hero, FAQ, mobile menu, print, reduced motion).

## Ideas for later

Load Motion's features asynchronously (`LazyMotion features={() => import(...)}`) to shrink the initial bundle; scroll-progress bar and current-section highlight in the header, process connector that draws as you scroll, Why-section logo ring sweep, typing code card, crossfade between `/en` and `/ar` (View Transitions).
