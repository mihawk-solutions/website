import type { SectionKey } from "./content";

export interface ProcessStepItem {
  id: string;
  step: string;
  title: string;
  description: string;
  isFinal: boolean;
}

/** Structure only: title and description come from messages (`process.steps.<id>`). */
export type ProcessStepDef = Omit<ProcessStepItem, "title" | "description">;

export interface EngagementItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  featured: boolean;
}

/** Structure only: copy comes from messages (`engagement.plans.<id>`). */
export type EngagementDef = Omit<EngagementItem, "tag" | "title" | "description">;

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface FooterLinkItem {
  id: string;
  label: string;
  href: string;
  section?: SectionKey;
}

export interface FooterColumnItem {
  id: string;
  title: string;
  links: FooterLinkItem[];
  section?: SectionKey;
}

/** Structure only: titles and labels come from messages (`footer.columns.<id>`). */
export type FooterLinkDef = Omit<FooterLinkItem, "label">;

export interface FooterColumnDef {
  id: string;
  links: FooterLinkDef[];
  section?: SectionKey;
}
