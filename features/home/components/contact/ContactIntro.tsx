"use client";

import { useTranslations } from "next-intl";
import { useSection } from "@/components/ui/section-context";
import { ContactLineList } from "./ContactLine";
import type { ContactIntroProps } from "./types";
import { WhatsAppButton } from "./WhatsAppButton";

/** Left column of the gold panel: headline, WhatsApp CTA (only once a phone number is set) and contact details. */
export function ContactIntro({ whatsappUrl, lines }: ContactIntroProps) {
  const t = useTranslations("contact");
  const { headingId } = useSection();

  return (
    <div className="relative flex min-w-0 flex-[1_1_380px] flex-col gap-5">
      <h2 id={headingId} className="text-heading leading-[1.04]">
        {t("title")}
      </h2>
      <p className="text-[17px] leading-relaxed">{t("subtitle")}</p>
      {whatsappUrl && <WhatsAppButton url={whatsappUrl} />}
      <div role="group" aria-label={t("detailsLabel")}>
        <ContactLineList items={lines} />
      </div>
    </div>
  );
}
