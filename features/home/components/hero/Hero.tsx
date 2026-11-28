import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { GoldArcs } from "@/components/ui/GoldArcs";
import { Icon } from "@/components/ui/Icon";
import { CODE_FILE_NAME, CODE_LINES, HERO_PRIMARY_HREF, HERO_SECONDARY_HREF } from "../../data/hero";
import { useCapabilities } from "../../hooks/useListContent";
import { CapabilityPillList } from "./CapabilityPill";
import { CodeCard } from "./CodeCard";
import { FloatingBadge } from "./FloatingBadge";
import { HighlightWord } from "./HighlightWord";

const HEADING_ID = "hero-heading";

export function Hero() {
  const t = useTranslations("hero");
  const capabilities = useCapabilities();

  return (
    <section
      aria-labelledby={HEADING_ID}
      data-tone="navy"
      className="relative overflow-hidden bg-navy text-ivory"
    >
      <div aria-hidden="true" className="dot-grid absolute inset-0" />
      <GoldArcs variant="hero" draw flow className="-end-45 -top-30 size-225 opacity-35 lg:opacity-100" />
      <div className="section-y relative mx-auto flex max-w-page flex-wrap items-center gap-14 px-5 sm:px-8">
        <div className="flex min-w-0 flex-[1_1_540px] flex-col gap-[26px]">
          <p className="enter-up font-mono text-sm text-gold [--i:0]">{t("eyebrow")}</p>
          <h1 id={HEADING_ID} className="enter-up text-display [--i:1]">
            {t.rich("headline", { highlight: (chunks) => <HighlightWord>{chunks}</HighlightWord> })}
          </h1>
          <p className="enter-up max-w-[560px] text-[19px] leading-[1.65] text-mist [--i:2]">{t("description")}</p>
          <div className="enter-up flex flex-wrap gap-3.5 pt-1 [--i:3]">
            <ButtonLink href={HERO_PRIMARY_HREF} variant="gold">
              {t("primaryCta")}
            </ButtonLink>
            {HERO_SECONDARY_HREF && (
              <ButtonLink href={HERO_SECONDARY_HREF} variant="outline">
                {t("secondaryCta")}
              </ButtonLink>
            )}
          </div>
          <div className="enter-up [--i:4]">
            <CapabilityPillList items={capabilities} label={t("capabilitiesLabel")} />
          </div>
        </div>
        <div className="enter-up relative min-w-0 flex-[1_1_460px] pt-6 pb-10 [--i:2]">
          <CodeCard fileName={CODE_FILE_NAME} lines={CODE_LINES} />
          <FloatingBadge tone="ivory" className="-start-4.5 bottom-0 flex items-center gap-3 px-[18px] py-3.5">
            <span className="flex size-8 items-center justify-center rounded-full bg-navy text-gold">
              <Icon name="check" className="size-4" />
            </span>
            <span className="text-sm font-bold">{t("deployBadge")}</span>
          </FloatingBadge>
          <FloatingBadge tone="gold" className="-end-2.5 top-0 px-4 py-3 font-mono text-[13px] font-medium">
            {t("rtlBadge")}
          </FloatingBadge>
        </div>
      </div>
    </section>
  );
}
