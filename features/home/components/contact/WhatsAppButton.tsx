import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { WhatsAppButtonProps } from "./types";

/** Opens WhatsApp when a phone number is configured; stays disabled while it is still a placeholder. */
export function WhatsAppButton({ url }: WhatsAppButtonProps) {
  const t = useTranslations("contact");

  return (
    <div className="self-start">
      {url ? (
        <ButtonLink href={url} variant="navy" icon="whatsapp">
          {t("whatsappLabel")}
        </ButtonLink>
      ) : (
        <Button variant="navy" icon="whatsapp" disabled>
          {t("whatsappLabel")}
        </Button>
      )}
    </div>
  );
}
