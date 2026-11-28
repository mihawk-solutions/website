// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ContactRequest } from "@/Types";

vi.mock("@/config/site", () => ({ SITE: { contactEndpoint: "https://api.example.test/contact" } }));

const { submitContactRequest } = await import("@/features/home/api");

const PAYLOAD: ContactRequest = {
  name: "Mina",
  email: "mina@example.com",
  projectTypes: ["saas", "desktop"],
  message: "Tell me more about Mihawk Inventory.",
};

const fetchMock = vi.fn();

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  fetchMock.mockReset();
  vi.unstubAllGlobals();
});

describe("submitContactRequest (endpoint configured)", () => {
  it("POSTs the payload as JSON and returns the response", async () => {
    fetchMock.mockResolvedValue({ ok: true, status: 200, json: async () => ({ success: true }) });

    await expect(submitContactRequest(PAYLOAD)).resolves.toEqual({ success: true });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.example.test/contact");
    expect(init.method).toBe("POST");
    expect(init.headers).toEqual({ "Content-Type": "application/json" });
    expect(JSON.parse(init.body)).toEqual(PAYLOAD);
  });

  it("rejects on a non-2xx response, using the server message", async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({ success: false, message: "Mailbox full" }),
    });
    await expect(submitContactRequest(PAYLOAD)).rejects.toThrow("Mailbox full");
  });

  it("rejects when the body reports success: false", async () => {
    fetchMock.mockResolvedValue({ ok: true, status: 200, json: async () => ({ success: false }) });
    await expect(submitContactRequest(PAYLOAD)).rejects.toThrow(/status 200/);
  });

  it("propagates network failures", async () => {
    fetchMock.mockRejectedValue(new TypeError("Failed to fetch"));
    await expect(submitContactRequest(PAYLOAD)).rejects.toThrow("Failed to fetch");
  });
});
