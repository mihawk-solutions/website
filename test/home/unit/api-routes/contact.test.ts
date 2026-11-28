// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createPost, stubMailEnv, VALID } from "./contactHarness";

const { send, ResendClient } = vi.hoisted(() => {
  const sendSpy = vi.fn();
  return { send: sendSpy, ResendClient: vi.fn(function () { return { emails: { send: sendSpy } }; }) };
});

vi.mock("resend", () => ({ Resend: ResendClient }));

const route = await import("@/app/api/contact/route");
const post = createPost(route.POST);

beforeEach(() => {
  stubMailEnv();
  send.mockReset().mockResolvedValue({ data: { id: "email_1" }, error: null });
  ResendClient.mockClear();
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("POST /api/contact — success", () => {
  it("emails the owner through Resend with the visitor as Reply-To and answers 200", async () => {
    const response = await post(VALID);

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ success: true });
    expect(ResendClient).toHaveBeenCalledWith("re_test_key");
    expect(send).toHaveBeenCalledTimes(1);
    const email = send.mock.calls[0][0];
    expect(email.from).toBe("Mihawk Solutions <no-reply@mihawksolutions.com>");
    expect(email.to).toEqual(["owner@mihawksolutions.com"]);
    expect(email.replyTo).toBe("mina@example.com");
    expect(email.subject).toBe("New project inquiry — Mina Louis");
    expect(email.text).toContain("Project type: Desktop application, SaaS platform");
    expect(email.text).toContain("We want a SaaS platform for three shops.");
  });

  it("only exports POST (Next.js rejects other exports from a route file)", () => {
    expect(Object.keys(route)).toEqual(["POST"]);
  });

  it("supports several recipients and keeps Arabic text intact", async () => {
    vi.stubEnv("CONTACT_TO_EMAIL", " a@mihawksolutions.com , b@mihawksolutions.com ,");

    const response = await post({ ...VALID, name: "مينا لويس", message: "نريد تطبيقًا لسطح المكتب لثلاثة فروع." });

    expect(response.status).toBe(200);
    const email = send.mock.calls[0][0];
    expect(email.to).toEqual(["a@mihawksolutions.com", "b@mihawksolutions.com"]);
    expect(email.text).toContain("نريد تطبيقًا لسطح المكتب لثلاثة فروع.");
    expect(email.subject).toContain("مينا لويس");
  });

  it("trims the fields, removes duplicate project types and keeps line breaks out of the subject", async () => {
    await post({ ...VALID, name: "  Mina\nBcc: evil@example.com  ", projectTypes: ["web", "web"] });

    const email = send.mock.calls[0][0];
    expect(email.subject).not.toMatch(/[\r\n]/);
    expect(email.text).toContain("Project type: Web application\n");
  });
});

describe("POST /api/contact — rejected requests (nothing is sent)", () => {
  it.each([
    ["invalid JSON", { raw: "{not json" }],
    ["a JSON array", { raw: "[]" }],
    ["a JSON null", { raw: "null" }],
  ])("answers 400 for %s", async (_label, init) => {
    const response = await post(undefined, init);
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ success: false, message: "Invalid request" });
    expect(send).not.toHaveBeenCalled();
  });

  it.each([
    ["a non-string name", { ...VALID, name: 42 }],
    ["projectTypes that is not a list", { ...VALID, projectTypes: "web" }],
    ["projectTypes with a non-string", { ...VALID, projectTypes: [1] }],
    ["an unknown project type", { ...VALID, projectTypes: ["web", "nope"] }],
    ["no project type", { ...VALID, projectTypes: [] }],
    ["too many project types", { ...VALID, projectTypes: Array(11).fill("web") }],
    ["an empty name", { ...VALID, name: "  " }],
    ["a malformed email", { ...VALID, email: "not-an-email" }],
    ["an email with a line break", { ...VALID, email: "a@b.co\nbcc:x@y.co" }],
    ["a too-short message", { ...VALID, message: "short" }],
    ["a too-long message", { ...VALID, message: "x".repeat(2001) }],
    ["a missing field", { name: VALID.name, email: VALID.email, projectTypes: VALID.projectTypes }],
  ])("answers 400 for %s", async (_label, body) => {
    const response = await post(body);
    expect(response.status).toBe(400);
    expect(send).not.toHaveBeenCalled();
  });

  it("answers 413 for a body over the size cap, by length and by declared content-length", async () => {
    const big = JSON.stringify({ ...VALID, message: "x".repeat(11_000) });
    expect((await post(undefined, { raw: big })).status).toBe(413);
    expect((await post(VALID, { headers: { "content-length": "50000" } })).status).toBe(413);
    expect(send).not.toHaveBeenCalled();
  });
});
