# Home — Manual Testing Guide

> **Version:** 0.1.0 | **Framework:** Next.js 16.4.6 (App Router) | **React:** 19.3.0

## Conventions

- **Route:** cases run on `/en` (English, left-to-right) unless a case says `/ar`. `/` redirects to a locale (TC-85). Section anchors are `/{locale}#services`, `#why-mihawk`, `#products`, `#work`, `#process`, `#engagement`, `#faq`, `#contact`.
- **Auth / roles:** none. The page is public; there are no guards or role-based views.
- **Localization:** two locales ship: **English** (`en`, LTR) and **Arabic** (`ar`, RTL). `fr` and `tr` are **not shipped**. Re-run TC-01 – TC-14 and TC-19 – TC-76 on `/ar` as well (the visible strings differ; structure, behavior and endpoints are identical) and use TC-85 – TC-100 for the Arabic/RTL-specific checks. Exact Arabic strings are listed in the cases (and in `messages/ar/`). The Arabic copy should be reviewed by a native speaker before launch.
- **Endpoints:** the only request the page can make is `POST /api/contact` from the contact form (the built-in route that emails the owner through Resend; `NEXT_PUBLIC_CONTACT_ENDPOINT` can override the URL). See `endpoints.md`. **Use a test inbox** for the cases that really send mail, and mock or avoid the send when you only check validation. "None" means no network request must fire (check the DevTools Network tab).
- **Viewports:** phone 375 × 812, tablet 768 × 1024, laptop 1280 × 800, wide 1440 × 900. Browsers: latest Chrome, Safari, Firefox (+ one iOS and one Android device).
- **Placeholder state** = `features/home/data/owner-content.ts` unchanged. **Configured state** = owner values filled in.
- **Hidden sections:** `Products (03)` and `Selected Work (04)` are hidden for now (`features/home/data/visibility.ts`). Their cases (TC-30 – TC-36) are **not applicable** until the sections are re-enabled; they are kept so they can be re-run (see TC-78). All other numbering is unchanged.
- Priority: High / Medium / Low.

## 1. Page load and structure

| Case ID | Precondition | Steps | Expected result | Expected endpoint(s) | Priority |
|---|---|---|---|---|---|
| TC-01 | Fresh load, 1280 px | 1. Open `/en`. 2. Scroll top → bottom. | Sections in order: Hero, `01 — services`, `02 — why mihawk`, `05 — process`, `06 — engagement`, `07 — faq`, Contact panel, Footer. `03 — products` and `04 — selected work` are hidden (TC-77). Otherwise matches `design/mihawk-concept-6/concept-6.html`. | None | High |
| TC-02 | — | View page source / Elements `<head>`. | Title `Mihawk Solutions — Software House in Alexandria, Egypt`; meta description set; `og:title`, `og:description`, `og:site_name`, `og:locale` = `en_US`, `og:image` = `…/brand/mihawk-logo-horizontal.png` (990 × 324), `twitter:card` = `summary_large_image`, canonical `/en`, hreflang alternates (see TC-95). | None | Medium |
| TC-03 | Keyboard only | Reload, press Tab once. | `Skip to content` link (Arabic: `تخطَّ إلى المحتوى`) appears top-start, Enter jumps to the Hero (`#main-content`); it hides again on blur. | None | Medium |
| TC-04 | Screen-reader outline / DevTools Accessibility | Inspect headings. | Exactly one `h1` (hero). Each section has one `h2`; cards use `h3`. Each section is a named region (labelled by its h2; Hero by the h1). | None | Medium |
| TC-05 | Network throttled to Fast 3G | Reload. | Text renders with the fallback font and swaps without layout jump. Headings/UI = Manrope, labels/pills/code = JetBrains Mono, "Smart solutions." = Cormorant Garamond italic. No request to `fonts.googleapis.com` (fonts are self-hosted). The Arabic font (Cairo) is **not** downloaded on `/en`. | None | Low |

## 2. Header and navigation

| Case ID | Precondition | Steps | Expected result | Expected endpoint(s) | Priority |
|---|---|---|---|---|---|
| TC-06 | ≥ 1024 px | Click each of `Services`, `Process`, `FAQ` (there is no `Products` or `Work` link while hidden). | URL becomes `/en#services`, `/en#process`, `/en#faq`; the page scrolls and the section heading is fully visible **below** the sticky header (not hidden under it). | None | High |
| TC-07 | Any width | Scroll down 2000 px. | Header stays pinned with a translucent ivory background and bottom border; page content blurs behind it. | None | Medium |
| TC-08 | Scrolled down | Click the logo. | Navigates to the locale root (`/en`, or `/ar` on the Arabic page), top of page. Logo link accessible name: `Mihawk Solutions — home` (Arabic: `Mihawk Solutions — الصفحة الرئيسية`). | None | Medium |
| TC-09 | ≥ 1024 px | Click `Start a project`. | Scrolls to the Contact panel (`#contact`). | None | High |
| TC-10 | < 1024 px (375 px) | 1. Observe header. 2. Click the menu button. | Only logo + menu button show (nav, language switch and CTA hidden). Button label `Open menu`, `aria-expanded="false"`. After click: label `Close menu`, `aria-expanded="true"`, panel shows 3 links (Services, Process, FAQ), language switch and `Start a project`; icon changes to ×. | None | High |
| TC-11 | Menu open | Click `Process` (then repeat with `Start a project`). | Page scrolls to the section and the menu closes (`Open menu` again). | None | High |
| TC-12 | Menu open, focus on button | Press Escape. | Menu closes, focus returns to the menu button. Other keys do nothing. | None | Medium |
| TC-13 | Menu open at 375 px (use desktop browser, drag the window) | Widen the window past 1024 px, then narrow it again. | Desktop nav appears and the menu is closed; narrowing again shows the menu button closed. | None | Low |
| TC-14 | Keyboard only, ≥ 1024 px | Tab through the header. | Order: skip link, logo, 3 nav links (Services, Process, FAQ), `EN`, `عربي`, `Start a project`. Each has a visible 2 px focus ring (`gold-ink`). | None | Medium |

