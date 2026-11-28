import { useLocale, useTranslations } from "next-intl";
import { ENGAGEMENT_PLANS } from "../data/engagement";
import { FAQ_IDS, PAYMENTS_FAQ_ID } from "../data/faq";
import { CAPABILITY_IDS } from "../data/hero";
import { PRODUCTS } from "../data/products";
import { PROCESS_STEPS } from "../data/process";
import { SERVICES } from "../data/services";
import { PILLAR_IDS } from "../data/why";
import type {
  CapabilityItem,
  EngagementItem,
  FaqEntry,
  LanguageCode,
  PillarItem,
  ProcessStepItem,
  ProductItem,
  ServiceItem,
} from "../types";
import { getLocalizedOwnerContent } from "../utils/ownerContent";

/**
 * These hooks combine the structural data (ids, icons, hrefs, tones) with the messages of the
 * current locale, producing the same typed items the list components already render.
 */

export function useCapabilities(): CapabilityItem[] {
  const t = useTranslations("hero.capabilities");
  return CAPABILITY_IDS.map((id) => ({ id, label: t(id) }));
}

export function useServices(): ServiceItem[] {
  const t = useTranslations("services.items");
  return SERVICES.map((service) => ({
    ...service,
    title: t(`${service.id}.title`),
    description: t(`${service.id}.description`),
  }));
}

export function usePillars(): PillarItem[] {
  const t = useTranslations("why.pillars");
  return PILLAR_IDS.map((id) => ({ id, title: t(`${id}.title`), description: t(`${id}.description`) }));
}

export function useProducts(): ProductItem[] {
  const t = useTranslations("products.items");
  return PRODUCTS.map((product) => ({
    ...product,
    tag: t(`${product.id}.tag`),
    description: t(`${product.id}.description`),
  }));
}

export function useProcessSteps(): ProcessStepItem[] {
  const t = useTranslations("process.steps");
  return PROCESS_STEPS.map((step) => ({
    ...step,
    title: t(`${step.id}.title`),
    description: t(`${step.id}.description`),
  }));
}

export function useEngagementPlans(): EngagementItem[] {
  const t = useTranslations("engagement.plans");
  return ENGAGEMENT_PLANS.map((plan) => ({
    ...plan,
    tag: t(`${plan.id}.tag`),
    title: t(`${plan.id}.title`),
    description: t(`${plan.id}.description`),
  }));
}

/** The payments answer is owner content (per language); every other answer is a message. */
export function useFaqItems(): FaqEntry[] {
  const t = useTranslations("faq.items");
  const locale = useLocale() as LanguageCode;
  const { paymentTerms } = getLocalizedOwnerContent(locale);

  return FAQ_IDS.map((id) => ({
    id,
    question: t(`${id}.question`),
    answer: id === PAYMENTS_FAQ_ID ? paymentTerms : t(`${id}.answer`),
  }));
}
