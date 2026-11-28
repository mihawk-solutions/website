# Home — Endpoints

> **Version:** 0.1.0 | **Framework:** Next.js 16.4.6 (App Router) | **React:** 19.3.0

The homepage has **one** API endpoint: the contact form route, which emails the message to the owner through [Resend](https://resend.com). There are no server actions and no React Query (no `@tanstack/react-query` in this project), so there are no query keys.

| Function (file) | Method · Endpoint | Params / Body | Returns |
|---|---|---|---|
| `submitContactRequest` (`features/home/api.ts`) — the browser side | `POST` · `/api/contact` (the value of `SITE.contactEndpoint`: `NEXT_PUBLIC_CONTACT_ENDPOINT` if set, otherwise `/api/contact`) | JSON `ContactRequest` (below), `Content-Type: application/json`, 15 s timeout (`AbortSignal.timeout`) | `ContactResponse` |
| `POST` (`app/api/contact/route.ts` → `handleContactRequest` in `features/home/server/`) — the server side | `POST` · `/api/contact` | the same JSON body | `ContactResponse` + HTTP status (table below) |

No other request is made by the page code. Links (`https://dental.mihawksolutions.com`, `https://inventory.mihawksolutions.com`, `https://wa.me/<digits>`, `mailto:`, `tel:`) are plain navigations. `/api` is excluded from the locale proxy, so the route has no `/en`/`/ar` prefix, and the route file exports only `POST` (other methods answer `405`).

## Types

Defined in `Types/modules/api.ts` and exported from `Types/index.ts` (`import type { ContactRequest } from "@/Types"`).

```ts
type ContactProjectType = "web" | "mobile" | "desktop" | "saas" | "other";

interface ContactRequest {
  name: string;            // trimmed, 2–100 chars
  email: string;           // trimmed, matches /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
  projectTypes: ContactProjectType[]; // 1 or more, no duplicates
  message: string;         // trimmed, 10–2000 chars
}

interface ContactResponse {
  success: boolean;
  message?: string;        // a short, generic reason on failure (never provider details)
}
```

Example request body:

```json
{ "name": "Mina Louis", "email": "mina@example.com", "projectTypes": ["desktop", "saas"], "message": "We want a SaaS platform for three shops." }
```

The page language is not sent; the form posts the same body from `/en` and `/ar`. (Add a `locale` field to `ContactRequest` if you want it in the email.)

## What the server does, in order

`handleContactRequest` (`features/home/server/handleContactRequest.ts`):

| # | Step | Failure → response |
|---|---|---|
| 1 | Body size: declared `content-length` and actual length ≤ 10 000 characters | `413` `Payload too large` |
| 2 | Parse JSON | `400` `Invalid request` |
| 3 | Shape (strings only, `projectTypes` a list of ≤ 10 strings) and the **same validation rules as the browser form** (`utils/validation.ts`); text is trimmed, project types de-duplicated and put in option order | `400` `Invalid request` |
| 4 | Mail settings present (`RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`) | `500` `Contact form unavailable` (and a `console.error` naming the missing settings) |
| 5 | Rate limit: 5 accepted messages per visitor IP every 10 minutes (**skipped, with a one-time `console.warn`, when the request has no `x-forwarded-for` / `x-real-ip` header**, so visitors are never lumped into one shared bucket) | `429` `Too many requests` |
| 6 | Send through Resend (`resend.emails.send`) | `502` `Message could not be sent` (the Resend error **name and status** are logged, never returned) |
| 7 | — | `200` `{ "success": true }` |

Only requests that reach step 6 count against the rate limit, so a visitor correcting validation mistakes never uses up their allowance. The browser shows the generic error banner for every non-200 answer (and for network failures and the 15 s timeout).

**Rate-limit caveats:** the limiter (`features/home/server/rateLimit.ts`) is in memory: it is per server instance and resets on a serverless cold start, so it only slows casual abuse. The visitor IP comes from `x-forwarded-for` / `x-real-ip`, which is only trustworthy behind a host that sets them (Vercel and most hosts do); on a host that does not forward the client IP there is **no rate limiting**, so configure the proxy to forward it. For a hard global limit use a shared store such as Upstash Redis.

**Spam:** the form has no captcha or honeypot yet, only the per-IP limit, server-side validation and the size cap. If spam appears, add a honeypot field or a captcha (Cloudflare Turnstile) — that changes the request contract, so it is a deliberate follow-up.

## The email

Built by `buildContactEmail` (`features/home/server/buildContactEmail.ts`) and sent by `sendContactEmail`:

| Field | Value |
|---|---|
| `from` | `CONTACT_FROM_EMAIL` |
| `to` | `CONTACT_TO_EMAIL` (comma-separated list allowed) |
| `replyTo` | the visitor's email, so **Reply** answers the visitor |
| `subject` | `New project inquiry — <name>` (one line, name truncated to 60 characters) |
| body | **plain text only** (nothing the visitor typed is ever rendered as HTML): `Name`, `Email`, `Project type` (English labels from `messages/en/contact.json`, e.g. `Desktop application, SaaS platform`), then `Message:` and the message. Arabic text is sent as typed (UTF-8). |

## Environment variables

| Variable | Where | Purpose |
|---|---|---|
| `RESEND_API_KEY` | server only | Resend API key. **Never** prefix with `NEXT_PUBLIC_` |
| `CONTACT_FROM_EMAIL` | server only | sender, e.g. `Mihawk Solutions <no-reply@mihawksolutions.com>` — must be on a **domain verified in Resend** |
| `CONTACT_TO_EMAIL` | server only | the inbox(es) that receive messages |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | browser (optional) | post the form to a different API instead of `/api/contact` (then the Resend route is unused) |

Copy `.env.example` to `.env.local` for local work and set the same server variables in your hosting dashboard (they are read when a request arrives, so no rebuild is needed after changing them; `NEXT_PUBLIC_*` values are inlined at build time).

**Before it can send real mail:** verify your domain in the Resend dashboard (add the DNS records Resend shows) and use an address on that domain as `CONTACT_FROM_EMAIL`. The sandbox sender `onboarding@resend.dev` only delivers to the Resend account owner. Until the domain is verified, every real send is rejected by Resend and the visitor sees the error banner (`502`).

## Extension point

`useContactForm(onSubmit?: ContactSubmitHandler)` and `<ContactForm onSubmit={…} />` accept any `(payload: ContactRequest) => Promise<ContactResponse>`. To change the transport, pass a different handler or change the default in `features/home/api.ts`; the form, validation and UI states do not change. To change the email provider, replace `sendContactEmail` only.
