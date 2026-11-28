# Home — Owner content checklist

> **Version:** 0.1.0 | **Framework:** Next.js 16.4.6 (App Router) | **React:** 19.3.0

Everything the owner must still provide is in **one file**: `features/home/data/owner-content.ts`. Bracketed values (`[LIKE THIS]`) are placeholders and are shown as such on the page.

**Languages:** email, phone and product screenshots are the same in both languages (top of the file). The address, working hours, payment terms and case studies are written **once per language** under `localized.en` and `localized.ar` — fill in both. Arabic placeholders already exist (`[العنوان]`, `[أيام وساعات العمل]`, `[اسم المشروع]` …).

| Item | Config key | Where it appears | Format |
|---|---|---|---|
| Email | `contact.email` | Contact panel (becomes a `mailto:` link). **Set to `info@mihawksolutions.com`** | a valid email address |
| Phone / WhatsApp | `contact.phone` | Contact panel (`tel:` link) **and** the WhatsApp button. **Currently empty = both hidden** | international number, 8–15 digits, e.g. `+20 100 123 4567` (spaces, `+`, dashes are fine) |
| Address | `localized.<en\|ar>.address` | Contact panel. **Set:** `Gleem, Alexandria, Egypt` / `جليم، الإسكندرية، مصر` | free text per language |
| Working days & hours | `localized.<en\|ar>.workingHours` | Contact panel. **Set:** every day except Friday, 9 AM – 7 PM | free text per language |
| Payment terms | `localized.<en\|ar>.paymentTerms` | FAQ → "How do payments work?" | one paragraph. **Filled in** in English and Arabic for custom applications (upfront payment, then full balance at launch or installments with source code after the last one); extend both when subscription / care-plan billing is decided |
| Product screenshots | `productScreenshots.dental`, `.inventory` | Products cards | path under `public/` (e.g. `/products/dental.png`, 16:9 recommended) or `null` for the placeholder |
| Case studies | `localized.<en\|ar>.caseStudies[0..2]` (`clientType`, `year`, `name`, `summary`, `imageSrc`, `tone`) | Selected Work | text; `imageSrc` is a path under `public/` (4:3 recommended) or `null` |

Remote image hosts would need `images.remotePatterns` in `next.config.ts`; local files under `public/` need nothing.

Product screenshots and case studies only show once the Products / Selected Work sections are re-enabled (`features/home/data/visibility.ts`); the values can be filled in beforehand.

## Other settings

| Setting | Where | Notes |
|---|---|---|
| `RESEND_API_KEY` | environment (server only) | Resend API key for the contact form. **Required for the form to send.** Never prefix with `NEXT_PUBLIC_` |
| `CONTACT_FROM_EMAIL` | environment (server only) | sender, e.g. `Mihawk Solutions <no-reply@mihawksolutions.com>`; the **domain must be verified in Resend** (DNS records) or every send fails |
| `CONTACT_TO_EMAIL` | environment (server only) | inbox(es) that receive the messages, comma-separated |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | environment (optional) | post the form to a different API instead of the built-in `/api/contact` route |
| `NEXT_PUBLIC_SITE_URL` | environment | canonical origin for `metadataBase` / Open Graph URLs. Default `https://mihawksolutions.com` |
| `copyrightYear` | `config/site.ts` | footer year |
| Favicon | `app/favicon.ico` | still the Next.js default; replace with a brand icon |
| Page copy | `messages/<locale>/*.json` | all other text in both languages (see [i18n-module.md](i18n-module.md)); the Arabic copy should be reviewed by a native speaker |

Copy `.env.example` to `.env.local` locally, and set the same server variables in the hosting dashboard (they are read per request, so no rebuild is needed). Details: [endpoints.md](endpoints.md).

## Verifying a fill-in

- Phone configured (it is empty now) → the phone line and the WhatsApp button appear; the button links to `https://wa.me/<digits>` and the phone line becomes a `tel:` link. Phone empty → neither is shown.
- Email configured → the email line becomes a `mailto:` link.
- Mail settings configured and the Resend domain verified → a test message from the form arrives in `CONTACT_TO_EMAIL` with the visitor as Reply-To (TC-55, TC-101 – TC-108).
- Screenshot / case-study image configured → the dashed `[ screenshot ]` / `[ project image ]` frame is replaced by the image.
- Test cases: TC-31, TC-32, TC-35 (once the sections are re-enabled), TC-42, TC-44 – TC-47 in [manual-testing.md](manual-testing.md).
