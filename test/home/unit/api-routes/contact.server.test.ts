// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createPost, stubMailEnv, VALID } from "./contactHarness";

const { send, ResendClient } = vi.hoisted(() => {
  const sendSpy = vi.fn();
  return { send: sendSpy, ResendClient: vi.fn(function () { return { emails: { send: sendSpy } }; }) };
});

vi.mock("resend", () => ({ Resend: ResendClient }));

const { POST } = await import("@/app/api/contact/route");
const post = createPost(POST);

beforeEach(() => {
  stubMailEnv();
  send.mockReset().mockResolvedValue({ data: { id: "email_1" }, error: null });
  ResendClient.mockClear();
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("POST /api/contact — server problems", () => {
  it.each(["RESEND_API_KEY", "CONTACT_FROM_EMAIL", "CONTACT_TO_EMAIL"])(
    "answers 500 and logs it when %s is missing",
    async (name) => {
      vi.stubEnv(name, "");

      const response = await post(VALID);

      expect(response.status).toBe(500);
      expect(await response.json()).toEqual({ success: false, message: "Contact form unavailable" });
      expect(send).not.toHaveBeenCalled();
      expect(ResendClient).not.toHaveBeenCalled();
      expect(console.error).toHaveBeenCalled();
    },
  );

  it("answers 502 without leaking Resend's error to the visitor", async () => {
    send.mockResolvedValue({
      data: null,
      error: { name: "validation_error", statusCode: 403, message: "domain not verified: secret" },
    });

    const response = await post(VALID);

    expect(response.status).toBe(502);
    const text = await response.text();
    expect(text).not.toContain("secret");
    expect(text).toContain("Message could not be sent");
    expect(console.error).toHaveBeenCalledWith("[contact]", expect.stringContaining("validation_error"));
  });

  it("answers 502 when Resend throws (network failure)", async () => {
    send.mockRejectedValue(new Error("socket hang up"));
    expect((await post(VALID)).status).toBe(502);
  });
});

describe("POST /api/contact — rate limit", () => {
  const FROM_ONE_VISITOR = { "x-forwarded-for": "198.51.100.7" };

  it("accepts five messages per visitor, then answers 429, while other visitors are unaffected", async () => {
    for (let i = 0; i < 5; i += 1) {
      expect((await post(VALID, { headers: FROM_ONE_VISITOR })).status).toBe(200);
    }

    const limited = await post(VALID, { headers: FROM_ONE_VISITOR });
    expect(limited.status).toBe(429);
    expect(await limited.json()).toEqual({ success: false, message: "Too many requests" });
    expect(send).toHaveBeenCalledTimes(5);

    expect((await post(VALID)).status).toBe(200);
  });

  it("does not count invalid requests, so a validation mistake never uses up the allowance", async () => {
    const headers = { "x-forwarded-for": "198.51.100.99" };
    for (let i = 0; i < 8; i += 1) {
      expect((await post({ ...VALID, email: "bad" }, { headers })).status).toBe(400);
    }
    expect((await post(VALID, { headers })).status).toBe(200);
  });
});

describe("POST /api/contact — no client IP available", () => {
  it("skips rate limiting (instead of sharing one bucket) and warns once", async () => {
    const noIp = { "x-forwarded-for": "" };

    for (let i = 0; i < 7; i += 1) {
      expect((await post(VALID, { headers: noIp })).status).toBe(200);
    }

    expect(send).toHaveBeenCalledTimes(7);
    expect(console.warn).toHaveBeenCalledTimes(1);
  });
});