## 3. Language switch

| Case ID | Precondition | Steps | Expected result | Expected endpoint(s) | Priority |
|---|---|---|---|---|---|
| TC-15 | `/en` first load | Inspect the `EN \| عربي` group. | Group named `Language`; `EN` is pressed (navy fill, bold), `عربي` not pressed. On `/ar` the group is named `اللغة` and `عربي` is pressed. | None | Medium |
| TC-16 | ≥ 1024 px, scrolled to the middle of `/en` | Click `عربي`, then `EN`. | **Revised (the switch is real now):** the same page opens under `/ar`, then `/en`; all text switches language, `<html lang dir>` become `ar`/`rtl` and back; the scroll position is kept; the URL hash is dropped. Clicking the already-active language does nothing. | None (page navigation only) | High |
| TC-17 | 375 px, menu open | Click `عربي` inside the menu. | Same as TC-16; the menu is closed after the page changes. | None | Low |
| TC-18 | — | Look for ar / fr / tr content or RTL. | **Obsolete — superseded by TC-85 – TC-100.** Arabic and RTL now ship. `fr` and `tr` are still not shipped (`/fr` is a 404, TC-86). | None | Low |

## 4. Hero

| Case ID | Precondition | Steps | Expected result | Expected endpoint(s) | Priority |
|---|---|---|---|---|---|
| TC-19 | 1280 px | Inspect the hero. | Dark navy band with dot grid and gold arcs top-end. Mono eyebrow `// software house · alexandria, egypt`; h1 `We engineer software with a hawk’s precision.` with gold `precision.` and a curved underline stroke; description paragraph. | None | High |
| TC-20 | — | Click `Book a free consultation →`; look for `See our work`. | The gold button scrolls to `#contact`. `See our work` is **not shown** while Selected Work is hidden (re-enabled: outline button → `#work`). Hover changes color. | None | High |
| TC-21 | — | Inspect pills and code card. | Pills: `Web`, `Mobile`, `SaaS`, `ERP / CRM`, `Cloud`. Code window titled `mihawk.config.ts` with the 9 lines of the mockup (gold keywords, mint strings, grey comment) and a blinking `▍` cursor. | None | Medium |
| TC-22 | OS "Reduce motion" on | Reload. | Cursor is visible and **does not blink**; the hero text, code card, underline and arcs are all **already in place** (no entrance, no drawing). | None | Medium |
| TC-23 | 1280 px, then 375 px | Inspect badges. | `Deployed to production` (ivory, check) overlaps bottom-start of the code card; `RTL ready · عربي` (gold) overlaps top-end. No horizontal page scrolling at 375 px. | None | Low |
| TC-24 | 375 px vs 1280 px | Compare arcs. | Arcs are faint (35 %) at 375 px and full strength at ≥ 1024 px. Arcs are not announced by a screen reader. | None | Low |

## 5. Services and Why Mihawk

| Case ID | Precondition | Steps | Expected result | Expected endpoint(s) | Priority |
|---|---|---|---|---|---|
| TC-25 | 1280 px | Inspect `01 — services`. | Label in mono; title `Full-cycle software development, under one roof.`; side text `From the first workshop to production servers — no hand-offs between agencies.`; six cards: Web applications `/web`, Mobile apps `/mobile`, ERP & CRM `/systems`, UI/UX design `/design`, Cloud & DevOps `/cloud`, Maintenance & support `/support`. Each has the cut top-right corner. | None | High |
| TC-26 | — | Compare cards. | Only the last card (Maintenance & support) is dark with a gold icon tile. | None | Medium |
| TC-27 | Mouse; then OS "Reduce motion" on | Hover each of the six service cards (including the dark one). | **Revised:** the card lifts 4 px and a soft shadow appears around it, following the **cut top-right corner** (not a rectangle), on the light cards and the dark one; the shadow fades in/out smoothly (≈ 0.3 s) and is not clipped at the card edges. With reduced motion there is no movement, but the shadow still shows. | None | Medium |
| TC-28 | 1280 px | Inspect `02 — why mihawk`. | Navy band, faint gold arcs bottom-start; vertical logo **unmodified** on an ivory circle with a gold ring; headline `Sharp vision. Smart solutions.` (second sentence in italic serif gold). | None | High |
| TC-29 | — | Read the four pillars. | `See the detail`, `See the big picture`, `Built for the region`, `One accountable team`, each with a gold top rule; wrap 4 → 2 → 1 columns as width shrinks. | None | Low |

## 6. Products (hidden for now — not applicable until re-enabled)

