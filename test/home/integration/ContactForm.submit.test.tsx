import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactForm } from "@/features/home/components/contact/ContactForm";
import { fillValid, submit } from "./contactFormHelpers";
import { MESSAGES, render } from "./intl";
import type { StubbedFetchResponse } from "./types";

const copy = MESSAGES.en.contact;

/** A stubbed `fetch`, so the test proves which URL and body the default handler really uses. */
const stubFetch = (response: StubbedFetchResponse) => {
  const fetchMock = vi.fn().mockResolvedValue(response);
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
};

afterEach(() => vi.unstubAllGlobals());

describe("ContactForm — default handler (POST /api/contact)", () => {
  it("posts the message to the built-in route and shows the success banner", async () => {
    const fetchMock = stubFetch({ ok: true, status: 200, json: async () => ({ success: true }) });
    const user = userEvent.setup();
    render(<ContactForm />);
    await fillValid(user);

    await submit(user);

    expect(await screen.findByText(copy.success)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("/api/contact");
    expect(init.method).toBe("POST");
    expect(JSON.parse(init.body)).toEqual({
      name: "Mina Louis",
      email: "mina@example.com",
      projectTypes: ["saas"],
      message: "We want a SaaS platform for three shops.",
    });
  });

  it("shows the error banner (never a false success) when the server answers with an error", async () => {
    stubFetch({ ok: false, status: 502, json: async () => ({ success: false, message: "Message could not be sent" }) });
    const user = userEvent.setup();
    render(<ContactForm />);
    await fillValid(user);

    await submit(user);

    expect(await screen.findByRole("alert")).toHaveTextContent(copy.error);
    expect(screen.queryByText(copy.success)).not.toBeInTheDocument();
    expect(screen.getByLabelText("Name")).toHaveValue("Mina Louis");
  });

  it("shows the error banner when the network fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
    const user = userEvent.setup();
    render(<ContactForm />);
    await fillValid(user);

    await submit(user);

    expect(await screen.findByRole("alert")).toHaveTextContent(copy.error);
  });
});
