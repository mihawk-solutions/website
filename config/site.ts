/** Site-wide constants. Owner-editable business details live in features/home/data/owner-content.ts. */
export const SITE = {
  name: "Mihawk Solutions",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://mihawksolutions.com",
  /** Open Graph locale per route locale. Page title and description live in messages/<locale>/metadata.json. */
  ogLocales: { en: "en_US", ar: "ar_EG" },
  /** Business-year shown in the footer. A constant keeps the page prerenderable under Cache Components. */
  copyrightYear: 2026,
  /**
   * Where the contact form POSTs. Defaults to the built-in route (app/api/contact, which emails the
   * message through Resend); set NEXT_PUBLIC_CONTACT_ENDPOINT to post to a different API instead.
   */
  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "/api/contact",
} as const;
