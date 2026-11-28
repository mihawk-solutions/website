# Home — Contact

**Route:** `/{locale}` (section `#contact`; `/en#contact`, `/ar#contact`)

**Files:** `features/home/components/contact/`, `features/home/hooks/useContactForm.ts`, `features/home/utils/{validation,contactLines,phone,placeholder}.ts`, `features/home/api.ts`, `features/home/server/`, `app/api/contact/route.ts`, `features/home/data/{contact,contact-details,owner-content}.ts`, `features/home/hooks/useLayoutContent.ts`, `messages/<locale>/{contact,validation}.json`, `Types/modules/api.ts`

```
Contact (Server) — Section#contact padding="bottom"
└─ gold panel (data-tone="gold", rounded 28px) + GoldArcs variant="ink"
   ├─ ContactIntro ("use client")
   │  ├─ h2 (id contact-heading) "Have a project in mind? Let’s build it."
   │  ├─ "Free consultation · reply within one business day."
   │  ├─ WhatsAppButton url={buildWhatsAppUrl(phone)}
   │  └─ role=group "Contact details" → ContactLineList (ContactLine.Root > ContactLine.Text ×4)
   └─ ContactForm ("use client") ← useContactForm(onSubmit?)
      ├─ <form noValidate aria-label="Contact form">
      ├─ <fieldset disabled={submitting}>
      │  ├─ FormField.Root name  > FormField.Input
      │  ├─ FormField.Root email > FormField.Input
      │  ├─ FormField.Root projectTypes (full width) > MultiSelect
      │  │    ├─ MultiSelectChipList → MultiSelectChip.Root > .Label + .Remove (×)
      │  │    ├─ trigger button (id/name from the field, aria-expanded/aria-controls)
      │  │    └─ panel (mounted only while open, fades in/out) → MultiSelectOptionList → MultiSelectOption.Root > .Checkbox
      │  ├─ FormField.Root message (full width) > FormField.TextArea
      │  ├─ FormStatus (role=status success · role=alert error)
      │  └─ Button type=submit
```

## WhatsApp and contact details

**No phone is published for now** (`contact.phone` is empty), so the phone line and the WhatsApp button are not shown. They come back as soon as a number is filled in (see below).

The WhatsApp button reads `Chat on WhatsApp` / `تواصل عبر واتساب`. `buildWhatsAppUrl(phone)` → `https://wa.me/<digits>` or `null`. `normalizePhone` removes everything but digits, drops a leading `00`, and accepts 8–15 digits; placeholders (anything containing `[…]`) and empty values give `null`.

| Phone value | Button |
|---|---|
| empty (current) / not 8–15 digits / `[…]` placeholder | **no button** (`ContactIntro` renders it only when there is a link) |
| e.g. `+20 100 123 4567` | link to `https://wa.me/201001234567`, new tab, `rel="noopener noreferrer"` |

`buildContactLines` produces three lines today (email, address, working hours); a **phone line is added only when `contact.phone` is not empty**. The email becomes `mailto:` only when it is not a placeholder and matches the email pattern (current value: `info@mihawksolutions.com`); the phone becomes `tel:+<digits>` only when valid; address and hours are plain text. Placeholders render as plain bracketed text. The working hours are owner content **per language**: `Every day except Friday, 9:00 AM – 7:00 PM` / `كل يوم ما عدا الجمعة، من 9:00 صباحًا حتى 7:00 مساءً`; the address is `Gleem, Alexandria, Egypt` / `جليم، الإسكندرية، مصر`. Email and phone lines are forced left-to-right inside the Arabic page.

## Form fields and validation

All text is trimmed before validation and before sending. Rules (`utils/validation.ts`) return **message keys**; the UI translates them from the `validation` messages (English and Arabic below). Limits are in `FORM_LIMITS` and passed to the messages as `{nameMin}` etc. All other form text is in the `contact` messages.

| Field (`name`) | Label | Control | Validation → message |
|---|---|---|---|
| `name` | Name · الاسم | `input type=text`, `autocomplete=name` | empty → `nameRequired` · < 2 chars → `nameShort` · > 100 → `nameLong` |
| `email` | Email · البريد الإلكتروني | `input type=email`, `autocomplete=email` | empty → `emailRequired` · not `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` → `emailInvalid` |
| `projectTypes` | Project type · نوع المشروع | **multi-select** (chips + checkbox panel), nothing selected by default: Web application (`web`), Mobile app (`mobile`), Desktop application (`desktop`), SaaS platform (`saas`), Other (`other`) | none selected, or any value not one of the five → `projectTypesRequired` |
| `message` | Tell us more · أخبرنا المزيد | `textarea`, 4 rows, resizable vertically | empty → `messageRequired` · < 10 chars → `messageShort` · > 2000 → `messageLong` |

The messages:

