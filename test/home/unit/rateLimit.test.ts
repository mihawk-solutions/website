// @vitest-environment node
import { describe, expect, it } from "vitest";
import { createRateLimiter, getClientIp } from "@/features/home/server/rateLimit";

describe("createRateLimiter", () => {
  it("accepts up to the limit per key, then rejects", () => {
    const limiter = createRateLimiter({ limit: 2, windowMs: 1000, now: () => 0 });

    expect(limiter.check("a")).toBe(true);
    expect(limiter.check("a")).toBe(true);
    expect(limiter.check("a")).toBe(false);
  });

  it("counts each key separately", () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 1000, now: () => 0 });

    expect(limiter.check("a")).toBe(true);
    expect(limiter.check("b")).toBe(true);
    expect(limiter.check("a")).toBe(false);
  });

  it("lets a key through again once the window has passed (sliding window)", () => {
    let time = 0;
    const limiter = createRateLimiter({ limit: 2, windowMs: 1000, now: () => time });

    limiter.check("a"); // t=0
    time = 600;
    limiter.check("a"); // t=600
    time = 900;
    expect(limiter.check("a")).toBe(false);

    time = 1001; // the t=0 hit has expired, t=600 has not
    expect(limiter.check("a")).toBe(true);
    expect(limiter.check("a")).toBe(false);
  });

  it("does not count rejected attempts against the visitor", () => {
    let time = 0;
    const limiter = createRateLimiter({ limit: 1, windowMs: 1000, now: () => time });

    limiter.check("a");
    time = 500;
    limiter.check("a"); // rejected
    time = 1001;
    expect(limiter.check("a")).toBe(true);
  });

  it("keeps separate state per limiter instance", () => {
    const first = createRateLimiter({ limit: 1, windowMs: 1000, now: () => 0 });
    const second = createRateLimiter({ limit: 1, windowMs: 1000, now: () => 0 });

    first.check("a");
    expect(second.check("a")).toBe(true);
  });
});

describe("getClientIp", () => {
  it("uses the first x-forwarded-for address", () => {
    expect(getClientIp(new Headers({ "x-forwarded-for": "203.0.113.5, 10.0.0.1" }))).toBe("203.0.113.5");
  });

  it("falls back to x-real-ip, then to null (no shared bucket)", () => {
    expect(getClientIp(new Headers({ "x-real-ip": "198.51.100.2" }))).toBe("198.51.100.2");
    expect(getClientIp(new Headers())).toBeNull();
    expect(getClientIp(new Headers({ "x-forwarded-for": " " }))).toBeNull();
  });
});