| Case ID | Precondition | Steps | Expected result | Expected endpoint(s) | Priority |
|---|---|---|---|---|---|
| TC-30 | — | Inspect `03 — products`; click each product link. | Mihawk Dental (dark card, tag `healthcare`) and Mihawk Inventory (light card, tag `operations`). Links open `https://dental.mihawksolutions.com` and `https://inventory.mihawksolutions.com` (same tab). | Navigation only | High |
| TC-31 | Placeholder state | Look at both image areas. | Dashed 16:9 frame reading `[ screenshot ]` and `Mihawk Dental — placeholder` / `Mihawk Inventory — placeholder`; clearly a placeholder. | None | High |
| TC-32 | Configured: set `productScreenshots.dental` to `/products/dental.png` (file in `public/products/`), rebuild | Reload. | The dental card shows the image (cover-fit, 16:9, alt `Mihawk Dental screenshot`); the inventory card still shows its placeholder. | `GET /products/dental.png` (image) | High |
| TC-33 | Keyboard | Tab to a product link. | Visible focus ring (gold on the dark card); underline on hover/focus. | None | Low |

## 7. Selected work (hidden for now — not applicable until re-enabled)

| Case ID | Precondition | Steps | Expected result | Expected endpoint(s) | Priority |
|---|---|---|---|---|---|
| TC-34 | Placeholder state | Inspect `04 — selected work` on the sand band. | Title `Projects we’re proud of.`; three cards with `[ project image ]` tiles (navy, gold, navy-soft), `[CLIENT TYPE] · [YEAR]`, `[Project name]`, `[Challenge in one line.] [What we built and the result.]`. Section label is readable (darker gold on sand). | None | Medium |
| TC-35 | Configured: fill `caseStudies[0]` fields and `imageSrc` (e.g. `/work/clinic.png`), rebuild | Reload. | Card 1 shows the real text and image (alt `<name> preview`); the other two stay placeholders. | `GET /work/clinic.png` (image) | Medium |
| TC-36 | — | Click `Discuss your project →`. | Scrolls to `#contact`. | None | Low |

## 8. Process and Engagement

| Case ID | Precondition | Steps | Expected result | Expected endpoint(s) | Priority |
|---|---|---|---|---|---|
| TC-37 | 1280 px, then 375 px | Inspect `05 — process`. | Four steps `01 Discover`, `02 Design`, `03 Develop`, `04 Deploy & support`; steps 1–3 have a gold→grey connector line, step 4 is a gold circle with no line. Wraps responsively. | None | Medium |
| TC-38 | — | Inspect `06 — engagement`. | Three cards: `project` Custom build, `retainer` Monthly care (gold border, slightly lighter fill), `saas` Subscription. | None | Medium |

## 9. FAQ

| Case ID | Precondition | Steps | Expected result | Expected endpoint(s) | Priority |
|---|---|---|---|---|---|
| TC-39 | First load | Scroll to `07 — faq`. | Title `Questions, answered.` centered; five items all collapsed, each with a `+`. | None | High |
| TC-40 | — | Click `Who owns the source code?` twice. | Opens: answer `For custom projects, you do — code and documentation are handed over to you.`, `+` rotates to ×. Second click closes. | None | High |
| TC-41 | Keyboard | Tab to a question, press Enter, then Space. | Each press toggles the item; focus ring visible; a screen reader announces expanded/collapsed. | None | High |
| TC-42 | — | Open `How do payments work?`. | Shows: `For custom applications, we start with an upfront payment toward the agreed total. You then choose how to pay the rest: the full balance at launch and delivery, or in installments. With installments, we launch your app as soon as it is ready, and the source code is handed over after the final installment.` Text is a single readable paragraph. | None | Medium |
| TC-43 | — | Open three items. | All three stay open (independent items). Reduced motion: icon rotates without animation. | None | Low |

## 10. Contact — details and WhatsApp

| Case ID | Precondition | Steps | Expected result | Expected endpoint(s) | Priority |
|---|---|---|---|---|---|
| TC-44 | Current owner content (`phone` empty) | Inspect the gold panel left column. | Headline `Have a project in mind? Let’s build it.`; `Free consultation · reply within one business day.`; **no** `Chat on WhatsApp` button and **no phone line**; the details list shows `info@mihawksolutions.com` (a link), `Gleem, Alexandria, Egypt` (plain text) and `Every day except Friday, 9:00 AM – 7:00 PM`. | None | High |
| TC-45 | Configured: `phone` = `+20 100 123 4567` (temporary change) | Reload and click `Chat on WhatsApp`. | The button and a phone line now appear; the button opens `https://wa.me/201001234567` in a new tab with `rel="noopener noreferrer"`. Revert the number afterwards. | Navigation to wa.me | Medium |
| TC-46 | Default content; then with a temporary `phone` | Click the email line; then (with the phone set) the phone line. | Email opens `mailto:info@mihawksolutions.com`; with a phone set it opens `tel:+201001234567`. Both are underlined and keyboard-focusable. | None | Medium |
| TC-47 | Temporary: invalid email (`not-an-email`); or a 5-digit phone | Reload and inspect. | The email shows as plain text (no `mailto:`); with the bad phone the phone line is plain text and there is still no WhatsApp button. | None | Low |

## 11. Contact — form

Valid sample: Name `Mina Louis`, Email `mina@example.com`, Project type `SaaS platform` + `Desktop application` (two chips), Message `We want a SaaS platform for three shops.`

