/** Mail settings read from the server environment (see .env.example). */
export interface MailConfig {
  apiKey: string;
  /** Sender on a domain verified in Resend, e.g. "Mihawk Solutions <no-reply@mihawksolutions.com>". */
  from: string;
  /** One or more inbox addresses that receive the contact messages. */
  to: string[];
}

/** The composed notification email. */
export interface ContactEmail {
  subject: string;
  text: string;
  /** The visitor's address, so the owner can answer with a plain "Reply". */
  replyTo: string;
}

export interface RateLimiterOptions {
  /** Maximum accepted requests per key inside the window. */
  limit: number;
  windowMs: number;
  /** Clock, injectable for tests. */
  now?: () => number;
}

export interface RateLimiter {
  /** Records the request and returns true while the key is under its limit, false once it is not. */
  check: (key: string) => boolean;
}
