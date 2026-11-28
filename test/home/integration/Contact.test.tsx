import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Section } from "@/components/ui/Section";
import { Contact } from "@/features/home/components/contact/Contact";
import { ContactIntro } from "@/features/home/components/contact/ContactIntro";
import { WhatsAppButton } from "@/features/home/components/contact/WhatsAppButton";
import { buildContactLines } from "@/features/home/utils/contactLines";
import { buildWhatsAppUrl } from "@/features/home/utils/phone";
import { render } from "./intl";

const REAL = {
  email: "hello@mihawksolutions.com",
  phone: "+20 100 123 4567",
  address: "12 Corniche Rd, Alexandria, Egypt",
  workingHours: "Sun–Thu, 9:00–17:00",
};

describe("Contact (placeholders)", () => {
  it("renders the gold panel with the headline, labelled section and form", () => {
    render(<Contact />);

    const region = screen.getByRole("region", { name: "Have a project in mind? Let’s build it." });
    expect(region).toHaveAttribute("id", "contact");
    expect(screen.getByText("Free consultation · reply within one business day.")).toBeInTheDocument();
    expect(screen.getByRole("form", { name: "Contact form" })).toBeInTheDocument();
  });

  it("shows the owner email and hours, with no phone line and no WhatsApp button while no phone is set", () => {
    render(<Contact />);

    expect(screen.queryByRole("button", { name: "Chat on WhatsApp" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /WhatsApp/ })).not.toBeInTheDocument();

    const details = screen.getByRole("group", { name: "Contact details" });
    expect(within(details).getByRole("link", { name: "info@mihawksolutions.com" })).toHaveAttribute(
      "href",
      "mailto:info@mihawksolutions.com",
    );
    expect(within(details).queryByRole("link", { name: /^\+?[\d\s]+$/ })).not.toBeInTheDocument();
    expect(within(details).getByText("Every day except Friday, 9:00 AM – 7:00 PM")).toBeInTheDocument();
    expect(within(details).getByText("Gleem, Alexandria, Egypt")).toBeInTheDocument();
  });
});

describe("WhatsAppButton", () => {
  it("links to wa.me in a new tab when a number is configured", () => {
    render(<WhatsAppButton url={buildWhatsAppUrl(REAL.phone)} />);

    const link = screen.getByRole("link", { name: "Chat on WhatsApp" });
    expect(link).toHaveAttribute("href", "https://wa.me/201001234567");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});

describe("ContactIntro (configured details)", () => {
  it("renders working mailto: and tel: links", () => {
    render(
      <Section id="contact">
        <ContactIntro whatsappUrl={buildWhatsAppUrl(REAL.phone)} lines={buildContactLines(REAL)} />
      </Section>,
    );

    const details = screen.getByRole("group", { name: "Contact details" });
    expect(within(details).getByRole("link", { name: REAL.email })).toHaveAttribute(
      "href",
      "mailto:hello@mihawksolutions.com",
    );
    expect(within(details).getByRole("link", { name: REAL.phone })).toHaveAttribute("href", "tel:+201001234567");
    expect(within(details).getByText(REAL.address)).toBeInTheDocument();
    expect(within(details).getByText(REAL.workingHours)).toBeInTheDocument();
  });
});
