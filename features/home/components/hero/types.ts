import type { ReactNode } from "react";
import type { CapabilityItem, CodeLineItem } from "../../types";

export interface CapabilityPillListProps {
  items: CapabilityItem[];
  label: string;
}

export interface CodeLineListProps {
  lines: CodeLineItem[];
}

export interface CodeCardProps {
  fileName: string;
  lines: CodeLineItem[];
}

export interface FloatingBadgeProps {
  tone: "ivory" | "gold";
  className?: string;
  children: ReactNode;
}

export interface HighlightWordProps {
  children: ReactNode;
}
