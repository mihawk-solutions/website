import type { RateLimiter, RateLimiterOptions } from "./types";

/**
 * Sliding-window limiter kept in memory. It is per server instance (it resets on a serverless cold
 * start and is not shared between instances), so it only slows down casual abuse. Use a shared store
 * (e.g. Upstash Redis) if you need a hard, global limit.
 */
export function createRateLimiter({ limit, windowMs, now = Date.now }: RateLimiterOptions): RateLimiter {
  const hits = new Map<string, number[]>();

  return {
    check(key) {
      const current = now();
      const cutoff = current - windowMs;

      for (const [entryKey, times] of hits) {
        const fresh = times.filter((time) => time > cutoff);
        if (fresh.length > 0) hits.set(entryKey, fresh);
        else hits.delete(entryKey);
      }

      const recent = hits.get(key) ?? [];
      if (recent.length >= limit) return false;
      hits.set(key, [...recent, current]);
      return true;
    },
  };
}

/** Five accepted messages per visitor every ten minutes. */
export const contactRateLimiter = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

/**
 * The visitor's address as reported by the hosting proxy, or null when no proxy header is present
 * (the caller must then skip limiting rather than put every visitor in one shared bucket).
 * `x-forwarded-for` is only trustworthy behind a proxy that sets it (Vercel and most hosts do).
 */
export function getClientIp(headers: Headers): string | null {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || headers.get("x-real-ip") || null;
}
