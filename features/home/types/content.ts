import type { IconName, MediaTone } from "@/components/ui/types";
import type { LocaleCode } from "@/services/i18n";
import type { ContactChannels } from "./contact";

export type SectionKey =
  | "services"
  | "why"
  | "products"
  | "work"
  | "process"
  | "engagement"
  | "faq"
  | "contact";

export interface SectionCopy {
  label: string;
  title: string;
  accent?: string;
  description?: string;
}

export interface CtaItem {
  label: string;
  href: string;
}

export interface NavLinkItem extends CtaItem {
  id: string;
  /** The section this link points at; the link is hidden with it. */
  section?: SectionKey;
}

/** Structure only: the label comes from messages (`header.nav.<id>`). */
export type NavLinkDef = Omit<NavLinkItem, "label">;

export type LanguageCode = LocaleCode;

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  name: string;
}

export interface CapabilityItem {
  id: string;
  label: string;
}

export type CodeTone = "comment" | "keyword" | "string" | "plain";

export interface CodeToken {
  text: string;
  tone: CodeTone;
}

export interface CodeLineItem {
  id: string;
  tokens: CodeToken[];
}

export interface ServiceItem {
  id: string;
  icon: IconName;
  tag: string;
  title: string;
  description: string;
  tone: "light" | "dark";
}

/** Structure only: title and description come from messages (`services.items.<id>`). */
export type ServiceDef = Omit<ServiceItem, "title" | "description">;

export interface PillarItem {
  id: string;
  title: string;
  description: string;
}

export interface ProductItem {
  id: string;
  name: string;
  tag: string;
  description: string;
  href: string;
  displayUrl: string;
  tone: "dark" | "light";
  screenshotSrc: string | null;
}

/** Structure only: tag and description come from messages (`products.items.<id>`). */
export type ProductDef = Omit<ProductItem, "tag" | "description">;

export interface CaseStudyItem {
  id: string;
  clientType: string;
  year: string;
  name: string;
  summary: string;
  imageSrc: string | null;
  tone: MediaTone;
}

/** The owner text that must exist per language. */
export interface OwnerLocalizedContent {
  address: string;
  workingHours: string;
  paymentTerms: string;
  caseStudies: CaseStudyItem[];
}

export interface OwnerContent {
  /** Language-neutral contact channels. */
  contact: ContactChannels;
  productScreenshots: Record<"dental" | "inventory", string | null>;
  localized: Record<LanguageCode, OwnerLocalizedContent>;
}