| Case ID | Precondition | Steps | Expected result | Expected endpoint(s) | Priority |
|---|---|---|---|---|---|
| TC-48 | First load | Inspect the form. | Fields with visible labels `Name`, `Email`, `Project type` (a multi-select field showing `Select one or more`, nothing selected; options Web application, Mobile app, Desktop application, SaaS platform, Other — see TC-79 – TC-84), `Tell us more`; button `Send message`. Clicking a label focuses its control. | None | High |
| TC-49 | Empty form | Click `Send message`. | Errors: `Please enter your name.`, `Please enter your email.`, `Please choose at least one project type.`, `Please tell us a little about your project.`; those fields get a red border; focus moves to Name; nothing is sent; no banner. | None | High |
| TC-50 | — | Name = `A`; then 101 characters; then `Mina`. | `Your name must be at least 2 characters.` / `Your name must be at most 100 characters.` / valid. Leading/trailing spaces are ignored (`  A  ` is still too short). | None | Medium |
| TC-51 | — | Email = `plain`, `a@b`, `a b@c.com`, `a@b.co`. | First three show `Please enter a valid email address.`; `a@b.co` is valid. | None | High |
| TC-52 | — | Message = `too short`; 2001 characters; 10+ valid characters. | `Please write at least 10 characters.` / `Please keep your message under 2000 characters.` / valid. | None | Medium |
| TC-53 | — | Type `nope` in Email, Tab away; clear the field, Tab away. | Error `Please enter a valid email address.` appears on blur for the non-empty value; no "required" error appears just from tabbing through an empty field. | None | Medium |
| TC-54 | After TC-49 | Type a character in Name. | The Name error disappears immediately; other errors remain until fixed. | None | Medium |
| TC-55 | Mail configured (`RESEND_API_KEY`, `CONTACT_FROM_EMAIL` on a verified Resend domain, `CONTACT_TO_EMAIL` = a test inbox) | Fill the valid sample, click `Send message`. | Button shows `Sending…` and the fields are disabled; then green banner `Thank you! Your message has been sent — we’ll reply within one business day.` (announced by the screen reader); fields reset to empty and the project-type chips disappear (`Select one or more`). | `POST /api/contact` → `200` with JSON `{"name":"Mina Louis","email":"mina@example.com","projectTypes":["desktop","saas"],"message":"We want a SaaS platform for three shops."}` | High |
| TC-56 | Server returns an error (e.g. stop the sender domain verification, or use DevTools to override the response with HTTP 502 / 200 `{"success":false}`) | Submit the valid sample. | Red banner `Sorry, we couldn’t send your message. Please email or WhatsApp us instead.` (role alert); typed values are kept; button usable again. | `POST /api/contact` → `502` (or the overridden error) | High |
| TC-57 | Go offline (DevTools) or throttle so the request hangs | Submit the valid sample. | Error banner as TC-56 (immediately offline; after 15 s for a hanging request). | `POST /api/contact` (fails/aborts) | Medium |
| TC-58 | **Mail not configured** (unset `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` or `CONTACT_TO_EMAIL`; restart the server) | Submit the valid sample. | **Revised:** error banner as TC-56; **no** success message; values kept. The server log shows `[contact] Mail is not configured…` and **no email is sent** (see TC-104). | `POST /api/contact` → `500` | High |
| TC-59 | Slow network (DevTools throttling) | Submit; try to edit a field while waiting. | Whole form disabled, button `Sending…` and disabled until the response. | `POST …` (one) | Medium |
| TC-60 | Same as TC-59 | Double-click `Send message` / press Enter twice quickly. | Exactly one request is sent. | `POST …` (once) | High |
| TC-61 | After TC-55 or TC-56 | Type in any field. | The banner disappears (back to idle). | None | Low |
| TC-62 | Screen reader (NVDA/VoiceOver) | Trigger TC-49, TC-55, TC-56. | Invalid fields are announced as invalid and read their error text; success is announced politely, error as an alert. | None | Medium |

## 12. Motion

| Case ID | Precondition | Steps | Expected result | Expected endpoint(s) | Priority |
|---|---|---|---|---|---|
| TC-63 | Chrome/Edge, Firefox and Safari, motion allowed | Scroll slowly through the sections. | **Revised (works in every browser now):** section headings, the Why badge and the Contact panel fade up ~20 px as they enter; cards, pillars, steps and FAQ items appear one after another (≈ 70 ms apart, later rows start again from zero); cards still lift on hover once revealed; header links change color on hover. Blocks already on screen at load are not animated. | None | Medium |
| TC-64 | OS "Reduce motion" on | Repeat TC-63, click a nav link. | No reveal animation (content simply visible), no card movement, no cursor blink, anchor jumps instantly (no smooth scroll). | None | High |
| TC-65 | JavaScript disabled (DevTools) and a browser without IntersectionObserver | Load and scroll the page. | **Revised:** all content is visible immediately, nothing is hidden or half-faded (the hero still animates in without JavaScript; the FAQ toggles natively). | None | Medium |

## 13. Responsive

