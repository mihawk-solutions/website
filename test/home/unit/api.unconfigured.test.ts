// @vitest-environment node
import { describe, expect, it, vi } from "vitest";

vi.mock("@/config/site", () => ({ SITE: { contactEndpoint: "" } }));

const { submitContactRequest } = await import("@/features/home/api");

describe("submitContactRequest (empty endpoint)", () => {
  it("rejects without calling fetch, so the UI shows the error state instead of a fake success", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    await expect(
      submitContactRequest({ name: "Mina", email: "mina@example.com", projectTypes: ["web"], message: "Hello there!" }),
    ).rejects.toThrow("Contact endpoint is not configured");
    expect(fetchMock).not.toHaveBeenCalled();

    vi.unstubAllGlobals();
  });
});
