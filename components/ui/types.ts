import type { ReactNode } from "react";

export type IconName =
  | "web"
  | "mobile"
  | "systems"
  | "design"
  | "cloud"
  | "support"
  | "check"
  | "menu"
  | "close"
  | "chevron"
  | "whatsapp";

export interface IconProps {
  name: IconName;
  className?: string;
}

export type SectionTone = "ivory" | "sand" | "navy";

export interface SectionProps {
  id: string;
  tone?: SectionTone;
  padding?: "both" | "bottom";
  width?: "page" | "narrow";
  decoration?: ReactNode;
  children: ReactNode;
}

export interface SectionContextValue {
  headingId: string;
  tone: SectionTone;
}

export interface SectionHeadingProps {
  label: string;
  title: string;
  accent?: string;
  description?: string;
  /** "split": text left, aside right. "center": centered stack. "flush": split without bottom margin. */
  layout?: "split" | "center" | "flush";
  /** Optional aside content (e.g. a link) shown after the description. */
  children?: ReactNode;
}

export type ButtonVariant = "gold" | "navy" | "outline";
export type ButtonSize = "md" | "lg";

export interface ButtonLinkProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconName;
  className?: string;
  children: ReactNode;
}

export interface ButtonProps {
  type?: "button" | "submit";
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconName;
  disabled?: boolean;
  children: ReactNode;
}

export interface ButtonContentProps {
  icon?: IconName;
  children: ReactNode;
}

export type CardTone = "light" | "dark";

export interface CutCornerCardProps {
  tone?: CardTone;
  className?: string;
  children: ReactNode;
}

export type ArcVariant = "hero" | "subtle" | "ink";

export interface GoldArcsProps {
  variant: ArcVariant;
  /** Draw the arcs in on load (the hero). Needs no JavaScript and is off under reduced motion. */
  draw?: boolean;
  /** Keep the arcs drifting outward from the corner they curve around, in a slow loop (the hero). */
  flow?: boolean;
  className?: string;
}

export interface ArcPath {
  d: string;
  width: number;
  opacity: number;
}

export interface ArcPreset {
  tone: "gold" | "navy";
  paths: ArcPath[];
  dot: boolean;
}

export type LogoVariant = "horizontal" | "vertical";

export interface LogoProps {
  variant: LogoVariant;
  sizes: string;
  className?: string;
  decorative?: boolean;
}

export type MediaTone = "dark" | "light" | "navy" | "gold" | "navy-soft";

export interface MediaToneStyles {
  frame: string;
  label: string;
  caption: string;
}

export interface MediaSource {
  src: string | null;
  alt: string;
  label: string;
  caption?: string;
}

export interface MediaSlotProps {
  media: MediaSource;
  tone: MediaTone;
  aspect: "video" | "photo";
  className?: string;
}