| Key | English | Arabic |
|---|---|---|
| `nameRequired` | Please enter your name. | يرجى إدخال اسمك. |
| `nameShort` | Your name must be at least 2 characters. | يجب ألا يقل اسمك عن 2 حرفًا. |
| `nameLong` | Your name must be at most 100 characters. | يجب ألا يزيد اسمك عن 100 حرفًا. |
| `emailRequired` | Please enter your email. | يرجى إدخال بريدك الإلكتروني. |
| `emailInvalid` | Please enter a valid email address. | يرجى إدخال بريد إلكتروني صحيح. |
| `projectTypesRequired` | Please choose at least one project type. | يرجى اختيار نوع مشروع واحد على الأقل. |
| `messageRequired` | Please tell us a little about your project. | يرجى إخبارنا قليلًا عن مشروعك. |
| `messageShort` | Please write at least 10 characters. | يرجى كتابة 10 أحرف على الأقل. |
| `messageLong` | Please keep your message under 2000 characters. | يرجى ألا تتجاوز رسالتك 2000 حرف. |

Validation timing:

- **On submit:** every field is validated; if any fails, errors show for all invalid fields, nothing is sent, and focus moves to the first invalid field (order name → email → projectTypes → message; the project-type trigger button receives focus).
- **On blur:** a text field is validated only if it is not empty (so tabbing through does not flash "required"). The project-type field is validated on submit only.
- **On change:** that field's error clears immediately (for the project type: as soon as one option is ticked); a success/error banner is dismissed (`status` back to `idle`) unless a request is in flight.

Accessibility: each control has a `<label for>` and `aria-required="true"` (all four fields are required); an invalid control gets `aria-invalid="true"` and `aria-describedby` pointing at its error paragraph (`text-danger`, 13 px); `noValidate` is set so the custom messages are used instead of the browser's.

## UI states

| State | Trigger | UI |
|---|---|---|
| Idle | initial / after editing | empty fields, project type = Web application, button `Send message` |
| Field error | invalid submit or blur | red message under the field, red border, `aria-invalid` |
| Submitting (loading + disabled) | valid submit | whole `<fieldset>` disabled, button disabled and labelled `Sending…` / `جارٍ الإرسال…`; a second submit is ignored |
| Success | `submitContactRequest` resolves with `success: true` | green bordered banner in `role="status"` (always-mounted live region): `Thank you! Your message has been sent — we’ll reply within one business day.` / `شكرًا لك! تم إرسال رسالتك — سنردّ خلال يوم عمل واحد.`; form fields reset |
| Error | the server answers with an error (`400`, `413`, `429`, `500` mail not configured, `502` Resend failed), `success: false`, a network failure, or the 15 s timeout | red bordered banner in `role="alert"`: `Sorry, we couldn’t send your message. Please email or WhatsApp us instead.` / `عذرًا، تعذّر إرسال رسالتك. يُرجى مراسلتنا عبر البريد الإلكتروني أو واتساب.`; typed values are kept so nothing is lost |
| Empty | n/a | the form has no list/empty state |

## Request

`POST /api/contact` — the built-in route validates the message again on the server and emails it to the owner through Resend (Reply-To = the visitor). See [endpoints.md](endpoints.md) for the body, the status codes, the email, the environment variables (`RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`) and the extension point. If the mail settings are missing or the sender domain is not verified in Resend, the form ends in the Error state by design.

## Project type multi-select

The field shows the current selection as **chips** and lets the visitor pick one or more options.

| Part | Behavior |
|---|---|
| Field box | Bordered box (red border when invalid). Chips sit inside it, above the trigger. |
| Chips | One per selected option, in **option order** (not click order), e.g. `Web application`, `SaaS platform`. The list is labelled `Selected project types` and only exists while something is selected. Each chip has a × button named `Remove <option>`. |
| Trigger button | Text `Select one or more` (nothing selected) or `Add more` (something selected) with a chevron that rotates when open. `aria-expanded` / `aria-controls` reflect the panel. It is the control the label points to. |
| Panel | Opens under the field with one native checkbox per option (it is only in the page while open or fading out, so it is not in the accessibility tree when closed; it fades in and drops a few px). Ticking/unticking toggles the chip immediately; the panel stays open so several can be chosen. |
| Closing | Escape (focus returns to the trigger) · click/tap outside · keyboard focus moving to another element outside the field · trigger clicked again. |
| Removing | The chip × (focus moves to the trigger so it is not lost) or unticking the checkbox. |
| Disabled | While submitting, the trigger, checkboxes and chip × buttons are disabled with the rest of the form. |
| Reset | After a successful send the selection is cleared (no chips, `Select one or more`). It is kept after an error. |

State lives in `useContactForm` (`values.projectTypes`, `toggleProjectType`); open/close behavior lives in `useMultiSelect`.