| Case ID | Precondition | Steps | Expected result | Expected endpoint(s) | Priority |
|---|---|---|---|---|---|
| TC-66 | 320, 375, 768, 1024, 1280, 1440 px | Scroll the full page at each width. | Layout matches the mockup at desktop and phone widths; grids wrap (3 → 2 → 1); headings scale fluidly; nothing overlaps or is cut off. | None | High |
| TC-67 | Same widths | Check for horizontal scrolling. | None at any width (hero badges and arcs are clipped inside their sections). | None | High |
| TC-68 | 375 px | Inspect the contact panel. | Left column and form stack; form fields go to one column; panel padding shrinks; buttons stay tappable (≥ 44 px high). | None | Medium |

## 14. Accessibility and contrast

| Case ID | Precondition | Steps | Expected result | Expected endpoint(s) | Priority |
|---|---|---|---|---|---|
| TC-69 | Contrast checker (axe / DevTools) | Run on each section. | No WCAG AA text-contrast failures. Gold text on light backgrounds uses `gold-ink` (on the sand band: `gold-ink-deep`). | None | High |
| TC-70 | Keyboard only | Tab through the whole page. | Every interactive element is reachable in visual order; focus ring is visible on ivory, navy and gold backgrounds (gold-ink / gold / navy). No keyboard trap. | None | High |
| TC-71 | Screen reader / axe | Check images and SVGs. | Logo images have alt `Mihawk Solutions` (the Why badge logo has empty alt); every decorative SVG (arcs, icons, underline, `+`, cursor) is hidden from assistive tech. | None | Medium |
| TC-72 | Browser zoom 200 % and 400 % (reflow) | Scroll the page. | No loss of content or functionality; no horizontal scroll at 400 %. | None | Medium |

## 15. Footer

| Case ID | Precondition | Steps | Expected result | Expected endpoint(s) | Priority |
|---|---|---|---|---|---|
| TC-73 | — | Inspect and click the footer links. | Horizontal logo on an ivory card (unmodified) over the near-black navy band; tagline `// sharp vision. smart solutions.`; columns Services (3 links → `#services`), Company (`Process`, `Contact` anchors). The Products column and the `Work` link are not shown while hidden. Links are readable and focus-visible. | Navigation only | Medium |
| TC-74 | — | Read the last line. | `© 2026 Mihawk Solutions. All rights reserved.` | None | Low |

## 16. Brand and tokens

| Case ID | Precondition | Steps | Expected result | Expected endpoint(s) | Priority |
|---|---|---|---|---|---|
| TC-75 | — | Compare header, why-badge and footer logos with `design/mihawk-concept-6/assets/`. | Same artwork and colors (no tint, inversion or filter). On dark sections the logo always sits on an ivory panel. | None | High |
| TC-76 | Developer check | Run `npm test` (includes `projectRules.test.ts`) and search the source for `bg-[#`. | No raw hex colors outside `config/brand.ts`, no arbitrary color classes, no source file over 150 lines. | None | Low |

## 17. Hidden sections

| Case ID | Precondition | Steps | Expected result | Expected endpoint(s) | Priority |
|---|---|---|---|---|---|
| TC-77 | Default (`HIDDEN_SECTIONS = ["products", "work"]`) | 1. Scroll the whole page. 2. Open `/#products` and `/#work`. 3. Check header nav (desktop and menu), hero buttons and footer. | No `03 — products` / `04 — selected work` sections; the page goes Services → Why Mihawk → Process. Visiting `/#products` or `/#work` stays at the top (no target). No `Products`/`Work` nav link, no `See our work` button, no Products footer column or `Work` footer link, no `dental.`/`inventory.` links anywhere. No dead anchors: every remaining in-page link scrolls somewhere. | None | High |
| TC-78 | Developer: remove `"products"` and/or `"work"` from `HIDDEN_SECTIONS` in `features/home/data/visibility.ts`, rebuild | Reload and re-run TC-06, TC-14, TC-20, TC-30 – TC-36, TC-73 for the re-enabled section(s). | The section(s), nav link(s), hero button and footer links reappear in their original positions and behave as described in those cases. (Update `test/home` expectations for the re-enabled section at the same time.) | None | Medium |

## 18. Contact — project type multi-select

| Case ID | Precondition | Steps | Expected result | Expected endpoint(s) | Priority |
|---|---|---|---|---|---|
| TC-79 | First load | Click the `Project type` field. | A panel opens under the field with five checkboxes, all unticked: `Web application`, `Mobile app`, `Desktop application`, `SaaS platform`, `Other` (no `ERP / CRM` or `SaaS subscription`). Chevron rotates; `aria-expanded="true"`. | None | High |
| TC-80 | Panel open | Tick `SaaS platform`, then `Web application`. | Each tick adds a chip **inside the field** immediately; chips appear in option order (`Web application`, `SaaS platform`), regardless of click order. Panel stays open; trigger text becomes `Add more`. | None | High |
| TC-81 | Two chips selected | Untick a checkbox; then click a chip's × (`Remove <option>`). | The chip disappears and the checkbox unticks both ways; after the × focus lands on the field trigger. With no chips left the text returns to `Select one or more` and the chip list is gone. | None | High |
| TC-82 | Panel open | Press Escape; reopen and click elsewhere on the page; reopen and Tab out of the field. | Panel closes each time; after Escape focus is on the trigger; the chips stay. Clicking a checkbox or the panel itself never closes it (also in Safari). | None | Medium |
| TC-83 | Nothing selected | Fill other fields, click `Send message`. | Error `Please choose at least one project type.` under the field, red border, nothing sent. Ticking any option removes the error immediately. | None | High |
| TC-84 | Keyboard / screen reader; 375 px | Tab to the field, Enter/Space to open, Tab/Space through the checkboxes; repeat at 375 px with many chips. | Fully operable by keyboard; checkboxes announce name and checked state; chips are announced in the list `Selected project types` and each × as `Remove <option>`; chips wrap onto several lines without breaking the layout; the panel is not clipped. | None | Medium |

