import { vi } from "vitest";

export const VALID = {
  name: "Mina Louis",
  email: "mina@example.com",
  projectTypes: ["saas", "desktop"],
  message: "We want a SaaS platform for three shops.",
};

interface PostInit {
  raw?: string;
  headers?: Record<string, string>;
}

let visitor = 0;

/**
 * Builds the `post(body, init)` helper for a route's POST handler. Every request comes from a fresh
 * IP unless `x-forwarded-for` is given, so the in-memory rate limit never leaks between tests.
 */
export function createPost(handler: (request: Request) => Promise<Response>) {
  return (body: unknown, init: PostInit = {}) => {
    visitor += 1;
    return handler(
      new Request("http://localhost/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json", "x-forwarded-for": `203.0.113.${visitor}`, ...init.headers },
        body: init.raw ?? JSON.stringify(body),
      }),
    );
  };
}

/** A complete, valid mail configuration (all three server variables). */
export function stubMailEnv() {
  vi.stubEnv("RESEND_API_KEY", "re_test_key");
  vi.stubEnv("CONTACT_FROM_EMAIL", "Mihawk Solutions <no-reply@mihawksolutions.com>");
  vi.stubEnv("CONTACT_TO_EMAIL", "owner@mihawksolutions.com");
}
