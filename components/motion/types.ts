import type { ReactNode } from "react";

export interface RevealProps {
  className?: string;
  children: ReactNode;
}

export interface RevealListProps {
  /** Render an <ol> instead of a <ul>. */
  ordered?: boolean;
  className?: string;
  children: ReactNode;
}