## 19. Localization — Arabic and RTL

Arabic strings below are exact (copy from `messages/ar/`).

| Case ID | Precondition | Steps | Expected result | Expected endpoint(s) | Priority |
|---|---|---|---|---|---|
| TC-85 | Fresh browser profile, no `NEXT_LOCALE` cookie | 1. Open `/` with the browser language set to English. 2. Clear cookies, set the browser language to Arabic (`ar`), open `/`. 3. Switch language via the header, then open `/` again. | 1: redirected to `/en`. 2: redirected to `/ar`. 3: `/` goes to the language last chosen (the `NEXT_LOCALE` cookie wins over the browser language). | `GET /` → 307 redirect | High |
| TC-86 | — | Open `/fr`, `/en/does-not-exist`, `/ar/does-not-exist`. | All return HTTP **404**. English: heading `Page not found`, text `The page you are looking for doesn’t exist or has moved.`, button `Back to home`. Arabic: `الصفحة غير موجودة`, `الصفحة التي تبحث عنها غير موجودة أو تم نقلها.`, `العودة إلى الرئيسية`. The button goes to `/en` / `/ar` respectively. | None | Medium |
| TC-87 | `/en#faq` (hash present), scrolled down | Click `عربي` in the header, then `EN`. | See TC-16. The page keeps its scroll position and stays on the same page; URL is `/ar` then `/en` (no hash); browser Back returns to the previous language. | None | High |
| TC-88 | `/ar`, 1280 px | Read the page top to bottom. | Everything is Arabic (no English UI text except brand/product names, `SaaS`, `ERP / CRM`, `UI/UX`, `DevOps`, the code card and the logo). Spot-check: nav `الخدمات · آلية العمل · الأسئلة الشائعة`; CTA `ابدأ مشروعك`; h1 `نصنع برمجياتنا بدقّة الصقر.` (only `دقّة` is gold, with the underline); buttons `احجز استشارة مجانية ←`; labels `01 — الخدمات`, `02 — لماذا Mihawk`, `05 — آلية العمل`, `06 — التعاقد`, `07 — الأسئلة الشائعة`; `رؤية حادّة. حلول ذكية.` (second sentence in the accent font); contact title `لديك مشروع في بالك؟ لنبنِه معًا.`; footer `© 2026 Mihawk Solutions. جميع الحقوق محفوظة.` | None | High |
| TC-89 | `/ar` at 1440, 1024, 768, 375, 320 px | Scroll the whole page; compare with `/en`. | The layout is a mirror image: logo on the right and the switch/CTA on the left; text right-aligned; grids flow right-to-left; hero arcs and code-window badges swap sides; the cut corner is **top-left**; the process connector lines fade toward the left; the menu icon (the short line) is mirrored; FAQ `+` sits on the left; chips and the multi-select chevron are mirrored. No horizontal scrolling, nothing clipped at any width. | None | High |
| TC-90 | `/ar` | Inspect headings and body text (zoom 200 %). | Arabic glyphs use Cairo; letters are **connected** (no letter-spacing gaps) in the h1, h2 and product/card titles; accents and dots are not clipped by tight line heights; mixed Latin names (`Mihawk`, `SaaS`) sit on the same baseline. | None | High |
| TC-91 | `/ar` | Look at the code card, the email line and any URL/number. | The code card stays left-to-right and reads normally. The email `info@mihawksolutions.com` is left-to-right (not scrambled). The Arabic hours line reads right-to-left: `كل يوم ما عدا الجمعة، من 9:00 صباحًا حتى 7:00 مساءً`. | None | Medium |
| TC-92 | `/ar`, placeholder state | In the contact form: labels, empty submit, then each rule. | Labels `الاسم`, `البريد الإلكتروني`, `نوع المشروع`, `أخبرنا المزيد`; button `إرسال الرسالة`. Errors (exact): `يرجى إدخال اسمك.` · `يرجى إدخال بريدك الإلكتروني.` · `يرجى اختيار نوع مشروع واحد على الأقل.` · `يرجى إخبارنا قليلًا عن مشروعك.`; name `م` → `يجب ألا يقل اسمك عن 2 حرفًا.`; bad email → `يرجى إدخال بريد إلكتروني صحيح.`; short message → `يرجى كتابة 10 أحرف على الأقل.`. Success banner `شكرًا لك! تم إرسال رسالتك — سنردّ خلال يوم عمل واحد.`; error banner `عذرًا، تعذّر إرسال رسالتك. يُرجى مراسلتنا عبر البريد الإلكتروني أو واتساب.`; sending state `جارٍ الإرسال…`. Behavior and the `POST` body are identical to `/en` (TC-49 – TC-62). | `POST <NEXT_PUBLIC_CONTACT_ENDPOINT>` (same body as English) | High |
| TC-93 | `/ar` | Open the project-type field. | Trigger `اختر واحدًا أو أكثر` (then `إضافة المزيد`); options `تطبيق ويب`, `تطبيق جوال`, `تطبيق سطح المكتب`, `منصة SaaS`, `أخرى`; chip list `أنواع المشاريع المختارة` in option order; each × is named `إزالة <option>`. Escape, outside click and removal behave as in TC-79 – TC-84. | None | Medium |
| TC-94 | `/ar` | Open the FAQ; check the payment question. | Questions: `كم يستغرق المشروع؟`, `من يملك الشيفرة المصدرية؟`, `هل تدعمون اللغة العربية؟`, `ماذا يحدث بعد الإطلاق؟`, `كيف تتم المدفوعات؟`. The last answer: `في التطبيقات المخصّصة، نبدأ بدفعة مقدّمة من إجمالي المبلغ المتفق عليه. ثم تختار طريقة سداد الباقي: دفع الرصيد كاملًا عند الإطلاق والتسليم، أو على أقساط. وفي حالة الأقساط، نُطلق تطبيقك فور اكتماله، وتُسلَّم الشيفرة المصدرية بعد دفع القسط الأخير.` | None | Medium |
| TC-95 | `/en` and `/ar`, page source | Inspect `<head>`. | `/ar`: title `Mihawk Solutions — شركة برمجيات في الإسكندرية، مصر`, Arabic description, `og:locale` = `ar_EG`, canonical `/ar`. Both pages: `<link rel="alternate" hreflang>` for `en` (`/en`), `ar` (`/ar`) and `x-default` (`/en`). `<html lang="ar" dir="rtl">` on `/ar`, `lang="en" dir="ltr"` on `/en`. | None | Medium |
| TC-96 | `/ar`, 375 px | Open the menu. | Button `فتح القائمة` → `إغلاق القائمة`; panel navigation `قائمة التنقل للجوال` with `الخدمات`, `آلية العمل`, `الأسئلة الشائعة`, CTA `ابدأ مشروعك`, switch group `اللغة`. Link click and Escape close it; the layout is mirrored. | None | High |
| TC-97 | `/ar`, NVDA/VoiceOver with an Arabic voice; keyboard only | Tab through the page. | The screen reader switches to Arabic (`lang="ar"`), reads labels, errors and banners in Arabic; skip link `تخطَّ إلى المحتوى`; the English-labelled `EN` button is announced as English; focus order follows the mirrored visual order; focus rings are visible. | None | Medium |
| TC-98 | — | Open `/ar#faq` and `/en#contact` directly; share/refresh the link. | The page opens in that language and scrolls to the section below the sticky header; a refresh keeps the language. | None | Medium |
| TC-99 | Developer | Run `npm test`. | `messages.test.ts` passes: identical keys, placeholders and tags in both languages; every message parses; no empty strings or straight apostrophes; nothing left untranslated except brand/product terms. | None | Medium |
| TC-100 | Developer: re-enable Products / Work (TC-78) | Open `/ar` and `/en`. | The sections appear in both languages with their copy (`03 — المنتجات`, `04 — أعمال مختارة`); product link text `dental.mihawksolutions.com ←` (Arabic) / `→` (English); placeholders `[ لقطة شاشة ]` and `[ صورة المشروع ]`; case-study placeholders `[نوع العميل] · [السنة]`. | None | Low |

