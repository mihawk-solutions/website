// @vitest-environment node
import { describe, expect, it } from "vitest";
import { buildContactEmail } from "@/features/home/server/buildContactEmail";
import type { ContactRequest } from "@/Types";

const REQUEST: ContactRequest = {
  name: "Mina Louis",
  email: "mina@example.com",
  projectTypes: ["web", "saas"],
  message: "Line one.\nLine two with <b>tags</b> & symbols.",
};

describe("buildContactEmail", () => {
  it("replies to the visitor and names the project types with the English labels", () => {
    const email = buildContactEmail(REQUEST);

    expect(email.replyTo).toBe("mina@example.com");
    expect(email.subject).toBe("New project inquiry — Mina Louis");
    expect(email.text).toContain("Name: Mina Louis");
    expect(email.text).toContain("Email: mina@example.com");
    expect(email.text).toContain("Project type: Web application, SaaS platform");
  });

  it("is plain text: the message is included verbatim, never as HTML", () => {
    const email = buildContactEmail(REQUEST);

    expect(email.text).toContain("Message:\nLine one.\nLine two with <b>tags</b> & symbols.");
    expect(email).not.toHaveProperty("html");
  });

  it("keeps the name on one line in the subject and the body (no header injection)", () => {
    const email = buildContactEmail({ ...REQUEST, name: "Mina\r\nBcc: evil@example.com" });

    expect(email.subject).not.toMatch(/[\r\n]/);
    expect(email.text.split("\n")[0]).toBe("Name: Mina Bcc: evil@example.com");
  });

  it("truncates a very long name in the subject", () => {
    const email = buildContactEmail({ ...REQUEST, name: "N".repeat(100) });
    expect(email.subject).toBe(`New project inquiry — ${"N".repeat(60)}`);
  });
});