## 20. Contact — email delivery (Resend) and server checks

Run these against a deployment or `npm run dev` with a **test inbox** as `CONTACT_TO_EMAIL`. The server cases use any HTTP client (curl, Postman) against `POST /api/contact`; examples assume `BODY='{"name":"Mina Louis","email":"mina@example.com","projectTypes":["desktop","saas"],"message":"We want a SaaS platform for three shops."}'`.

| Case ID | Precondition | Steps | Expected result | Expected endpoint(s) | Priority |
|---|---|---|---|---|---|
| TC-101 | Mail configured, sender domain verified in Resend | Submit the valid sample from `/en`. | Success banner. Within a minute the test inbox receives **one** email: from `CONTACT_FROM_EMAIL`, subject `New project inquiry — Mina Louis`, plain-text body with `Name`, `Email`, `Project type: Desktop application, SaaS platform` (option order) and the message. The Resend dashboard (Emails) shows it as delivered. | `POST /api/contact` → `200` | High |
| TC-102 | As TC-101 | In the inbox, click **Reply**. | The reply is addressed to the visitor's email (`mina@example.com`), not to the sender address (Reply-To works). | — | High |
| TC-103 | As TC-101, on `/ar` | Submit an Arabic sample: name `مينا لويس`, message `نريد تطبيقًا لسطح المكتب لثلاثة فروع.` | Success banner (`شكرًا لك! تم إرسال رسالتك — سنردّ خلال يوم عمل واحد.`). The email shows the Arabic name and message intact (no `?` or garbled characters), and the project types are in **English** (the owner's language). | `POST /api/contact` → `200` | High |
| TC-104 | Mail **not** configured | `curl -i -X POST /api/contact -H 'content-type: application/json' -d "$BODY"` | HTTP `500`, `{"success":false,"message":"Contact form unavailable"}`; server log names the missing settings; **no** email sent; no Resend error or key in the response. | `POST /api/contact` → `500` | High |
| TC-105 | Mail configured but the sender domain **not** verified (or a wrong API key) | Submit the valid sample. | HTTP `502`, `{"success":false,"message":"Message could not be sent"}`; error banner in the page; the server log shows only the Resend error name and status; the response never contains Resend's message. | `POST /api/contact` → `502` | High |
| TC-106 | Any | Send: invalid JSON (`-d '{oops'`); an empty object; `"projectTypes":"web"`; `"projectTypes":["nope"]`; a 1-character name; email `a@b`; a 9-character message; a 2001-character message. | Each returns HTTP `400` `{"success":false,"message":"Invalid request"}` and **no email is sent**, even when the browser validation is bypassed. | `POST /api/contact` → `400` | High |
| TC-107 | Any | Send a body over 10 000 characters (e.g. a 20 000-character message); also `GET /api/contact`. | Oversized → `413` `Payload too large`. `GET` → `405`. No email. | `POST /api/contact` → `413`; `GET` → `405` | Medium |
| TC-108 | Mail configured, test inbox, one IP | Submit the valid sample **6 times** within 10 minutes (use a different message each time); then submit invalid data. | The first 5 succeed (5 emails); the 6th returns `429` `Too many requests` and the page shows the error banner. Invalid submissions still answer `400` (not `429`) and never use up the allowance. After 10 minutes sending works again. (The limit is per server instance, so it may reset on a serverless cold start; when the host sends no `x-forwarded-for` / `x-real-ip` the limit is skipped and the server logs a one-time warning.) | `POST /api/contact` → `200` ×5, then `429` | Medium |

## 21. Animation (Motion)

Compare against [motion-module.md](motion-module.md). Test with motion allowed unless the case says otherwise; `Reduce motion` = the OS accessibility setting.

| Case ID | Precondition | Steps | Expected result | Expected endpoint(s) | Priority |
|---|---|---|---|---|---|
| TC-109 | `/en` and `/ar`, 1280 px, hard reload | Watch the hero for ~1.5 s. | Eyebrow → headline → text → buttons → pills and the code card fade up in order, **finishing in under ~1 s**; the headline is readable immediately (no blank wait). The underline under the gold word draws left-to-right (right-to-left on `/ar`), then the three gold arcs draw in one after another and the end dot pops. Subtle: nothing bounces or overshoots. | None | High |
| TC-110 | `/en`, slow 3G + CPU throttle (DevTools) | Reload and watch before the page becomes interactive. | The hero and all text are visible straight away; no section is blank while JavaScript loads. | None | High |
| TC-111 | `/en` | Scroll down once, slowly, then fast. | Below-the-fold blocks fade up only when they reach the lower part of the screen; cards in a row stagger left-to-right (right-to-left on `/ar`); fast scrolling never leaves a block invisible; blocks do not animate again when you scroll back up. | None | High |
| TC-112 | Reload in the middle of the page (browser restores the scroll position) | Observe. | Blocks already on screen are visible immediately; blocks further down reveal as you reach them. | None | Medium |
| TC-113 | `/en`, 375 px | Open and close the menu with the button, a link and Escape. | The panel slides open (height + fade ≈ 0.2 s) and slides closed; no content jumps; after closing, focus is on the menu button (Escape). | None | High |
| TC-114 | `/en` | Open an FAQ answer, close it, open two at once, double-click a question quickly. | The answer opens and closes with a smooth height + fade (≈ 0.2 s); the `+` starts turning the moment you click; a rapid second click during the animation is ignored (no flicker); answers never end up cut off or with a fixed height. | None | High |
| TC-115 | `/en` and `/ar` | In the form: tick and untick project types, press × on chips, press Escape, submit empty, then submit a valid message (with a working endpoint). | The panel fades in and drops a few px; each chip pops in/out; the row of chips fades when emptied; error text fades in; while sending the button shows a small spinner and the label `Sending…`/`جارٍ الإرسال…`; the success banner slides in with a check mark that draws itself (error banner slides in without it). | `POST /api/contact` (valid case) | High |
| TC-116 | OS "Reduce motion" **on**, `/en` and `/ar` | Reload; scroll; open the menu, an FAQ answer, the project-type panel; submit the form. | **No animation anywhere:** the hero is static, nothing is hidden or fades on scroll, the menu/FAQ/panel/chips/banners appear and disappear instantly, the check mark is already drawn and the spinner does not spin. Everything stays fully usable. | None | High |
| TC-117 | Any page, Print preview / "Save as PDF" before scrolling | Print. | Every section is present and fully visible, including the ones never scrolled into view. | None | Medium |
| TC-119 | `/en` and `/ar`, motion allowed, 1280 px or wider, hero in view | Watch the three gold arcs on the right of the hero for ~30 s; then turn OS "Reduce motion" on and reload. | The three arcs move **together as one set** (the gaps between them stay the same, they never cross or move out of step), drifting outward from the bottom-right corner — up and to the left on `/en`, mirrored on `/ar` — fading in near the corner and fading out at the far end, then starting again; the gold dot travels with them; no flicker or jump at the loop point (including right after the page loads); the arcs stay behind the code card and text. With reduced motion the arcs are still. | None | Medium |
| TC-118 | `/ar` | Repeat TC-109, TC-111, TC-113, TC-114. | Same behavior mirrored: the underline and arcs draw from the right, staggers run right-to-left, the menu and panels open normally; text stays readable throughout; no horizontal scrollbar appears during animations. | None | Medium |
